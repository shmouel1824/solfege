import { candidatePitches } from '../../exercise/generator';
import type { ReadingSettings } from '../../exercise/settings';
import type { Clef, StaffLayout } from '../../theory/clef';
import { pitchToMidi, type Pitch } from '../../theory/pitch';

/** Une note proposée sur la portée de choix. */
export interface NoteChoix { key: string; pitch: Pitch; midi: number; clef: Clef }

const BAS = 36;  // Do1 : bas de la zone affichée par défaut (grand système)
const HAUT = 84; // Do5 : haut de la zone affichée par défaut

/** Disposition de la portée de choix : grand système, sauf pour les clés d'ut. */
export const layoutDuChoix = (layout: StaffLayout): StaffLayout => (layout === 'ut3' || layout === 'ut4' ? layout : 'grand');

/**
 * Toutes les notes qu'on peut choisir : la zone habituelle (Do1–Do5, ou autour d'une clé d'ut),
 * élargie à la plage actuelle, avec les altérations du réglage. En grand système, une note
 * appartient à la portée de fa sous Do3, à celle de sol à partir de Do3 ; le Do3 est proposé sur les deux.
 */
export function notesAffichees(s: Pick<ReadingSettings, 'low' | 'high' | 'layout' | 'accidentals'>): NoteChoix[] {
  const disposition = layoutDuChoix(s.layout);
  const [bas, haut] = disposition === 'grand' ? [BAS, HAUT] : [48, 72];
  const pitches = candidatePitches({ low: Math.min(bas, s.low), high: Math.max(haut, s.high), accidentals: s.accidentals });
  const out: NoteChoix[] = [];
  for (const p of pitches) {
    const midi = pitchToMidi(p);
    if (disposition !== 'grand') { out.push({ key: `${disposition}-${p.letter}${p.alter}${p.octave}`, pitch: p, midi, clef: disposition as Clef }); continue; }
    const clef: Clef = p.octave >= 3 ? 'sol' : 'fa';
    if (clef === 'sol' && p.letter === 0 && p.alter === 0 && p.octave === 3) out.push({ key: 'fa-003', pitch: p, midi, clef: 'fa' });
    out.push({ key: `${clef}-${p.letter}${p.alter}${p.octave}`, pitch: p, midi, clef });
  }
  return out.sort((a, b) => a.midi - b.midi || (a.clef === b.clef ? 0 : a.clef === 'fa' ? -1 : 1));
}

/** Plage choisie entre deux notes cliquées (dans n'importe quel ordre), et la clé qui en découle. */
export function plageEntre(a: NoteChoix, b: NoteChoix, layoutActuel: StaffLayout): Pick<ReadingSettings, 'low' | 'high' | 'layout'> {
  const low = Math.min(a.midi, b.midi);
  const high = Math.max(a.midi, b.midi);
  if (layoutActuel === 'ut3' || layoutActuel === 'ut4') return { low, high, layout: layoutActuel };
  const layout: StaffLayout = a.clef === 'sol' && b.clef === 'sol' ? 'sol' : a.clef === 'fa' && b.clef === 'fa' ? 'fa' : 'grand';
  return { low, high, layout };
}
