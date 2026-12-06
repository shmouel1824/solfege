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

/** Identifiant d'une vidéo YouTube (11 caractères) depuis un lien collé, ou null. */
export function idYoutube(texte: string): string | null {
  const t = texte.trim();
  if (/^[\w-]{11}$/.test(t)) return t;
  let u: URL;
  try { u = new URL(t); } catch { return null; }
  const hote = u.hostname.replace(/^(www|m|music)\./, '');
  let id: string | null = null;
  if (hote === 'youtu.be') id = u.pathname.slice(1).split('/')[0];
  else if (hote === 'youtube.com' || hote === 'youtube-nocookie.com') {
    id = u.searchParams.get('v') ?? u.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1] ?? null;
  }
  return id && /^[\w-]{11}$/.test(id) ? id : null;
}

/** Lie (ou retire, avec null) une vidéo YouTube à un morceau de « Ma réserve ». Renvoie false si le lien n'est pas reconnu. */
export function lierVideo(id: string, lien: string | null): boolean {
  const liste = lireMaReserve();
  const m = liste.find((x) => x.id === id);
  if (!m) return false;
  if (lien === null) {
    delete m.youtube;
  } else {
    const v = idYoutube(lien);
    if (!v) return false;
    m.youtube = { id: v, titre: m.titre };
  }
  ecrire(liste);
  return true;
}
