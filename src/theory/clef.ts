import { diatonicIndex, type Pitch } from './pitch';

export type Clef = 'sol' | 'fa' | 'ut3' | 'ut4';
export type StaffLayout = Clef | 'grand';

export const CLEF_LABELS: Record<StaffLayout, string> = {
  sol: 'Clé de sol',
  fa: 'Clé de fa',
  ut3: 'Clé d’ut 3e ligne',
  ut4: 'Clé d’ut 4e ligne',
  grand: 'Grand système',
};

/** Note écrite sur la 1re ligne (en bas) de chaque clé, en numérotation française. */
const BOTTOM_LINE: Record<Clef, Pitch> = {
  sol: { letter: 2, alter: 0, octave: 3 }, // Mi3
  fa: { letter: 4, alter: 0, octave: 1 },  // Sol1
  ut3: { letter: 3, alter: 0, octave: 2 }, // Fa2
  ut4: { letter: 1, alter: 0, octave: 2 }, // Ré2
};

/** Position sur la portée : 0 = 1re ligne, 1 = 1er interligne, …, 8 = 5e ligne. */
export function staffStep(p: Pitch, clef: Clef): number {
  return diatonicIndex(p) - diatonicIndex(BOTTOM_LINE[clef]);
}

/** En grand système : à partir de Do3 (écrit), clé de sol ; en dessous, clé de fa. */
export function clefForPitch(p: Pitch, layout: StaffLayout): Clef {
  if (layout !== 'grand') return layout;
  return diatonicIndex(p) >= diatonicIndex({ letter: 0, alter: 0, octave: 3 }) ? 'sol' : 'fa';
}

