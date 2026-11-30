import type { StaffNote } from '../components/Staff/Staff';
import { parseDuree } from '../theory/duration';
import { parsePitch } from '../theory/pitch';
import type { PorteeSpec } from './types';

/** Convertit une portée décrite dans une leçon en notes positionnées pour <Staff>. */
export function porteeToStaff(p: PorteeSpec, width: number): { notes: StaffNote[]; barlines: number[]; ties: [string, string][] } {
  const start = p.chiffrage ? 110 : 90;
  const n = p.notes.length;
  const spacing = n > 1 ? Math.min(110, (width - 40 - start) / (n - 1)) : 0;
  const offset = n > 1 ? 0 : (width - start - 40) / 2;
  const notes: StaffNote[] = p.notes.map((nn, i) => ({
    id: `n${i}`,
    pitch: parsePitch(nn.note),
    x: start + offset + i * spacing,
    state: 'idle',
    duree: nn.duree ? parseDuree(nn.duree) : undefined,
    label: nn.etiquette,
    highlight: nn.enAvant,
  }));
  const barlines = (p.barres ?? [])
    .filter((i) => notes[i])
    .map((i) => (i + 1 < n ? notes[i].x + (notes[i + 1].x - notes[i].x) / 2 + 7 : Math.min(width - 2, notes[i].x + 30)));
  const ties = (p.liaisons ?? []).map(([a, b]) => [`n${a}`, `n${b}`] as [string, string]);
  return { notes, barlines, ties };
}
