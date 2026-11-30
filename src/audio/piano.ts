import * as Tone from 'tone';

/** Échantillons Salamander Grand Piano embarqués (noms Tone.js → fichiers). */
export const SAMPLE_FILES: Record<string, string> = (() => {
  const out: Record<string, string> = { A0: 'A0.mp3' };
  for (let o = 1; o <= 7; o++) {
    out[`C${o}`] = `C${o}.mp3`;
    out[`D#${o}`] = `Ds${o}.mp3`;
    out[`F#${o}`] = `Fs${o}.mp3`;
    out[`A${o}`] = `A${o}.mp3`;
  }
  out.C8 = 'C8.mp3';
  return out;
})();

let sampler: Tone.Sampler | null = null;
let ready = false;
let loading: Promise<void> | null = null;
let unlocking: Promise<void> | null = null;

/** À appeler dans un geste de l'utilisateur : les navigateurs bloquent l'audio avant. */
export function unlockAudio(): Promise<void> {
  if (!unlocking) unlocking = Tone.start().catch(() => { unlocking = null; });
  return unlocking;
}

export function loadPiano(): Promise<void> {
  if (!loading) {
    loading = new Promise<void>((resolve, reject) => {
      sampler = new Tone.Sampler({
        urls: SAMPLE_FILES,
        baseUrl: `${import.meta.env.BASE_URL}samples/piano/`,
        release: 1.2,
        onload: () => { ready = true; resolve(); },
        onerror: (e) => { loading = null; reject(e); },
      }).toDestination();
    });
  }
  return loading;
}

export function isPianoReady(): boolean {
  return ready;
}

/** Les octaves de Tone.js sont anglo-saxonnes : on passe toujours par la fréquence MIDI. */
const freq = (midi: number) => Tone.Frequency(midi, 'midi').toFrequency();

export function playNote(midi: number, velocity = 0.8): void {
  if (!ready || !sampler) return;
  sampler.triggerAttack(freq(midi), undefined, velocity);
}

export function releaseNote(midi: number): void {
  if (!ready || !sampler) return;
  sampler.triggerRelease(freq(midi));
}
