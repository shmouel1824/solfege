import type { NoteBrute } from './pulsation';

/**
 * Transcription audio → notes avec « Onsets and Frames », le modèle de piano de Google Magenta (licence Apache 2.0),
 * exécuté dans le navigateur (TensorFlow.js). Les poids du modèle (≈ 60 Mo) sont téléchargés une fois depuis
 * les serveurs de Google, puis gardés en cache par le navigateur. L'enregistrement, lui, ne quitte jamais l'ordinateur.
 */
export const CHECKPOINT = 'https://storage.googleapis.com/magentadata/js/checkpoints/transcription/onsets_frames_uni';

type Modele = { initialize(): Promise<void>; transcribeFromAudioBuffer(b: AudioBuffer): Promise<{ notes?: { startTime?: number | null; endTime?: number | null; pitch?: number | null; velocity?: number | null }[] }> };
let modele: Promise<Modele> | null = null;

export function chargerModele(): Promise<Modele> {
  if (!modele) {
    modele = import('@magenta/music/es6/transcription').then(async ({ OnsetsAndFrames }) => {
      const m = new OnsetsAndFrames(CHECKPOINT) as unknown as Modele;
      await m.initialize();
      return m;
    });
    modele.catch(() => { modele = null; });
  }
  return modele;
}

/** Morceaux de 30 s, avec 1 s de marge de chaque côté pour ne pas couper une note à la frontière. */
export const SEGMENT = 30;
export const MARGE = 1;

export function decouper(duree: number): { debut: number; fin: number; garderDe: number; garderA: number }[] {
  const out = [];
  for (let d = 0; d < duree; d += SEGMENT) {
    out.push({ debut: Math.max(0, d - MARGE), fin: Math.min(duree, d + SEGMENT + MARGE), garderDe: d, garderA: d + SEGMENT >= duree ? Infinity : d + SEGMENT });
  }
  return out;
}

/** Une tranche d'un AudioBuffer, en mono. */
function tranche(b: AudioBuffer, de: number, a: number): AudioBuffer {
  const i0 = Math.floor(de * b.sampleRate);
  const i1 = Math.min(b.length, Math.ceil(a * b.sampleRate));
  const out = new AudioBuffer({ length: Math.max(1, i1 - i0), numberOfChannels: 1, sampleRate: b.sampleRate });
  const dest = out.getChannelData(0);
  for (let c = 0; c < b.numberOfChannels; c++) {
    const src = b.getChannelData(c);
    for (let i = i0; i < i1; i++) dest[i - i0] += src[i] / b.numberOfChannels;
  }
  return out;
}

export async function transcrire(
  audio: AudioBuffer,
  o: { onProgres?: (fait: number, total: number) => void; annule?: () => boolean } = {},
): Promise<NoteBrute[]> {
  const m = await chargerModele();
  const segments = decouper(audio.duration);
  const notes: NoteBrute[] = [];
  for (let k = 0; k < segments.length; k++) {
    if (o.annule?.()) throw new Error('Transcription annulée.');
    o.onProgres?.(k, segments.length);
    const s = segments[k];
    const ns = await m.transcribeFromAudioBuffer(tranche(audio, s.debut, s.fin));
    for (const n of ns.notes ?? []) {
      const debut = (n.startTime ?? 0) + s.debut;
      if (debut < s.garderDe || debut >= s.garderA) continue;
      notes.push({ debut, fin: (n.endTime ?? 0) + s.debut, midi: n.pitch ?? 60, velocite: n.velocity ?? 80 });
    }
  }
  o.onProgres?.(segments.length, segments.length);
  return notes.sort((a, b) => a.debut - b.debut || a.midi - b.midi);
}

/** Décode un fichier audio (mp3, wav, m4a, ogg…) avec le navigateur. */
export async function decoderAudio(f: Blob): Promise<AudioBuffer> {
  const ctx = new AudioContext();
  try {
    return await ctx.decodeAudioData(await f.arrayBuffer());
  } catch {
    throw new Error('Ce fichier audio n’a pas pu être lu. Essayez un fichier mp3, wav, m4a ou ogg.');
  } finally {
    void ctx.close();
  }
}
