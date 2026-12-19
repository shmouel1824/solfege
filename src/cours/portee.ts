import type { StaffNote } from '../components/Staff/Staff';
import { parseDuree } from '../theory/duration';
import { parsePitch } from '../theory/pitch';
import type { PorteeSpec } from './types';

/** Convertit une portée décrite dans une leçon en notes positionnées pour <Staff>. */
export function porteeToStaff(p: PorteeSpec, width: number): { notes: StaffNote[]; barlines: number[]; ties: [string, string][] } {
  const start = (p.chiffrage ? 110 : 90) + Math.min(7, Math.abs(p.armure ?? 0)) * 11;
  // colonne de chaque note : une note « ensemble » reste dans la colonne de la précédente
  let c = -1;
  const col = p.notes.map((nn, i) => (nn.ensemble && i > 0 ? c : ++c));
  const n = c + 1;
  const spacing = n > 1 ? Math.min(110, (width - 40 - start) / (n - 1)) : 0;
  const offset = n > 1 ? 0 : (width - start - 40) / 2;
  const notes: StaffNote[] = p.notes.map((nn, i) => ({
    id: `n${i}`,
    pitch: parsePitch(nn.note),
    x: start + offset + col[i] * spacing,
    state: 'idle',
    duree: nn.duree ? parseDuree(nn.duree) : undefined,
    label: nn.etiquette,
    highlight: nn.enAvant,
  }));
  const barlines = (p.barres ?? [])
    .filter((i) => notes[i])
    .map((i) => {
      const suivante = notes.slice(i + 1).find((x) => x.x > notes[i].x);
      return suivante ? notes[i].x + (suivante.x - notes[i].x) / 2 + 7 : Math.min(width - 2, notes[i].x + 30);
    });
  const ties = (p.liaisons ?? []).map(([a, b]) => [`n${a}`, `n${b}`] as [string, string]);
  return { notes, barlines, ties };
}
