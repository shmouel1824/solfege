import { normaliserReglages, type ReglagesOreille } from './oreille';

const CLE = 'solfege.oreille.reglages';

export function lireReglages(): ReglagesOreille {
  try { return normaliserReglages(JSON.parse(localStorage.getItem(CLE) ?? 'null')); } catch { return normaliserReglages(null); }
}

export function ecrireReglages(r: ReglagesOreille): void {
  try { localStorage.setItem(CLE, JSON.stringify(r)); } catch { /* stockage indisponible */ }
}
