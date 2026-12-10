import type { NoteBrute } from './pulsation';

/** La dernière transcription, gardée dans ce navigateur pour ne pas avoir à la refaire. */
const CLE = 'solfege.transcription.derniere';
export interface Sauvegarde { titre: string; duree: number; notes: NoteBrute[]; date: string }

export function lireDerniere(): Sauvegarde | null {
  try {
    const s = JSON.parse(localStorage.getItem(CLE) ?? 'null');
    return s && Array.isArray(s.notes) ? s : null;
  } catch { return null; }
}
export function garderDerniere(s: Sauvegarde): void {
  try { localStorage.setItem(CLE, JSON.stringify({ ...s, notes: s.notes.map((n) => ({ ...n, debut: +n.debut.toFixed(3), fin: +n.fin.toFixed(3) })) })); } catch { /* espace plein : tant pis */ }
}
