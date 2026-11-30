/** Hauteurs de notes, noms français et numérotation d'octaves française (Do3 = MIDI 60). */
export type Letter = 0 | 1 | 2 | 3 | 4 | 5 | 6;
export type Alter = -2 | -1 | 0 | 1 | 2;
export interface Pitch { letter: Letter; alter: Alter; octave: number }

export const LETTER_NAMES: readonly string[] = ['Do', 'Ré', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
export const MIDI_MIN = 21;
export const MIDI_MAX = 108;

const LETTER_SEMIS = [0, 2, 4, 5, 7, 9, 11];
const ALTER_SYMBOLS: Record<Alter, string> = { [-2]: '𝄫', [-1]: '♭', 0: '', 1: '♯', 2: '𝄪' };

export function pitchToMidi(p: Pitch): number {
  return (p.octave + 2) * 12 + LETTER_SEMIS[p.letter] + p.alter;
}

export function midiToPitch(midi: number, prefer: 'sharp' | 'flat' = 'sharp'): Pitch {
  const octave = Math.floor(midi / 12) - 2;
  const pc = ((midi % 12) + 12) % 12;
  const natural = LETTER_SEMIS.indexOf(pc);
  if (natural >= 0) return { letter: natural as Letter, alter: 0, octave };
  if (prefer === 'sharp') return { letter: LETTER_SEMIS.indexOf(pc - 1) as Letter, alter: 1, octave };
  return { letter: LETTER_SEMIS.indexOf(pc + 1) as Letter, alter: -1, octave };
}

export function pitchName(p: Pitch, opts: { octave?: boolean } = {}): string {
  const base = LETTER_NAMES[p.letter] + ALTER_SYMBOLS[p.alter];
  return opts.octave === false ? base : base + p.octave;
}

export function diatonicIndex(p: Pitch): number {
  return p.octave * 7 + p.letter;
}
