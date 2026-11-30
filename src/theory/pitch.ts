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

const PARSE_LETTERS: [string, Letter][] = [
  ['Sol', 4], ['Do', 0], ['Ré', 1], ['Re', 1], ['Mi', 2], ['Fa', 3], ['La', 5], ['Si', 6],
];
const PARSE_ALTERS: [string, Alter][] = [['𝄪', 2], ['𝄫', -2], ['##', 2], ['bb', -2], ['♯', 1], ['#', 1], ['♭', -1], ['b', -1]];

/** Lit un nom de note français : « Do3 », « Fa♯3 », « Mib3 », « La-1 », « Do𝄪3 ». */
export function parsePitch(s: string): Pitch {
  const fail = () => { throw new Error(`Note invalide : ${s}`); };
  const l = PARSE_LETTERS.find(([n]) => s.startsWith(n));
  if (!l) return fail();
  let rest = s.slice(l[0].length);
  let alter: Alter = 0;
  const a = PARSE_ALTERS.find(([sym]) => rest.startsWith(sym));
  if (a) { alter = a[1]; rest = rest.slice(a[0].length); }
  if (!/^-?\d$/.test(rest)) return fail();
  return { letter: l[1], alter, octave: Number(rest) };
}
