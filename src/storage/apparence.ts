/**
 * Réglages d'apparence de la partition, communs à toute l'application :
 * couleurs des notes (active, juste, fausse), bande verticale derrière la note active,
 * taille de la partition des morceaux et nom des notes sous la portée.
 * Une couleur `null` garde la couleur du thème (clair ou sombre).
 */
export interface Apparence {
  active: string | null;
  juste: string | null;
  fausse: string | null;
  bande: boolean;
  /** Taille de la partition des morceaux : 0,8 à 1,6 (1 = normale). */
  zoom: number;
  noms: boolean;
}

export const APPARENCE_DEFAUT: Apparence = { active: null, juste: null, fausse: null, bande: true, zoom: 1, noms: false };

/** Couleurs proposées pour la note active (la première est celle par défaut). */
export const COULEURS_ACTIVE: { nom: string; valeur: string | null }[] = [
  { nom: 'Rouge', valeur: null },
  { nom: 'Orange', valeur: '#f07c00' },
  { nom: 'Bleu', valeur: '#1f6feb' },
  { nom: 'Vert', valeur: '#14995a' },
  { nom: 'Rose', valeur: '#e0218a' },
  { nom: 'Noir', valeur: '#111111' },
  { nom: 'Prune (ancien)', valeur: '#6e2b6c' },
];

export const ZOOM_MIN = 0.8;
export const ZOOM_MAX = 1.6;

const CLE = 'solfege.apparence';
const EVENEMENT = 'solfege-apparence';
const COULEUR = /^#[0-9a-f]{6}$/i;

const couleur = (v: unknown) => (typeof v === 'string' && COULEUR.test(v) ? v.toLowerCase() : null);

export function lireApparence(): Apparence {
  try {
    const brut = JSON.parse(localStorage.getItem(CLE) ?? 'null');
    if (!brut || typeof brut !== 'object') return { ...APPARENCE_DEFAUT };
    const zoom = typeof brut.zoom === 'number' && Number.isFinite(brut.zoom) ? Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, brut.zoom)) : 1;
    return {
      active: couleur(brut.active),
      juste: couleur(brut.juste),
      fausse: couleur(brut.fausse),
      bande: brut.bande !== false,
      zoom,
      noms: brut.noms === true,
    };
  } catch {
    return { ...APPARENCE_DEFAUT };
  }
}

/** Pose les couleurs et l'option de bande sur la page (les couleurs choisies passent devant celles du thème). */
export function appliquerApparence(a: Apparence, racine: HTMLElement = document.documentElement): void {
  const poser = (variable: string, v: string | null) => (v ? racine.style.setProperty(variable, v) : racine.style.removeProperty(variable));
  poser('--note-active', a.active);
  poser('--note-ok', a.juste);
  poser('--note-err', a.fausse);
  racine.dataset.bande = a.bande ? 'oui' : 'non';
}

export function ecrireApparence(a: Apparence): void {
  try { localStorage.setItem(CLE, JSON.stringify(a)); } catch { /* stockage indisponible */ }
  appliquerApparence(a);
  window.dispatchEvent(new Event(EVENEMENT));
}

/** Pour réagir aux changements faits dans une autre page ou un autre onglet. */
export function ecouterApparence(f: () => void): () => void {
  const surStockage = (e: StorageEvent) => { if (e.key === CLE) { appliquerApparence(lireApparence()); f(); } };
  window.addEventListener(EVENEMENT, f);
  window.addEventListener('storage', surStockage);
  return () => { window.removeEventListener(EVENEMENT, f); window.removeEventListener('storage', surStockage); };
}
