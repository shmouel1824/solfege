/// <reference lib="webworker" />
/**
 * Le calcul de la transcription, dans un « worker » : la page reste fluide pendant que le modèle travaille.
 * Reçoit l'audio déjà ramené à 16 kHz mono, renvoie les notes tranche par tranche.
 */
import type { NoteBrute } from './pulsation';
import { ajouterTranche, type Tranche } from './tranches';

type Entree = { type: 'demarrer'; checkpoint: string; moteur?: string; wasm?: Record<string, string>; audio: Float32Array; tranches: Tranche[] } | { type: 'annuler' };
export type Sortie =
  | { type: 'modele'; moteur: string }
  | { type: 'progres'; fait: number; total: number }
  | { type: 'fini'; notes: NoteBrute[] }
  | { type: 'erreur'; message: string };

const SR = 16000;
let annule = false;
const envoyer = (m: Sortie) => (self as unknown as Worker).postMessage(m);

async function charger(checkpoint: string, voulu?: string, wasm?: Record<string, string>) {
  // 1) TensorFlow d'abord, tel quel : il reconnaît le worker et y installe ses outils (téléchargement, WebGL).
  const tf = await import('@tensorflow/tfjs');
  if (voulu === 'wasm' && wasm) {
    const w = await import('@tensorflow/tfjs-backend-wasm');
    w.setWasmPaths(wasm);
    // Il manque à ce moteur (version 2.8) une seule opération dont Magenta a besoin : le « ou » logique, même forme des deux côtés.
    tf.registerKernel({
      kernelName: 'LogicalOr',
      backendName: 'wasm',
      kernelFunc: ({ inputs, backend }) => {
        const b = backend as unknown as { readSync(id: unknown): ArrayLike<number>; makeOutput(s: number[], d: string): { dataId: unknown; shape: number[]; dtype: string }; typedArrayFromHeap(t: unknown): Uint8Array | Int32Array };
        const { a, b: c } = inputs as Record<string, { dataId: unknown; shape: number[] }>;
        const va = b.readSync(a.dataId), vc = b.readSync(c.dataId);
        if (va.length !== vc.length) throw new Error('LogicalOr : formes différentes');
        const out = b.makeOutput(a.shape, 'bool');
        const v = b.typedArrayFromHeap(out);
        for (let i = 0; i < v.length; i++) v[i] = va[i] || vc[i] ? 1 : 0;
        return out as never;
      },
    });
  }
  // si ce moteur n'est pas disponible dans ce navigateur, TensorFlow garde le sien
  if (voulu) { try { await tf.setBackend(voulu); } catch { /* moteur par défaut */ } }
  await tf.ready();
  // 2) Magenta, lui, refuse de se charger dans un worker (il prépare un contexte audio dont on n'a pas besoin ici) :
  //    on le rassure le temps de son chargement, puis on remet tout en place.
  const g = globalThis as unknown as Record<string, unknown>;
  const wgs = g.WorkerGlobalScope;
  g.global ??= globalThis;
  g.window ??= globalThis;
  g.OfflineAudioContext ??= class {};
  try { g.WorkerGlobalScope = undefined; } catch { /* rien */ }
  let modules;
  try {
    modules = await Promise.all([import('@magenta/music/esm/transcription/model'), import('@magenta/music/esm/core/audio_utils')]);
  } finally {
    try { g.WorkerGlobalScope = wgs; } catch { /* rien */ }
  }
  const [{ OnsetsAndFrames }, au] = modules;
  const modele = new OnsetsAndFrames(checkpoint);
  await modele.initialize();
  return { modele, au, moteur: tf.getBackend() };
}

self.onmessage = async (e: MessageEvent<Entree>) => {
  const msg = e.data;
  if (msg.type === 'annuler') { annule = true; return; }
  annule = false;
  try {
    const { modele, au, moteur } = await charger(msg.checkpoint, msg.moteur, msg.wasm);
    envoyer({ type: 'modele', moteur });
    const notes: NoteBrute[] = [];
    for (let k = 0; k < msg.tranches.length; k++) {
      if (annule) throw new Error('Transcription annulée.');
      envoyer({ type: 'progres', fait: k, total: msg.tranches.length });
      const t = msg.tranches[k];
      const morceau = msg.audio.subarray(Math.floor(t.debut * SR), Math.min(msg.audio.length, Math.ceil(t.fin * SR)));
      const mel = au.powerToDb(au.melSpectrogram(morceau, { sampleRate: SR, hopLength: 512, nMels: 229, nFft: 2048, fMin: 30 }));
      const ns = await modele.transcribeFromMelSpec(mel.map((a) => Array.from(a)) as number[][]);
      ajouterTranche(notes, t, (ns.notes ?? []).map((n) => ({ debut: (n.startTime ?? 0) + t.debut, fin: (n.endTime ?? 0) + t.debut, midi: n.pitch ?? 60, velocite: n.velocity ?? 80 })));
      // laisser passer un éventuel message « annuler »
      await new Promise((r) => setTimeout(r, 0));
    }
    envoyer({ type: 'progres', fait: msg.tranches.length, total: msg.tranches.length });
    envoyer({ type: 'fini', notes: notes.sort((a, b) => a.debut - b.debut || a.midi - b.midi) });
  } catch (err) {
    console.warn('worker', (err as Error).stack);
    envoyer({ type: 'erreur', message: (err as Error).message || String(err) });
  }
};
