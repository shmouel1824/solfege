import type { Rng } from '../../exercise/generator';
import type { Question } from '../types';
import { midiToPitch, parsePitch, pitchName, pitchToMidi, type Pitch } from '../../theory/pitch';
import { isBlack } from '../../components/Piano/layout';

export type { Rng };
export type Generator = (rng: Rng, params?: Record<string, unknown>) => Question;

export const pick = <T,>(rng: Rng, arr: readonly T[]): T => arr[Math.floor(rng() * arr.length)];
export const randInt = (rng: Rng, lo: number, hi: number) => lo + Math.floor(rng() * (hi - lo + 1));

/** Mélange les choix et renvoie l'index de la bonne réponse. */
export function shuffleChoices(rng: Rng, correct: string, others: string[]): { choix: string[]; correct: number } {
  const all = [correct, ...others.filter((o, i) => o !== correct && others.indexOf(o) === i)];
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return { choix: all, correct: all.indexOf(correct) };
}

export const midiOfName = (s: string) => pitchToMidi(parsePitch(s));
export const nameOf = (p: Pitch, octave = true) => pitchName(p, { octave });

/** Notes naturelles (touches blanches) entre deux noms de notes inclus. */
export function naturalsBetween(de: string, a: string): Pitch[] {
  const out: Pitch[] = [];
  for (let m = midiOfName(de); m <= midiOfName(a); m++) if (!isBlack(m)) out.push(midiToPitch(m));
  return out;
}

/** Plage de piano à afficher : du Do au Si englobant [lo, hi], au moins 2 octaves. */
export function pianoRange(lo: number, hi: number): { de: number; a: number } {
  let de = Math.floor(lo / 12) * 12;
  let a = Math.floor(hi / 12) * 12 + 11;
  if (a - de < 23) a = de + 23;
  return { de: Math.max(21, de), a: Math.min(108, a) };
}

export const p = (s: string) => parsePitch(s);
