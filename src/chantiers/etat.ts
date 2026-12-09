import type { Mains, ModeJeu } from '../morceaux/jeu';
import type { Morceau } from '../morceaux/types';
import type { Critere } from './types';

/** Avancement des chantiers, dans le navigateur (et dans l'export de la progression). */
export const CLE_CHANTIERS = 'solfege.chantiers';

export interface Partie { date: number; niveau: number; precision: number; tempoPct: number; mode: ModeJeu; mains: Mains; reussi: boolean }
export interface EtatChantier {
  source?: Morceau;           // le morceau importé par l'utilisateur (jamais publié)
  melodie?: Morceau;          // le même, main droite réduite à la mélodie
  reussis: number[];
  meilleurs: Record<string, { precision: number; tempoPct: number }>;
  journal: Partie[];
}
const VIDE: EtatChantier = { reussis: [], meilleurs: {}, journal: [] };

function lireTout(): Record<string, EtatChantier> {
  try {
    const v = JSON.parse(localStorage.getItem(CLE_CHANTIERS) ?? '{}');
    return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  } catch { return {}; }
}
function ecrireTout(t: Record<string, EtatChantier>) {
  try { localStorage.setItem(CLE_CHANTIERS, JSON.stringify(t)); } catch { /* stockage indisponible */ }
}
export function lireEtat(id: string): EtatChantier {
  const e = lireTout()[id];
  return e ? { ...VIDE, ...e, reussis: e.reussis ?? [], meilleurs: e.meilleurs ?? {}, journal: e.journal ?? [] } : { ...VIDE };
}
function modifier(id: string, f: (e: EtatChantier) => EtatChantier): EtatChantier {
  const tout = lireTout();
  const e = f(lireEtat(id));
  tout[id] = e;
  ecrireTout(tout);
  return e;
}

export const garderSource = (id: string, m: Morceau, melodie?: Morceau) =>
  modifier(id, ({ melodie: _m, ...e }) => { void _m; return { ...e, source: m, ...(melodie ? { melodie } : {}) }; });
export const oublierSource = (id: string) => modifier(id, ({ source: _s, melodie: _m, ...e }) => { void _s; void _m; return e; });
export const marquerReussi = (id: string, niveau: number) =>
  modifier(id, (e) => ({ ...e, reussis: e.reussis.includes(niveau) ? e.reussis : [...e.reussis, niveau].sort((a, b) => a - b) }));

/** Le critère est-il rempli par cette partie ? (jouer plus vite, ou en rythme quand l'attente suffit, compte aussi) */
export function critereRempli(c: Critere, p: { precision: number; tempoPct: number; mode: ModeJeu; mains: Mains; facile: boolean }): boolean {
  if (p.facile) return false;
  if (p.precision < c.precision || p.tempoPct < c.tempoPct) return false;
  if (c.mode === 'rythme' && p.mode !== 'rythme') return false;
  if (c.mains === 'deux' && p.mains !== 'deux') return false;
  if (c.mains !== 'deux' && p.mains !== c.mains && p.mains !== 'deux') return false;
  return true;
}

/** Enregistre une partie jouée à un niveau ; renvoie l'état et si le niveau vient d'être réussi. */
export function noterPartie(
  id: string, niveau: number, c: Critere | null,
  p: { precision: number; tempoPct: number; mode: ModeJeu; mains: Mains; facile: boolean }, now = Date.now(),
): { etat: EtatChantier; reussi: boolean } {
  const reussi = !!c && critereRempli(c, p);
  const etat = modifier(id, (e) => {
    const avant = e.meilleurs[niveau];
    const meilleurs = !p.facile && (!avant || p.precision > avant.precision || (p.precision === avant.precision && p.tempoPct > avant.tempoPct))
      ? { ...e.meilleurs, [niveau]: { precision: p.precision, tempoPct: p.tempoPct } } : e.meilleurs;
    const journal = [...e.journal, { date: now, niveau, precision: p.precision, tempoPct: p.tempoPct, mode: p.mode, mains: p.mains, reussi }].slice(-200);
    const reussis = reussi && !e.reussis.includes(niveau) ? [...e.reussis, niveau].sort((a, b) => a - b) : e.reussis;
    return { ...e, meilleurs, journal, reussis };
  });
  return { etat, reussi };
}

/** Premier niveau pas encore réussi (le niveau « en cours »). */
export function niveauCourant(e: EtatChantier, total: number): number {
  for (let n = 0; n < total; n++) if (!e.reussis.includes(n)) return n;
  return total - 1;
}
/** Un niveau est ouvert si c'est le premier, ou si le précédent est réussi. */
export const estOuvert = (e: EtatChantier, n: number) => n === 0 || e.reussis.includes(n - 1) || e.reussis.includes(n);

export function exporterChantiers() { return lireTout(); }
export function importerChantiers(v: unknown) {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return;
  const propre: Record<string, EtatChantier> = {};
  for (const [k, e] of Object.entries(v as Record<string, EtatChantier>)) {
    if (e && typeof e === 'object' && Array.isArray(e.reussis)) propre[k] = { ...VIDE, ...e };
  }
  ecrireTout({ ...lireTout(), ...propre });
}
