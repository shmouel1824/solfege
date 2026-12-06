import { dureesMesures, parseVoix } from './notation';
import type { Morceau } from './types';

/** « Ma réserve » : les mélodies gardées par l'élève, dans le navigateur (et l'export de la progression). */
export const CLE_MA_RESERVE = 'solfege.morceaux.perso';

function valide(x: unknown): x is Morceau {
  const m = x as Morceau;
  if (!m || typeof m.id !== 'string' || typeof m.titre !== 'string' || typeof m.mainDroite !== 'string' || typeof m.mainGauche !== 'string') return false;
  try {
    return dureesMesures(parseVoix(m.mainDroite, m.chiffrage, m.levee)).length > 0 && dureesMesures(parseVoix(m.mainGauche, m.chiffrage, m.levee)).length > 0;
  } catch { return false; }
}

export function lireMaReserve(): Morceau[] {
  try {
    const v = JSON.parse(localStorage.getItem(CLE_MA_RESERVE) ?? '[]');
    return Array.isArray(v) ? v.filter(valide) : [];
  } catch { return []; }
}

function ecrire(liste: Morceau[]) {
  try { localStorage.setItem(CLE_MA_RESERVE, JSON.stringify(liste)); } catch { /* stockage indisponible */ }
}

/** Garde une mélodie sous un titre ; renvoie le morceau enregistré (identifiant « perso-… »). */
export function garder(m: Morceau, titre: string): Morceau {
  const id = m.id.startsWith('perso-') ? m.id : `perso-${m.id}`;
  const garde: Morceau = { ...m, id, titre: titre.trim() || m.titre };
  ecrire([...lireMaReserve().filter((x) => x.id !== id), garde]);
  return garde;
}

export function retirer(id: string): void {
  ecrire(lireMaReserve().filter((x) => x.id !== id));
}

export function persoParId(id: string): Morceau | undefined {
  return lireMaReserve().find((m) => m.id === id);
}

export function importerMaReserve(v: unknown): void {
  if (Array.isArray(v) && v.every(valide)) ecrire(v);
}
