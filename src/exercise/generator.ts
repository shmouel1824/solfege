import { pitchToMidi, MIDI_MAX, MIDI_MIN, type Alter, type Letter, type Pitch } from '../theory/pitch';
import { isBlack } from '../components/Piano/layout';
import type { ReadingSettings } from './settings';

export type Rng = () => number;

function allowed(letter: Letter, alter: Alter, midi: number, level: ReadingSettings['accidentals']): boolean {
  if (alter === 0) return true;
  if (level === 'aucune') return false;
  if (Math.abs(alter) === 2) return level === 'doubles';
  if (isBlack(midi)) return true;
  // Mi♯, Si♯, Fa♭, Do♭
  return level === 'rares' || level === 'doubles';
}

/** Toutes les graphies autorisées dont la hauteur est dans la plage. */
export function candidatePitches(s: Pick<ReadingSettings, 'low' | 'high' | 'accidentals'>): Pitch[] {
  const out: Pitch[] = [];
  for (let octave = -2; octave <= 8; octave++) {
    for (let l = 0; l < 7; l++) {
      for (const alter of [-2, -1, 0, 1, 2] as Alter[]) {
        const p: Pitch = { letter: l as Letter, alter, octave };
        const m = pitchToMidi(p);
        if (m < Math.max(s.low, MIDI_MIN) || m > Math.min(s.high, MIDI_MAX)) continue;
        if (allowed(p.letter, alter, m, s.accidentals)) out.push(p);
      }
    }
  }
  return out;
}

/** Tirage pondéré (poids par MIDI, 1 par défaut), sans répéter la touche précédente si possible. */
export function nextPitch(s: ReadingSettings, rng: Rng, previous?: Pitch, weights?: Map<number, number>): Pitch {
  let pool = candidatePitches(s);
  if (pool.length === 0) throw new Error('Aucune note possible avec ces réglages.');
  if (previous) {
    const pm = pitchToMidi(previous);
    const others = pool.filter((p) => pitchToMidi(p) !== pm);
    if (others.length) pool = others;
  }
  const w = pool.map((p) => weights?.get(pitchToMidi(p)) ?? 1);
  const total = w.reduce((a, b) => a + b, 0);
  let r = rng() * total;
  for (let i = 0; i < pool.length; i++) {
    r -= w[i];
    if (r < 0) return pool[i];
  }
  return pool[pool.length - 1];
}
