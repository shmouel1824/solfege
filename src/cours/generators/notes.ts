import { isBlack } from '../../components/Piano/layout';
import { LETTER_NAMES, midiToPitch, pitchToMidi, type Letter } from '../../theory/pitch';
import type { StaffLayout } from '../../theory/clef';
import type { Question } from '../types';
import { midiOfName, naturalsBetween, nameOf, pianoRange, pick, randInt, shuffleChoices, type Generator, type Rng } from './util';

type NotesParams = { layout?: 'sol' | 'fa' | 'grand'; de?: string; a?: string };
const DEFAULT_RANGE: Record<'sol' | 'fa' | 'grand', [string, string]> = {
  sol: ['Do3', 'La4'],
  fa: ['Mi1', 'Do3'],
  grand: ['Do1', 'Do5'],
};
function rangeOf(params?: Record<string, unknown>): { layout: StaffLayout; de: string; a: string } {
  const pp = (params ?? {}) as NotesParams;
  const layout = pp.layout ?? 'sol';
  const [d, a] = DEFAULT_RANGE[layout];
  return { layout, de: pp.de ?? d, a: pp.a ?? a };
}

/** Distracteurs : noms de notes voisins (± 1 à 3 lettres). */
function letterDistractors(rng: Rng, letter: number): string[] {
  const offsets = [1, -1, 2, -2, 3, -3];
  const out: string[] = [];
  while (out.length < 3) {
    const o = pick(rng, offsets);
    const name = LETTER_NAMES[(((letter + o) % 7) + 7) % 7];
    if (!out.includes(name)) out.push(name);
  }
  return out;
}

const jouerNote: Generator = (rng, params) => {
  const { layout, de, a } = rangeOf(params);
  const pitch = pick(rng, naturalsBetween(de, a));
  const midi = pitchToMidi(pitch);
  return {
    generateur: 'jouer-note',
    enonce: 'Joue cette note au piano.',
    portee: { layout, notes: [{ note: nameOf(pitch) }] },
    reponse: { type: 'piano', mode: 'une', attendu: [midi], octaveExacte: true, ...pianoRange(midiOfName(de), midiOfName(a)) },
    explication: `C’était un ${nameOf(pitch)}.`,
  };
};

const nommerNote: Generator = (rng, params) => {
  const { layout, de, a } = rangeOf(params);
  const pitch = pick(rng, naturalsBetween(de, a));
  const correct = nameOf(pitch, false);
  return {
    generateur: 'nommer-note',
    enonce: 'Quelle est cette note ?',
    portee: { layout, notes: [{ note: nameOf(pitch) }] },
    reponse: { type: 'choix', ...shuffleChoices(rng, correct, letterDistractors(rng, pitch.letter)) },
    explication: `Cette note est un ${correct}.`,
  };
};

const jouerOctave: Generator = (rng, params) => {
  const [lo, hi] = ((params ?? {}) as { octaves?: [number, number] }).octaves ?? [1, 5];
  const octave = randInt(rng, lo, hi);
  const letter = randInt(rng, 0, 6) as Letter;
  const pitch = { letter, alter: 0 as const, octave };
  const midi = pitchToMidi(pitch);
  return {
    generateur: 'jouer-octave',
    enonce: `Joue le ${LETTER_NAMES[letter]} de l’octave ${octave}.`,
    reponse: {
      type: 'piano', mode: 'une', attendu: [midi], octaveExacte: true,
      de: Math.max(21, (lo + 2) * 12), a: Math.min(108, (hi + 2) * 12 + 11),
    },
    explication: `L’octave ${octave} commence au Do${octave} : c’était le ${nameOf(pitch)}.`,
  };
};

const LINES = ['la 1re ligne', 'la 2e ligne', 'la 3e ligne', 'la 4e ligne', 'la 5e ligne'];
const ligneCle: Generator = (rng) => {
  const kind = randInt(rng, 0, 3);
  const pickLines = (correct: string) => shuffleChoices(rng, correct, LINES.filter((l) => l !== correct).sort(() => rng() - 0.5).slice(0, 3));
  const q = (enonce: string, choix: { choix: string[]; correct: number }, explication: string): Question =>
    ({ generateur: 'ligne-cle', enonce, reponse: { type: 'choix', ...choix }, explication });
  switch (kind) {
    case 0: return q('Sur quelle ligne se pose la clé de sol ?', pickLines('la 2e ligne'), 'La clé de sol s’enroule autour de la 2e ligne : c’est la ligne du Sol.');
    case 1: return q('Sur quelle ligne se pose la clé de fa ?', pickLines('la 4e ligne'), 'Les deux points de la clé de fa encadrent la 4e ligne : c’est la ligne du Fa.');
    case 2: return q('Quelle note se trouve sur la 2e ligne en clé de sol ?', shuffleChoices(rng, 'Sol', letterDistractors(rng, 4)), 'La clé de sol donne son nom à la 2e ligne : Sol.');
    default: return q('Quelle note se trouve sur la 4e ligne en clé de fa ?', shuffleChoices(rng, 'Fa', letterDistractors(rng, 3)), 'La clé de fa donne son nom à la 4e ligne : Fa.');
  }
};

const jouerAlteration: Generator = (rng, params) => {
  const { layout, de, a } = rangeOf(params);
  const blacks: number[] = [];
  for (let m = midiOfName(de); m <= midiOfName(a); m++) if (isBlack(m)) blacks.push(m);
  const midi = pick(rng, blacks);
  const flat = rng() < 0.5;
  const pitch = midiToPitch(midi, flat ? 'flat' : 'sharp');
  const base = { ...pitch, alter: 0 as const };
  return {
    generateur: 'jouer-alteration',
    enonce: 'Joue cette note altérée.',
    portee: { layout, notes: [{ note: nameOf(pitch) }] },
    reponse: { type: 'piano', mode: 'une', attendu: [midi], octaveExacte: true, ...pianoRange(midiOfName(de), midiOfName(a)) },
    explication: flat
      ? `${nameOf(pitch)} est la touche noire juste à gauche de ${nameOf(base)}.`
      : `${nameOf(pitch)} est la touche noire juste à droite de ${nameOf(base)}.`,
  };
};

export const NOTE_GENERATORS = {
  'jouer-note': jouerNote,
  'nommer-note': nommerNote,
  'jouer-octave': jouerOctave,
  'ligne-cle': ligneCle,
  'jouer-alteration': jouerAlteration,
} satisfies Record<string, Generator>;
