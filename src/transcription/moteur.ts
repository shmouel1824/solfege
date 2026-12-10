import type { NoteBrute } from './pulsation';
import type { Sortie } from './oaf.worker';
import wasmSimple from '@tensorflow/tfjs-backend-wasm/dist/tfjs-backend-wasm.wasm?url';
import wasmSimd from '@tensorflow/tfjs-backend-wasm/dist/tfjs-backend-wasm-simd.wasm?url';
import wasmThreads from '@tensorflow/tfjs-backend-wasm/dist/tfjs-backend-wasm-threaded-simd.wasm?url';

const WASM = { 'tfjs-backend-wasm.wasm': wasmSimple, 'tfjs-backend-wasm-simd.wasm': wasmSimd, 'tfjs-backend-wasm-threaded-simd.wasm': wasmThreads };
/**
 * Moteur de calcul : « wasm » (le processeur, en code compilé) par défaut. Sur ce modèle il s'est montré
 * bien plus rapide que la carte graphique (WebGL), pour exactement les mêmes notes. On peut forcer un autre
 * moteur pour comparer : localStorage « solfege.transcription.moteur » = webgl | cpu | wasm.
 */
const moteurVoulu = () => { try { return localStorage.getItem('solfege.transcription.moteur') ?? 'wasm'; } catch { return 'wasm'; } };

/**
 * Transcription audio → notes avec « Onsets and Frames », le modèle de piano de Google Magenta (licence Apache 2.0),
 * exécuté dans le navigateur (TensorFlow.js). Les poids du modèle (≈ 60 Mo) sont téléchargés une fois depuis
 * les serveurs de Google, puis gardés en cache par le navigateur. L'enregistrement, lui, ne quitte jamais l'ordinateur.
 */
export const CHECKPOINT = 'https://storage.googleapis.com/magentadata/js/checkpoints/transcription/onsets_frames_uni';

export { SEGMENT, MARGE, decouper } from './tranches';
import { decouper } from './tranches';

/** L'enregistrement ramené à 16 kHz mono (ce qu'attend le modèle), avec le rééchantillonneur du navigateur. */
export async function en16kMono(audio: AudioBuffer): Promise<Float32Array> {
  const ctx = new OfflineAudioContext(1, Math.ceil(audio.duration * 16000), 16000);
  const src = ctx.createBufferSource();
  src.buffer = audio;
  src.connect(ctx.destination);
  src.start();
  return (await ctx.startRendering()).getChannelData(0);
}

/**
 * Transcrit l'enregistrement dans un worker (la page reste fluide), tranche par tranche.
 * `limite` : ne transcrire que les N premières secondes (essai rapide).
 */
export async function transcrire(
  audio: AudioBuffer,
  o: { onProgres?: (fait: number, total: number) => void; annule?: () => boolean; onModelePret?: (moteur: string) => void; limite?: number } = {},
): Promise<NoteBrute[]> {
  const echantillons = await en16kMono(audio);
  const tranches = decouper(Math.min(audio.duration, o.limite ?? Infinity));
  const worker = new Worker(new URL('./oaf.worker.ts', import.meta.url), { type: 'module' });
  try {
    return await new Promise<NoteBrute[]>((resoudre, rejeter) => {
      const surveille = setInterval(() => { if (o.annule?.()) { worker.postMessage({ type: 'annuler' }); } }, 300);
      worker.onmessage = (e: MessageEvent<Sortie>) => {
        const m = e.data;
        if (m.type === 'modele') o.onModelePret?.(m.moteur);
        else if (m.type === 'progres') o.onProgres?.(m.fait, m.total);
        else if (m.type === 'fini') { clearInterval(surveille); resoudre(m.notes); }
        else { clearInterval(surveille); rejeter(new Error(m.message)); }
      };
      worker.onerror = (e) => { clearInterval(surveille); rejeter(new Error(e.message || 'Le calcul de la transcription s’est arrêté.')); };
      worker.postMessage({ type: 'demarrer', checkpoint: CHECKPOINT, moteur: moteurVoulu(), wasm: WASM, audio: echantillons, tranches }, [echantillons.buffer]);
    });
  } finally {
    worker.terminate();
  }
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
