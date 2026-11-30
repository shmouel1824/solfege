import { loadPiano, playNote, releaseNote, unlockAudio } from './piano';

export interface PlayEvent { index: number; midi: number | null; startMs: number; durMs: number }
type Item = { midi: number | null; beats: number };

/** Instants de début et durées (ms) d'une suite de notes ou de silences, au tempo donné (noire = 1 temps). */
export function planSequence(items: Item[], tempo = 72): PlayEvent[] {
  const beatMs = 60000 / tempo;
  let t = 0;
  return items.map((it, index) => {
    const e = { index, midi: it.midi, startMs: t, durMs: it.beats * beatMs };
    t += e.durMs;
    return e;
  });
}

/** Joue la suite ; onStep(i) au début de chaque élément. stop() coupe immédiatement. */
export function playSequence(items: Item[], onStep: (index: number) => void, tempo = 72): { stop(): void; done: Promise<void> } {
  const plan = planSequence(items, tempo);
  const timers: ReturnType<typeof setTimeout>[] = [];
  const sounding = new Set<number>();
  let finish: () => void = () => {};
  const done = new Promise<void>((r) => { finish = r; });
  let stopped = false;

  unlockAudio();
  loadPiano().catch(() => {});
  for (const e of plan) {
    timers.push(setTimeout(() => {
      onStep(e.index);
      if (e.midi !== null) {
        playNote(e.midi, 0.75);
        sounding.add(e.midi);
        const m = e.midi;
        // relâchée à 90 % : deux notes identiques successives restent distinctes
        timers.push(setTimeout(() => { releaseNote(m); sounding.delete(m); }, e.durMs * 0.9));
      }
    }, e.startMs));
  }
  const total = plan.length ? plan[plan.length - 1].startMs + plan[plan.length - 1].durMs : 0;
  timers.push(setTimeout(() => finish(), total));

  return {
    stop() {
      if (stopped) return;
      stopped = true;
      timers.forEach(clearTimeout);
      sounding.forEach((m) => releaseNote(m));
      sounding.clear();
      finish();
    },
    done,
  };
}
