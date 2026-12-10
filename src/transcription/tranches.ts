import type { NoteBrute } from './pulsation';

/**
 * Le modèle écoute l'enregistrement par tranches (progression régulière, annulation rapide), avec une marge
 * de chaque côté : une note commencée près d'une frontière est entendue en entier par l'une des deux tranches.
 */
export const SEGMENT = 20;
export const MARGE = 2;

export type Tranche = { debut: number; fin: number; garderDe: number; garderA: number };

export function decouper(duree: number): Tranche[] {
  const out: Tranche[] = [];
  for (let d = 0; d < duree; d += SEGMENT) {
    out.push({ debut: Math.max(0, d - MARGE), fin: Math.min(duree, d + SEGMENT + MARGE), garderDe: d, garderA: d + SEGMENT >= duree ? Infinity : d + SEGMENT });
  }
  return out;
}

/** Tolérance autour des frontières : une note juste à la limite est gardée par les deux tranches, puis dédoublonnée. */
const TOLERANCE = 0.3;

/** Ajoute les notes d'une tranche (temps déjà absolus) sans créer de doublon près des frontières. */
export function ajouterTranche(toutes: NoteBrute[], tranche: Tranche, notes: NoteBrute[]): void {
  for (const n of notes) {
    if (n.debut < tranche.garderDe - TOLERANCE || n.debut >= tranche.garderA + TOLERANCE) continue;
    const proche = n.debut < tranche.garderDe + TOLERANCE;
    if (proche && toutes.some((m) => m.midi === n.midi && Math.abs(m.debut - n.debut) < 0.1)) continue;
    toutes.push(n);
  }
}
