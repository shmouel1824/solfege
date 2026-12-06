/** Figures de notes et de silences, durées exprimées en temps (noire = 1). */
export type Figure = 'ronde' | 'blanche' | 'noire' | 'croche' | 'double-croche';
export interface Duree { figure: Figure; pointee?: boolean; silence?: boolean }
export type Chiffrage = '2/4' | '3/4' | '4/4' | '3/8' | '6/8';

export const FIGURES: readonly Figure[] = ['ronde', 'blanche', 'noire', 'croche', 'double-croche'];

export const FIGURE_NAMES: Record<Figure, string> = {
  ronde: 'ronde', blanche: 'blanche', noire: 'noire', croche: 'croche', 'double-croche': 'double croche',
};
export const REST_NAMES: Record<Figure, string> = {
  ronde: 'pause', blanche: 'demi-pause', noire: 'soupir', croche: 'demi-soupir', 'double-croche': 'quart de soupir',
};
const BASE_BEATS: Record<Figure, number> = { ronde: 4, blanche: 2, noire: 1, croche: 0.5, 'double-croche': 0.25 };

export function beats(d: Duree): number {
  return BASE_BEATS[d.figure] * (d.pointee ? 1.5 : 1);
}

export function dureeName(d: Duree): string {
  const base = d.silence ? REST_NAMES[d.figure] : FIGURE_NAMES[d.figure];
  if (!d.pointee) return base;
  // accord du participe : les noms de figures sont féminins, ceux des silences masculins (sauf « pause » et « demi-pause »)
  const feminine = !d.silence || d.figure === 'ronde' || d.figure === 'blanche';
  return `${base} ${feminine ? 'pointée' : 'pointé'}`;
}

export function parseDuree(s: string): Duree {
  const m = s.match(/^(.*?)(\.| pointée| pointé)$/);
  const pointee = m !== null;
  const name = m ? m[1] : s;
  for (const f of FIGURES) {
    if (FIGURE_NAMES[f] === name || f === name) return pointee ? { figure: f, pointee } : { figure: f };
    if (REST_NAMES[f] === name) return pointee ? { figure: f, silence: true, pointee } : { figure: f, silence: true };
  }
  throw new Error(`Durée invalide : ${s}`);
}

/** Durée d'une mesure, en noires (3/8 = 1,5 noire). */
export function measureBeats(c: Chiffrage): number {
  const [num, den] = c.split('/').map(Number);
  return (num * 4) / den;
}
