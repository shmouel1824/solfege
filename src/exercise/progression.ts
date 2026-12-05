import { MIDI_MAX, MIDI_MIN, midiToPitch, pitchName, pitchToMidi } from '../theory/pitch';
import { candidatePitches } from './generator';
import type { ReadingSettings } from './settings';
import type { SessionSummary } from './session';

/** Précision minimale (incluse) pour débloquer une nouvelle note. */
export const PASS_THRESHOLD = 0.9;
const NEW_NOTE_WEIGHT = 3;
const STAY_WEIGHT = 2;
const RECENT_MAX = 2;

export type Direction = 'up' | 'down';

export function canProgress(accuracy: number): boolean {
  return accuracy >= PASS_THRESHOLD - 1e-9;
}

/** Hauteur jouable la plus proche hors de la plage, dans la direction donnée ; null au bout du piano. */
export function neighborMidi(s: ReadingSettings, dir: Direction): number | null {
  const wide = dir === 'up'
    ? { low: s.high + 1, high: MIDI_MAX, accidentals: s.accidentals }
    : { low: MIDI_MIN, high: s.low - 1, accidentals: s.accidentals };
  if (wide.low > wide.high) return null;
  const midis = candidatePitches(wide).map(pitchToMidi);
  if (midis.length === 0) return null;
  return dir === 'up' ? Math.min(...midis) : Math.max(...midis);
}

export function extendRange(s: ReadingSettings, dir: Direction): { settings: ReadingSettings; midi: number } | null {
  const midi = neighborMidi(s, dir);
  if (midi === null) return null;
  return { settings: dir === 'up' ? { ...s, high: midi } : { ...s, low: midi }, midi };
}

export function neighborName(midi: number, dir: Direction): string {
  return pitchName(midiToPitch(midi, dir === 'up' ? 'sharp' : 'flat'));
}

export function newNoteWeights(midi: number): [number, number][] {
  return [[midi, NEW_NOTE_WEIGHT]];
}

/** « Rester sur cette zone » : notes ajoutées récemment et notes ratées pendant la séance. */
export function stayWeights(recent: number[], perNote: SessionSummary['perNote']): [number, number][] {
  const out = new Map<number, number>();
  for (const m of recent) out.set(m, STAY_WEIGHT);
  for (const p of perNote) if (p.err > 0) out.set(p.midi, STAY_WEIGHT);
  return [...out];
}

export function pushRecent(recent: number[], midi: number): number[] {
  return [...recent.filter((m) => m !== midi), midi].slice(-RECENT_MAX);
}
