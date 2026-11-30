import type { DefiMode } from './types';

export type DefiVerdict = 'attente' | 'juste' | 'faux' | 'ensemble-requis';

/** Fenêtre (ms) dans laquelle des notes comptent comme jouées ensemble. */
export const CHORD_WINDOW_MS = 150;

/**
 * Vérifie la réponse d'un défi au piano, note après note.
 * - une : une seule note, parmi celles acceptées ;
 * - suite : les notes dans l'ordre ;
 * - ensemble : toutes les notes dans une fenêtre de 150 ms.
 */
export function createDefiChecker(attendu: number[], mode: DefiMode, octaveExacte: boolean) {
  const same = (a: number, b: number) => (octaveExacte ? a === b : (((a - b) % 12) + 12) % 12 === 0);
  let progress = 0;
  let chord: { notes: number[]; start: number } | null = null;

  return {
    press(midi: number, t: number): DefiVerdict {
      if (mode === 'une') return attendu.some((a) => same(a, midi)) ? 'juste' : 'faux';
      if (mode === 'suite') {
        if (same(attendu[progress], midi)) {
          progress++;
          if (progress === attendu.length) { progress = 0; return 'juste'; }
          return 'attente';
        }
        progress = same(attendu[0], midi) ? 1 : 0;
        return 'faux';
      }
      // ensemble
      if (!attendu.some((a) => same(a, midi))) { chord = null; return 'faux'; }
      if (!chord || t - chord.start > CHORD_WINDOW_MS) {
        const late = chord !== null;
        chord = { notes: [midi], start: t };
        if (late) return 'ensemble-requis';
      } else if (!chord.notes.some((m) => same(m, midi))) {
        chord.notes.push(midi);
      }
      const complete = attendu.every((a) => chord!.notes.some((m) => same(a, m)));
      if (complete) { chord = null; return 'juste'; }
      return 'attente';
    },
    reset() { progress = 0; chord = null; },
  };
}
