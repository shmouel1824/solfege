import type { StaffLayout } from '../theory/clef';
import { MIDI_MAX, MIDI_MIN } from '../theory/pitch';
import { candidatePitches } from './generator';

export type Mode = 'statique' | 'defilant' | 'flash';
export type Accidentals = 'aucune' | 'simples' | 'rares' | 'doubles';

export interface ReadingSettings {
  layout: StaffLayout;
  low: number;
  high: number;
  accidentals: Accidentals;
  mode: Mode;
  noteCount: number;
  speed: number;
  flashMs: number;
  exactOctave: boolean;
  pianoOctaves: number;
  showKeyLabels: boolean;
  timer: boolean;
  /** Défilant : le tapis s'arrête avant la clé tant que la note n'est pas jouée. */
  waitForNote: boolean;
  /** Défilant : la vitesse s'adapte au jeu (vitesse choisie = vitesse de départ). */
  adaptiveSpeed: boolean;
  /** Défilant : notes à venir en gris clair. */
  dimUpcoming: boolean;
}

export const MODE_LABELS: Record<Mode, { label: string; help: string }> = {
  statique: { label: 'Statique', help: 'La note reste affichée jusqu’à ce que vous la jouiez.' },
  defilant: { label: 'Défilant', help: 'Les notes défilent : jouez-les avant qu’elles ne sortent de la portée.' },
  flash: { label: 'Flash', help: 'La note apparaît un instant puis disparaît : lisez vite !' },
};

export const ACCIDENTAL_LABELS: Record<Accidentals, string> = {
  aucune: 'Aucune',
  simples: 'Dièses et bémols',
  rares: 'Avec Mi♯, Si♯, Fa♭, Do♭',
  doubles: 'Avec doubles altérations',
};

export const PRESETS: { id: string; label: string; settings: Partial<ReadingSettings> }[] = [
  { id: 'n1', label: 'Premiers pas', settings: { layout: 'sol', low: 60, high: 67, accidentals: 'aucune' } },
  { id: 'n2', label: 'Clé de sol', settings: { layout: 'sol', low: 60, high: 81, accidentals: 'aucune' } },
  { id: 'n3', label: 'Clé de fa', settings: { layout: 'fa', low: 40, high: 60, accidentals: 'aucune' } },
  { id: 'n4', label: 'Grand système', settings: { layout: 'grand', low: 36, high: 84, accidentals: 'simples' } },
  { id: 'n5', label: 'Virtuose', settings: { layout: 'grand', low: 21, high: 108, accidentals: 'rares', mode: 'defilant', speed: 90 } },
];

export const DEFAULT_SETTINGS: ReadingSettings = {
  layout: 'sol',
  low: 60,
  high: 67,
  accidentals: 'aucune',
  mode: 'statique',
  noteCount: 20,
  speed: 60,
  flashMs: 1000,
  exactOctave: true,
  pianoOctaves: 2,
  showKeyLabels: false,
  timer: true,
  waitForNote: false,
  adaptiveSpeed: false,
  dimUpcoming: true,
};

const LAYOUTS = ['sol', 'fa', 'ut3', 'ut4', 'grand'];
const isInt = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v);

export function validateSettings(s: ReadingSettings): string[] {
  const errors: string[] = [];
  if (!LAYOUTS.includes(s.layout) || !(s.mode in MODE_LABELS) || !(s.accidentals in ACCIDENTAL_LABELS)
    || ![s.low, s.high, s.speed, s.flashMs, s.pianoOctaves].every(isInt)
    || ![s.exactOctave, s.showKeyLabels, s.timer, s.waitForNote, s.adaptiveSpeed, s.dimUpcoming].every((b) => typeof b === 'boolean')) {
    return ['Réglages invalides.'];
  }
  if (s.low < MIDI_MIN || s.high > MIDI_MAX) errors.push('La plage doit rester entre La-1 et Do7.');
  if (s.low > s.high) errors.push('La note la plus basse doit être sous la note la plus haute.');
  else if (candidatePitches(s).length === 0)
    errors.push('Aucune note possible avec ces réglages : élargissez la plage ou activez les altérations.');
  if (!(isInt(s.noteCount) && s.noteCount >= 5 && s.noteCount <= 200)) errors.push('Le nombre de notes doit être entre 5 et 200.');
  if (!(s.speed >= 20 && s.speed <= 200)) errors.push('La vitesse doit être entre 20 et 200.');
  if (!(s.flashMs >= 200 && s.flashMs <= 3000)) errors.push('La durée du flash doit être entre 0,2 et 3 secondes.');
  if (!(s.pianoOctaves >= 0 && s.pianoOctaves <= 7)) errors.push('La largeur du piano doit être entre 1 et 7 octaves.');
  return errors;
}

/** Clé stable d'une configuration, pour les records. Les options d'affichage n'y entrent pas. */
export function settingsKey(s: ReadingSettings): string {
  const { layout, low, high, accidentals, mode, noteCount, speed, flashMs, exactOctave } = s;
  const key: unknown[] = [layout, low, high, accidentals, mode, noteCount, mode === 'defilant' ? speed : 0, mode === 'flash' ? flashMs : 0, exactOctave];
  // Options ajoutées après coup : seulement si activées, pour garder les records existants.
  if (mode === 'defilant' && s.waitForNote) key.push('attendre');
  if (mode === 'defilant' && s.adaptiveSpeed) key.push('adaptatif');
  return JSON.stringify(key);
}
