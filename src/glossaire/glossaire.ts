import { TERMES_ECRITURE } from './termes-ecriture';
import { TERMES_FORMES } from './termes-formes';
import { TERMES_THEORIE } from './termes-theorie';
import { TERMES_AJOUTS } from './termes-ajouts';
import type { Niveau, Terme, Theme } from './types';

export const THEMES: Record<Theme, string> = {
  notation: 'Notation', rythme: 'Rythme', tempo: 'Tempo', nuances: 'Nuances', articulation: 'Articulation et modes de jeu',
  caractere: 'Caractère et expression', theorie: 'Théorie : sons, intervalles, gammes', harmonie: 'Harmonie', ornements: 'Ornements',
  formes: 'Formes et genres', instruments: 'Instruments, voix, ensembles', styles: 'Styles et époques', jazz: 'Jazz et musiques actuelles', piano: 'Piano',
};
export const NIVEAUX: Record<Niveau, string> = { courant: 'Courant', intermediaire: 'Intermédiaire', rare: 'Rare' };

/** Clé de tri et de recherche : minuscules, sans accents ni apostrophes. */
export const normaliser = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, ' ').replace(/\s+/g, ' ').trim();

export const TERMES: Terme[] = [...TERMES_ECRITURE, ...TERMES_THEORIE, ...TERMES_FORMES, ...TERMES_AJOUTS]
  .sort((a, b) => normaliser(a.terme).localeCompare(normaliser(b.terme), 'fr'));
const PAR_ID = new Map(TERMES.map((t) => [t.id, t]));
export const termeParId = (id: string) => PAR_ID.get(id);

/** Première lettre (sans accent) pour l'index alphabétique. */
export const lettre = (t: Terme) => normaliser(t.terme).charAt(0).toUpperCase();

export interface Filtre { q?: string; theme?: Theme | null; niveau?: Niveau | null; lettre?: string | null }

/** Recherche : dans le terme et ses variantes d'abord, puis dans la définition et l'exemple. */
export function rechercher(f: Filtre): Terme[] {
  const q = normaliser(f.q ?? '');
  const base = TERMES.filter((t) => (!f.theme || t.theme === f.theme) && (!f.niveau || t.niveau === f.niveau) && (!f.lettre || lettre(t) === f.lettre));
  if (!q) return base;
  const noms = (t: Terme) => [t.terme, ...(t.aussi ?? [])].map(normaliser);
  const rang = (t: Terme) => {
    const ns = noms(t);
    if (ns.some((n) => n === q)) return 0;
    if (ns.some((n) => n.startsWith(q))) return 1;
    if (ns.some((n) => n.split(/[ ,()/-]+/).some((m) => m.startsWith(q)))) return 2;
    return 3;
  };
  const exact = base.filter((t) => rang(t) < 3).sort((a, b) => rang(a) - rang(b));
  const texte = base.filter((t) => !exact.includes(t) && normaliser(`${t.definition} ${t.exemple} ${t.origine ?? ''}`).includes(q));
  return [...exact, ...texte];
}

/** Un terme par jour (le même toute la journée), en évitant les plus courants. */
export function motDuJour(d = new Date()): Terme {
  const candidats = TERMES.filter((t) => t.niveau !== 'courant');
  const jour = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  return candidats[(jour * 37) % candidats.length];
}

// Mots trop généraux pour être signalés dans un texte.
const TROP_COURANTS = new Set(['note', 'temps', 'mesure', 'solo', 'air', 'voix-interieure', 'pont', 'forme', 'theme', 'motif', 'harmonie', 'melodie',
  'rythme', 'accord', 'phrase', 'partie', 'mouvement', 'reprise', 'trio', 'introduction', 'registre', 'suite', 'piano-instrument', 'piano-nuance', 'forte',
  'accompagnement', 'arrangement', 'portee', 'cle', 'ton', 'silence', 'point', 'chiffrage-baroque', 'pedale']);

/** Les termes du glossaire présents dans un texte (pour proposer des liens), sans les mots trop généraux. */
export function termesDans(texte: string, max = 8): Terme[] {
  const t = ` ${normaliser(texte).replace(/[^a-z0-9 ]/g, ' ')} `;
  const trouves: Terme[] = [];
  for (const terme of TERMES) {
    if (TROP_COURANTS.has(terme.id) || terme.niveau === 'courant') continue;
    const noms = [terme.terme, ...(terme.aussi ?? [])]
      .flatMap((n) => n.split(/[,()]/))
      .map((n) => normaliser(n).replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim())
      .filter((n) => n.length >= 4);
    if (noms.some((n) => t.includes(` ${n} `) || t.includes(` ${n}s `))) trouves.push(terme);
    if (trouves.length >= max) break;
  }
  return trouves;
}
