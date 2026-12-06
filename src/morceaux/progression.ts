import { parseVoix } from './notation';
import { pitchToMidi } from '../theory/pitch';
import type { Mains, ModeJeu } from './jeu';
import type { Morceau, Version } from './types';

/** Meilleurs résultats par morceau, gardés dans le navigateur (et dans l'export de la progression). */
export const CLE_RESULTATS = 'solfege.morceaux.resultats';

export interface MeilleurResultat { precision: number; etoiles: 0 | 1 | 2 | 3; rythme?: number; date: number; fois: number }
export type Resultats = Record<string, MeilleurResultat>;

export const cleResultat = (id: string, version: Version, mode: ModeJeu, mains: Mains) =>
  `${id}|${version}|${mode}|${version === 'sol' ? 'droite' : mains}`;

export function lireResultats(): Resultats {
  try {
    const v = JSON.parse(localStorage.getItem(CLE_RESULTATS) ?? '{}');
    return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  } catch { return {}; }
}

/** Enregistre une partie ; renvoie vrai si c'est un nouveau meilleur résultat. */
export function enregistrerResultat(cle: string, r: { precision: number; etoiles: 0 | 1 | 2 | 3; rythme?: number }, now = Date.now()): boolean {
  const tous = lireResultats();
  const avant = tous[cle];
  const mieux = !avant || r.precision > avant.precision || (r.precision === avant.precision && (r.rythme ?? 0) > (avant.rythme ?? 0));
  tous[cle] = mieux ? { ...r, date: now, fois: (avant?.fois ?? 0) + 1 } : { ...avant, fois: avant.fois + 1 };
  try { localStorage.setItem(CLE_RESULTATS, JSON.stringify(tous)); } catch { /* stockage indisponible */ }
  return mieux;
}

/** Meilleures étoiles obtenues sur un morceau, toutes façons de jouer confondues. */
export function etoilesDuMorceau(id: string, r: Resultats = lireResultats()): number {
  return Math.max(0, ...Object.entries(r).filter(([k]) => k.startsWith(`${id}|`)).map(([, v]) => v.etoiles));
}

/** Notes d'un morceau (main droite, plus la gauche en sol + fa), pour les filtres. */
export function notesDuMorceau(m: Morceau, version: Version): number[] {
  const voix = version === 'sol-fa' ? [m.mainDroite, m.mainGauche] : [m.mainDroite];
  return voix.flatMap((v) => parseVoix(v, m.chiffrage, m.levee).flatMap((e) => e.notes.map(pitchToMidi)));
}

export interface Filtre { de?: number; a?: number; maxNotes?: number }

export function correspond(m: Morceau, version: Version, f: Filtre): boolean {
  const notes = notesDuMorceau(m, version);
  if (f.de !== undefined && Math.min(...notes) < f.de) return false;
  if (f.a !== undefined && Math.max(...notes) > f.a) return false;
  if (f.maxNotes !== undefined && notes.length > f.maxNotes) return false;
  return true;
}
