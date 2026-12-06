import { measureBeats, type Chiffrage } from '../theory/duration';
import { midiToPitch, pitchName } from '../theory/pitch';
import type { Morceau } from './types';

/**
 * Générateur de mélodies d'exercice, sans IA : des règles simples de mélodie tonale
 * (gamme, notes voisines, phrases de 4 mesures, cadence finale sur la tonique), et un numéro (graine)
 * qui permet de retrouver exactement la même mélodie.
 */
export type Tonalite = 'do' | 'sol' | 'fa';
export type Rythmes = 'simples' | 'croches' | 'pointees';
export type Intervalles = 'voisines' | 'tierces' | 'quintes';

export interface ReglagesGenerateur {
  tonalite: Tonalite;
  /** Zone de notes (MIDI). */
  de: number;
  a: number;
  mesures: 4 | 8 | 16;
  chiffrage: '2/4' | '3/4' | '4/4';
  rythmes: Rythmes;
  intervalles: Intervalles;
}

export const REGLAGES_GENERATEUR: ReglagesGenerateur = {
  tonalite: 'do', de: 60, a: 72, mesures: 8, chiffrage: '4/4', rythmes: 'simples', intervalles: 'voisines',
};

export const TONALITES: Record<Tonalite, { nom: string; gamme: number[]; prefer: 'sharp' | 'flat' }> = {
  do: { nom: 'do majeur', gamme: [0, 2, 4, 5, 7, 9, 11], prefer: 'sharp' },
  sol: { nom: 'sol majeur (Fa♯)', gamme: [7, 9, 11, 0, 2, 4, 6], prefer: 'sharp' },
  fa: { nom: 'fa majeur (Si♭)', gamme: [5, 7, 9, 10, 0, 2, 4], prefer: 'flat' },
};

/** Modèles rythmiques par mesure, en codes de durée (voir notation.ts). */
const RYTHMES: Record<ReglagesGenerateur['chiffrage'], Record<Rythmes, string[][]>> = {
  '4/4': {
    simples: [['n', 'n', 'n', 'n'], ['n', 'n', 'b'], ['b', 'n', 'n'], ['b', 'b'], ['n', 'b', 'n']],
    croches: [['c', 'c', 'n', 'n', 'n'], ['n', 'c', 'c', 'n', 'n'], ['n', 'n', 'c', 'c', 'n'], ['c', 'c', 'c', 'c', 'n', 'n'], ['n', 'n', 'n', 'c', 'c']],
    pointees: [['n.', 'c', 'n', 'n'], ['n', 'n', 'n.', 'c'], ['b.', 'n'], ['n.', 'c', 'b']],
  },
  '3/4': {
    simples: [['n', 'n', 'n'], ['b', 'n'], ['n', 'b']],
    croches: [['c', 'c', 'n', 'n'], ['n', 'c', 'c', 'n'], ['n', 'n', 'c', 'c']],
    pointees: [['n.', 'c', 'n'], ['n', 'n.', 'c']],
  },
  '2/4': {
    simples: [['n', 'n'], ['b']],
    croches: [['c', 'c', 'n'], ['n', 'c', 'c'], ['c', 'c', 'c', 'c']],
    pointees: [['n.', 'c']],
  },
};
/** Fin de phrase (note longue) et fin du morceau. */
const FIN_PHRASE: Record<ReglagesGenerateur['chiffrage'], string[][]> = {
  '4/4': [['n', 'n', 'b'], ['b', 'b']], '3/4': [['n', 'b']], '2/4': [['b']],
};
const FIN: Record<ReglagesGenerateur['chiffrage'], string[]> = { '4/4': ['r'], '3/4': ['b', '-n'], '2/4': ['b'] };
const SAUTS: Record<Intervalles, [number, number][]> = {
  voisines: [[-1, 3], [1, 3], [0, 1]],
  tierces: [[-1, 3], [1, 3], [0, 1], [-2, 2], [2, 2]],
  quintes: [[-1, 3], [1, 3], [0, 1], [-2, 2], [2, 2], [-3, 1], [3, 1], [-4, 1], [4, 1]],
};

/** Petit générateur pseudo-aléatoire reproductible (mulberry32). */
function aleatoire(graine: number): () => number {
  let a = graine >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function genererMelodie(r: ReglagesGenerateur, graine: number): Morceau {
  const rnd = aleatoire(graine * 2654435761 + 1);
  const pick = <T,>(xs: T[]) => xs[Math.floor(rnd() * xs.length)];
  const ton = TONALITES[r.tonalite];
  const echelle: number[] = [];
  for (let m = r.de; m <= r.a; m++) if (ton.gamme.includes(((m % 12) + 12) % 12)) echelle.push(m);
  const degre = (m: number) => ton.gamme.indexOf(((m % 12) + 12) % 12); // 0 = tonique
  const toniques = echelle.map((m, i) => [m, i] as const).filter(([m]) => degre(m) === 0);
  if (echelle.length < 5 || toniques.length === 0) {
    throw new Error(`Zone trop étroite : choisissez au moins 5 notes de la gamme de ${ton.nom}, dont la tonique.`);
  }

  // 1. Le rythme, mesure par mesure
  const rythmes: string[][] = [];
  for (let k = 0; k < r.mesures; k++) {
    if (k === r.mesures - 1) rythmes.push(FIN[r.chiffrage]);
    else if ((k + 1) % 4 === 0) rythmes.push(pick(FIN_PHRASE[r.chiffrage]));
    else {
      const banque = [...RYTHMES[r.chiffrage].simples];
      if (r.rythmes !== 'simples') banque.push(...RYTHMES[r.chiffrage].croches);
      if (r.rythmes === 'pointees') banque.push(...RYTHMES[r.chiffrage].pointees, ...RYTHMES[r.chiffrage].pointees);
      rythmes.push(pick(banque));
    }
  }
  const sons = rythmes.map((ry) => ry.filter((c) => !c.startsWith('-')).length);
  const total = sons.reduce((a, b) => a + b, 0);
  // dernière note de chaque phrase (hors fin)
  const finsPhrase = new Set<number>();
  let cumul = 0;
  sons.forEach((n, k) => { cumul += n; if ((k + 1) % 4 === 0 && k < r.mesures - 1) finsPhrase.add(cumul - 1); });

  // 2. Les notes : une marche dans la gamme, attirée à la fin vers la tonique
  const milieu = (r.de + r.a) / 2;
  const cible = [...toniques].sort((x, y) => Math.abs(x[0] - milieu) - Math.abs(y[0] - milieu))[0][1];
  const departs = echelle.map((m, i) => [m, i] as const).filter(([m]) => [0, 2, 4].includes(degre(m)));
  let idx = [...departs].sort((x, y) => Math.abs(x[0] - milieu) - Math.abs(y[0] - milieu))[Math.floor(rnd() * Math.min(3, departs.length))][1];
  const pasMax = Math.max(...SAUTS[r.intervalles].map(([d]) => Math.abs(d)));
  const indices: number[] = [idx];
  for (let i = 1; i < total; i++) {
    const restants = total - 1 - i; // notes après celle-ci
    let choix = SAUTS[r.intervalles]
      .map(([d, w]) => [idx + d, w] as const)
      .filter(([j]) => j >= 0 && j < echelle.length)
      // la dernière note est la tonique, l'avant-dernière sa voisine : il faut pouvoir y arriver
      .filter(([j]) => (i === total - 1 ? j === cible : i === total - 2 ? Math.abs(j - cible) === 1 : Math.abs(j - cible) <= 1 + (restants - 1) * pasMax));
    if (finsPhrase.has(i)) {
      const dominante = choix.filter(([j]) => [4, 6, 1].includes(degre(echelle[j])));
      if (dominante.length) choix = dominante;
    }
    if (choix.length === 0) {
      // repli : avancer d'un degré vers la cible
      idx += Math.sign(cible - idx) || 1;
    } else {
      let x = rnd() * choix.reduce((s, [, w]) => s + w, 0);
      idx = choix.find(([, w]) => (x -= w) < 0)?.[0] ?? choix[0][0];
    }
    indices.push(idx);
  }
  const nomNote = (m: number) => pitchName(midiToPitch(m, ton.prefer));

  // 3. Écriture : main droite
  let n = 0;
  const mainDroite = rythmes.map((ry) => ry.map((c) => (c.startsWith('-') ? `-:${c.slice(1)}` : `${nomNote(echelle[indices[n++]])}:${c}`)).join(' ')).join(' | ');

  // 4. Main gauche : une basse par mesure (I, IV ou V selon les notes de la mesure)
  const accords = { I: [0, 2, 4], IV: [3, 5, 0], V: [4, 6, 1] } as const;
  const tenue = { '4/4': 'r', '3/4': 'b.', '2/4': 'b' }[r.chiffrage];
  n = 0;
  const basses = sons.map((nb, k) => {
    const degres = indices.slice(n, n + nb).map((i) => degre(echelle[i]));
    n += nb;
    let a: keyof typeof accords;
    if (k === r.mesures - 1 || k === 0) a = 'I';
    else if (k === r.mesures - 2 || (k + 1) % 4 === 0) a = 'V';
    else {
      const score = (x: keyof typeof accords) => degres.filter((d) => (accords[x] as readonly number[]).includes(d)).length;
      a = (['I', 'IV', 'V'] as const).reduce((best, x) => (score(x) > score(best) ? x : best), 'I' as keyof typeof accords);
    }
    const pc = ton.gamme[accords[a][0]];
    let midi = 43 + ((pc - 43) % 12 + 12) % 12; // entre Sol1 et Fa♯2
    if (midi > 54) midi -= 12;
    return `${nomNote(midi)}:${tenue}`;
  });
  const mainGauche = basses.join(' | ');

  const niveau = r.rythmes === 'simples' ? 1 : r.rythmes === 'croches' ? 2 : 3;
  const reglagesTexte = `${ton.nom}, ${r.mesures} mesures à ${r.chiffrage}, de ${nomNote(r.de)} à ${nomNote(r.a)}`;
  return {
    id: `exercice-${r.tonalite}-${r.de}-${r.a}-${r.mesures}-${r.chiffrage.replace('/', '')}-${r.rythmes}-${r.intervalles}-${graine}`,
    titre: `Mélodie d’exercice n° ${graine}`,
    compositeur: 'Générateur de l’application',
    epoque: reglagesTexte,
    niveau,
    chiffrage: r.chiffrage as Chiffrage,
    tempo: niveau === 1 ? 90 : 80,
    presentation: `Une mélodie inventée pour vous entraîner : ${reglagesTexte}. Elle avance surtout par notes voisines, respire toutes les 4 mesures et se termine sur la tonique.`,
    source: `Générée par l’application (sans IA), d’après vos réglages — numéro ${graine}. Libre de tout droit.`,
    mainDroite,
    mainGauche,
    accompagnement: 'Une basse par mesure (accords I, IV ou V), choisie par le générateur.',
    rechercheYoutube: '',
  };
}

/** Durée d'une mesure (pour les vérifications). */
export const dureeMesure = (r: ReglagesGenerateur) => measureBeats(r.chiffrage);
