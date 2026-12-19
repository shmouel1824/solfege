import type { StaffNote } from '../components/Staff/Staff';
import type { Clef, StaffLayout } from '../theory/clef';
import type { Chiffrage } from '../theory/duration';
import { beats } from '../theory/duration';
import { pitchToMidi } from '../theory/pitch';
import { parseVoix, type Evenement } from './notation';
import type { Morceau, Version } from './types';

/** Largeur logique d'une ligne de partition (le dessin est ensuite agrandi à la largeur de la page). */
export const LARGEUR_LIGNE = 820;
const MARGE_CLE = 74;
const MARGE_CHIFFRAGE = 34;

export interface Ligne {
  layout: StaffLayout;
  notes: StaffNote[];
  barlines: number[];
  ties: [string, string][];
  chiffrage?: Chiffrage;
  extent: { low: number; high: number };
  /** Numéro de la première mesure (à partir de 1 ; 0 pour une levée). */
  premiereMesure: number;
}

/** Ce que joue l'écoute : un moment du morceau, ses notes, et les têtes à allumer. */
export interface Moment {
  temps: number;
  duree: number;
  midis: number[];
  ids: string[];
  ligne: number;
  /** Note liée à la suivante : on ne la rejoue pas. */
  lieeAvant: boolean;
  /** Numéro de la mesure, comme sur la partition (0 pour une levée). */
  mesure: number;
}

export interface Partition {
  lignes: Ligne[];
  moments: Moment[];
  /** Durée totale, en noires. */
  total: number;
}

interface Voix { nom: 'd' | 'g'; clef: Clef; ev: Evenement[] }

export function mesuresParLigne(m: Morceau): number {
  return m.chiffrage === '3/8' || m.chiffrage === '6/8' ? 3 : 4;
}

export interface Options {
  /** Décalage d'octave : -1, 0 ou +1. */
  octave?: number;
  /** Extrait : seulement les N premières notes de la main droite (et la main gauche jusque-là). */
  maxNotes?: number;
  parLigne?: number;
  /** Largeur d'une ligne (unités de la portée) ; plus étroite, la partition s'affiche plus grande. */
  largeur?: number;
}

/** Mesures par ligne et largeur de ligne pour une taille de partition donnée (1 = normale). */
export function tailleLignes(m: Morceau, zoom: number): { parLigne: number; largeur: number } {
  if (!zoom || zoom === 1) return { parLigne: mesuresParLigne(m), largeur: LARGEUR_LIGNE };
  return { parLigne: Math.max(1, Math.round(mesuresParLigne(m) / zoom)), largeur: Math.round(LARGEUR_LIGNE / zoom) };
}

export function miseEnPage(m: Morceau, version: Version, opts: Options = {}): Partition {
  const parLigne = opts.parLigne ?? mesuresParLigne(m);
  const decale = (ev: Evenement[]) => (opts.octave
    ? ev.map((e) => ({ ...e, notes: e.notes.map((p) => ({ ...p, octave: p.octave + opts.octave! })) }))
    : ev);
  const voix: Voix[] = [{ nom: 'd', clef: 'sol', ev: decale(parseVoix(m.mainDroite, m.chiffrage, m.levee)) }];
  if (version === 'sol-fa') voix.push({ nom: 'g', clef: 'fa', ev: decale(parseVoix(m.mainGauche, m.chiffrage, m.levee)) });
  let limite = Infinity;
  if (opts.maxNotes) {
    const suivante = voix[0].ev.filter((e) => e.notes.length > 0)[opts.maxNotes];
    if (suivante) limite = suivante.temps;
    for (const v of voix) v.ev = v.ev.filter((e) => e.temps < limite);
  }
  const pleines = voix.filter((v) => v.ev.length > 0);
  const nbMesures = Math.max(...pleines.map((v) => v.ev[v.ev.length - 1].mesure + 1));
  const layout: StaffLayout = version === 'sol-fa' ? 'grand' : 'sol';

  const allMidis = voix.flatMap((v) => v.ev.flatMap((e) => e.notes.map(pitchToMidi)));
  const extent = { low: Math.min(...allMidis), high: Math.max(...allMidis) };

  const lignes: Ligne[] = [];
  const xDe = new Map<string, number>(); // `${voix}-${index}` -> x
  const ligneDe = new Map<number, number>(); // mesure -> ligne
  for (let debut = 0, li = 0; debut < nbMesures; debut += parLigne, li++) {
    const fin = Math.min(nbMesures, debut + parLigne);
    const gauche = MARGE_CLE + (li === 0 ? MARGE_CHIFFRAGE : 0);
    // largeur de chaque mesure : selon le nombre de moments distincts (les doubles croches ont de la place)
    const poids: number[] = [];
    const debuts: number[][] = [];
    for (let mes = debut; mes < fin; mes++) {
      const d = [...new Set(voix.flatMap((v) => v.ev.filter((e) => e.mesure === mes).map((e) => e.debut)))].sort((a, b) => a - b);
      debuts.push(d);
      poids.push(Math.max(3, d.length) + 1);
    }
    const unite = ((opts.largeur ?? LARGEUR_LIGNE) - gauche - 6) / poids.reduce((a, b) => a + b, 0);
    const barlines: number[] = [];
    let x0 = gauche;
    for (let k = 0; k < fin - debut; k++) {
      const mes = debut + k;
      ligneDe.set(mes, li);
      const largeur = poids[k] * unite;
      const pas = (largeur - 22) / Math.max(1, debuts[k].length);
      for (const v of voix) {
        v.ev.forEach((e, i) => {
          if (e.mesure === mes) xDe.set(`${v.nom}-${i}`, x0 + 16 + debuts[k].indexOf(e.debut) * pas);
        });
      }
      x0 += largeur;
      barlines.push(x0 - 4);
    }
    // la mesure incomplète du début (levée) porte le numéro 0, comme sur une partition imprimée
    const midisLigne = voix.flatMap((v) => v.ev.filter((e) => e.mesure >= debut && e.mesure < fin).flatMap((e) => e.notes.map(pitchToMidi)));
    const extentLigne = midisLigne.length ? { low: Math.min(...midisLigne), high: Math.max(...midisLigne) } : extent;
    lignes.push({ layout, notes: [], barlines, ties: [], chiffrage: li === 0 ? m.chiffrage : undefined, extent: extentLigne, premiereMesure: debut + (m.levee ? 0 : 1) + ((m.numeroPremiereMesure ?? 1) - 1) });
  }

  const moments: Moment[] = [];
  for (const v of voix) {
    v.ev.forEach((e, i) => {
      const li = ligneDe.get(e.mesure)!;
      const x = xDe.get(`${v.nom}-${i}`)!;
      const ids: string[] = [];
      if (e.notes.length === 0) {
        const id = `${v.nom}-${i}-r`;
        lignes[li].notes.push({ id, pitch: { letter: 6, alter: 0, octave: v.clef === 'sol' ? 3 : 1 }, x, state: 'idle', duree: e.duree, clef: v.clef });
      } else {
        e.notes.forEach((p, k) => {
          const id = `${v.nom}-${i}-${k}`;
          ids.push(id);
          lignes[li].notes.push({ id, pitch: p, x, state: 'idle', duree: e.duree, clef: v.clef });
        });
        if (e.lie && v.ev[i + 1] && ligneDe.get(v.ev[i + 1].mesure) === li) {
          lignes[li].ties.push([`${v.nom}-${i}-0`, `${v.nom}-${i + 1}-0`]);
        }
      }
      if (ids.length) {
        moments.push({
          temps: e.temps, duree: beats(e.duree), midis: e.notes.map(pitchToMidi), ids, ligne: li,
          lieeAvant: i > 0 && v.ev[i - 1].lie,
          mesure: e.mesure + (m.levee ? 0 : 1) + ((m.numeroPremiereMesure ?? 1) - 1),
        });
      }
    });
  }
  moments.sort((a, b) => a.temps - b.temps);
  const total = Math.min(limite, Math.max(...pleines.map((v) => { const l = v.ev[v.ev.length - 1]; return l.temps + beats(l.duree); })));
  return { lignes, moments, total };
}
