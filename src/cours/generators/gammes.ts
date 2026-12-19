import { parsePitch, pitchToMidi, type Alter, type Letter, type Pitch } from '../../theory/pitch';
import { nameOf, pianoRange, pick, randInt, shuffleChoices, type Generator } from './util';

/** Noms des intervalles, par nombre de notes comptées (2 = seconde … 8 = octave). */
export const NOMS_INTERVALLES: Record<number, string> = { 2: 'seconde', 3: 'tierce', 4: 'quarte', 5: 'quinte', 6: 'sixte', 7: 'septième', 8: 'octave' };

/** Note naturelle `k - 1` lettres au-dessus (k = nombre de notes de l'intervalle). */
export function naturelleAuDessus(p: Pitch, k: number): Pitch {
  const idx = p.octave * 7 + p.letter + (k - 1);
  return { letter: (idx % 7) as Letter, alter: 0, octave: Math.floor(idx / 7) };
}

/** Une note épelée sur la lettre donnée, à la hauteur midi donnée (Fa + 1 demi-ton = Fa♯). */
function epeler(letter: number, octave: number, midi: number): Pitch {
  const nat: Pitch = { letter: (((letter % 7) + 7) % 7) as Letter, alter: 0, octave: octave + Math.floor(letter / 7) };
  return { ...nat, alter: (midi - pitchToMidi(nat)) as Alter };
}

export const MAJEURE = [2, 2, 1, 2, 2, 2, 1];
export const MINEURE_NATURELLE = [2, 1, 2, 2, 1, 2, 2];
export const MINEURE_HARMONIQUE = [2, 1, 2, 2, 1, 3, 1];

/** La gamme montante sur une octave (8 notes), bien épelée : une lettre par degré. */
export function gamme(tonique: string, pas: number[] = MAJEURE): Pitch[] {
  const t = parsePitch(tonique);
  let midi = pitchToMidi(t);
  const out: Pitch[] = [t];
  for (let i = 0; i < 7; i++) {
    midi += pas[i];
    out.push(epeler(t.letter + i + 1, t.octave, midi));
  }
  return out;
}

/** Accord de trois sons sur `fondamentale` : majeur (4 + 3 demi-tons) ou mineur (3 + 4). */
export function accord(fondamentale: string, nature: 'majeur' | 'mineur'): Pitch[] {
  const f = parsePitch(fondamentale);
  const m = pitchToMidi(f);
  return [f, epeler(f.letter + 2, f.octave, m + (nature === 'majeur' ? 4 : 3)), epeler(f.letter + 4, f.octave, m + 7)];
}

/** Tonalités majeures et leur armure (dièses > 0, bémols < 0), avec leur relative mineure. */
export const TONALITES: { majeur: string; armure: number; mineur: string }[] = [
  { majeur: 'Do', armure: 0, mineur: 'La' },
  { majeur: 'Sol', armure: 1, mineur: 'Mi' },
  { majeur: 'Ré', armure: 2, mineur: 'Si' },
  { majeur: 'La', armure: 3, mineur: 'Fa♯' },
  { majeur: 'Mi', armure: 4, mineur: 'Do♯' },
  { majeur: 'Fa', armure: -1, mineur: 'Ré' },
  { majeur: 'Si♭', armure: -2, mineur: 'Sol' },
  { majeur: 'Mi♭', armure: -3, mineur: 'Do' },
  { majeur: 'La♭', armure: -4, mineur: 'Fa' },
];
export const ORDRE_DIESES = ['Fa♯', 'Do♯', 'Sol♯', 'Ré♯', 'La♯', 'Mi♯', 'Si♯'];
export const ORDRE_BEMOLS = ['Si♭', 'Mi♭', 'La♭', 'Ré♭', 'Sol♭', 'Do♭', 'Fa♭'];

export const decrireArmure = (a: number) =>
  a === 0 ? 'aucune altération' : a > 0 ? `${a} dièse${a > 1 ? 's' : ''} (${ORDRE_DIESES.slice(0, a).join(', ')})` : `${-a} bémol${a < -1 ? 's' : ''} (${ORDRE_BEMOLS.slice(0, -a).join(', ')})`;

const sans = (p: Pitch) => nameOf(p, false);

// ———————————————————————————— intervalles

const intervalleNom: Generator = (rng, params) => {
  const { max = 8 } = (params ?? {}) as { max?: number };
  const k = randInt(rng, 2, max);
  const depart: Pitch = { letter: randInt(rng, 0, 6) as Letter, alter: 0, octave: 3 };
  const arrivee = naturelleAuDessus(depart, k);
  const autres = [k - 1, k + 1, k + 2, k - 2].filter((x) => x >= 2 && x <= 8).slice(0, 3).map((x) => NOMS_INTERVALLES[x]);
  const { choix, correct } = shuffleChoices(rng, NOMS_INTERVALLES[k], autres);
  return {
    generateur: 'intervalle-nom',
    enonce: `Quel est cet intervalle, de ${sans(depart)} à ${sans(arrivee)} ?`,
    portee: { layout: 'sol', notes: [{ note: nameOf(depart) }, { note: nameOf(arrivee) }] },
    reponse: { type: 'choix', choix, correct },
    explication: `On compte les notes, la première et la dernière comprises : ${Array.from({ length: k }, (_, i) => sans(naturelleAuDessus(depart, i + 1))).join(', ')} → ${k} notes, c’est une ${NOMS_INTERVALLES[k]}.`,
  };
};

const jouerIntervalle: Generator = (rng, params) => {
  const { max = 8 } = (params ?? {}) as { max?: number };
  const k = randInt(rng, 2, max);
  const depart: Pitch = { letter: randInt(rng, 0, 6) as Letter, alter: 0, octave: 3 };
  const arrivee = naturelleAuDessus(depart, k);
  const m = pitchToMidi(arrivee);
  return {
    generateur: 'jouer-intervalle',
    enonce: `Joue une ${NOMS_INTERVALLES[k]} au-dessus de ${nameOf(depart)}, sur les touches blanches.`,
    portee: { layout: 'sol', notes: [{ note: nameOf(depart) }] },
    reponse: { type: 'piano', mode: 'une', attendu: [m], octaveExacte: true, ...pianoRange(pitchToMidi(depart) - 2, m + 2) },
    explication: `En comptant ${k} notes à partir de ${sans(depart)} : ${Array.from({ length: k }, (_, i) => sans(naturelleAuDessus(depart, i + 1))).join(', ')}. La ${NOMS_INTERVALLES[k]} au-dessus de ${nameOf(depart)} est ${nameOf(arrivee)}.`,
  };
};

// ———————————————————————————— gammes et tonalités

const jouerGamme: Generator = (rng, params) => {
  const { toniques = ['Do3', 'Sol3', 'Fa3'], mode = 'majeure' } = (params ?? {}) as { toniques?: string[]; mode?: 'majeure' | 'mineure-naturelle' | 'mineure-harmonique' };
  const tonique = pick(rng, toniques);
  const pas = mode === 'majeure' ? MAJEURE : mode === 'mineure-naturelle' ? MINEURE_NATURELLE : MINEURE_HARMONIQUE;
  const g = gamme(tonique, pas);
  const midis = g.map(pitchToMidi);
  const nomGamme = mode === 'majeure' ? 'majeure' : mode === 'mineure-naturelle' ? 'mineure naturelle' : 'mineure harmonique';
  const alterees = g.slice(0, 7).filter((x) => x.alter !== 0).map(sans);
  return {
    generateur: 'jouer-gamme',
    enonce: `Joue la gamme de ${sans(g[0])} ${nomGamme.replace('majeure', 'majeur').replace(/^mineure/, 'mineur')} en montant, de ${nameOf(g[0])} à ${nameOf(g[7])}.`,
    reponse: { type: 'piano', mode: 'suite', attendu: midis, octaveExacte: true, ...pianoRange(midis[0], midis[7]) },
    explication: `${g.map(sans).join(' – ')}${alterees.length ? ` : ${alterees.length > 1 ? 'les altérations sont' : 'l’altération est'} ${alterees.join(', ')}` : ' : aucune touche noire'}.`,
  };
};

const armureQ: Generator = (rng, params) => {
  const { max = 2, mineur = false } = (params ?? {}) as { max?: number; mineur?: boolean };
  const liste = TONALITES.filter((t) => Math.abs(t.armure) <= max);
  const t = pick(rng, liste);
  const nom = (x: (typeof TONALITES)[number]) => (mineur ? `${x.mineur} mineur` : `${x.majeur} majeur`);
  const forme = rng() < 0.5;
  if (forme) {
    const autres = liste.filter((x) => x !== t).sort(() => rng() - 0.5).slice(0, 3).map(nom);
    const { choix, correct } = shuffleChoices(rng, nom(t), autres);
    return {
      generateur: 'armure',
      enonce: `Quelle tonalité ${mineur ? 'mineure' : 'majeure'} a cette armure ?`,
      portee: { layout: 'sol', notes: [], armure: t.armure },
      reponse: { type: 'choix', choix, correct },
      explication: `${decrireArmure(t.armure)[0].toUpperCase()}${decrireArmure(t.armure).slice(1)} : c’est l’armure de ${t.majeur} majeur et de sa relative, ${t.mineur} mineur.`,
    };
  }
  const autres = liste.filter((x) => x !== t).sort(() => rng() - 0.5).slice(0, 3).map((x) => decrireArmure(x.armure));
  const { choix, correct } = shuffleChoices(rng, decrireArmure(t.armure), autres);
  return {
    generateur: 'armure',
    enonce: `Quelle est l’armure de ${nom(t)} ?`,
    reponse: { type: 'choix', choix, correct },
    explication: `${nom(t)[0].toUpperCase()}${nom(t).slice(1)} : ${decrireArmure(t.armure)}.`,
  };
};

const relative: Generator = (rng) => {
  const t = pick(rng, TONALITES);
  const versMineur = rng() < 0.6;
  const liste = TONALITES.filter((x) => x !== t).sort(() => rng() - 0.5).slice(0, 3);
  const bonne = versMineur ? `${t.mineur} mineur` : `${t.majeur} majeur`;
  const autres = liste.map((x) => (versMineur ? `${x.mineur} mineur` : `${x.majeur} majeur`));
  const { choix, correct } = shuffleChoices(rng, bonne, autres);
  return {
    generateur: 'relative',
    enonce: versMineur ? `Quelle est la relative mineure de ${t.majeur} majeur ?` : `Quelle est la relative majeure de ${t.mineur} mineur ?`,
    reponse: { type: 'choix', choix, correct },
    explication: `${t.mineur} mineur commence une tierce mineure (trois demi-tons) sous ${t.majeur} majeur ; les deux ont la même armure : ${decrireArmure(t.armure)}.`,
  };
};

// ———————————————————————————— accords

const ROOTS = ['Do3', 'Ré3', 'Mi3', 'Fa3', 'Sol3', 'La3', 'Si♭2', 'Fa♯3'];

const jouerAccord: Generator = (rng, params) => {
  const { natures = ['majeur', 'mineur'], fondamentales = ['Do3', 'Ré3', 'Mi3', 'Fa3', 'Sol3', 'La3'] } = (params ?? {}) as { natures?: ('majeur' | 'mineur')[]; fondamentales?: string[] };
  const f = pick(rng, fondamentales);
  const nature = pick(rng, natures);
  const a = accord(f, nature);
  const midis = a.map(pitchToMidi);
  return {
    generateur: 'jouer-accord',
    enonce: `Joue l’accord de ${sans(a[0])} ${nature} (les trois notes ensemble), à partir de ${nameOf(a[0])}.`,
    reponse: { type: 'piano', mode: 'ensemble', attendu: midis, octaveExacte: true, ...pianoRange(midis[0], midis[2]) },
    explication: `${sans(a[0])} ${nature} : ${a.map(sans).join(' – ')} (${nature === 'majeur' ? '4 puis 3 demi-tons' : '3 puis 4 demi-tons'}).`,
  };
};

const accordNature: Generator = (rng) => {
  const f = pick(rng, ROOTS);
  const nature = rng() < 0.5 ? 'majeur' : 'mineur';
  const a = accord(f, nature);
  return {
    generateur: 'accord-nature',
    enonce: `${a.map(sans).join(' – ')} : cet accord est-il majeur ou mineur ?`,
    portee: { layout: 'sol', notes: a.map((x) => ({ note: nameOf(x) })) },
    reponse: { type: 'choix', choix: ['majeur', 'mineur'], correct: nature === 'majeur' ? 0 : 1 },
    explication: `De ${sans(a[0])} à ${sans(a[1])}, il y a ${nature === 'majeur' ? '4 demi-tons (tierce majeure)' : '3 demi-tons (tierce mineure)'} : l’accord est ${nature}.`,
  };
};

const DEGRES = [{ n: 1, nom: 'Iᵉʳ' }, { n: 4, nom: 'IVᵉ' }, { n: 5, nom: 'Vᵉ' }];

const degreAccord: Generator = (rng) => {
  const t = pick(rng, TONALITES.filter((x) => Math.abs(x.armure) <= 2));
  const g = gamme(`${t.majeur}3`);
  const d = pick(rng, DEGRES);
  const bonne = `${sans(g[d.n - 1])} majeur`;
  const autres = [2, 3, 6, 7, 1, 4, 5].filter((x) => x !== d.n).map((x) => `${sans(g[x - 1])} majeur`).filter((x) => x !== bonne);
  const { choix, correct } = shuffleChoices(rng, bonne, autres.sort(() => rng() - 0.5).slice(0, 3));
  return {
    generateur: 'degre-accord',
    enonce: `En ${t.majeur} majeur, quel est l’accord du ${d.nom} degré ?`,
    reponse: { type: 'choix', choix, correct },
    explication: `La gamme de ${t.majeur} majeur : ${g.slice(0, 7).map(sans).join(', ')}. Le ${d.nom} degré est ${sans(g[d.n - 1])} : son accord, ${accord(nameOf(g[d.n - 1]), 'majeur').map(sans).join(' – ')}, est majeur.`,
  };
};

// ———————————————————————————— nuances, tempo, mesures composées

export const NUANCES: [string, string][] = [
  ['pp (pianissimo)', 'très doux'], ['p (piano)', 'doux'], ['mp (mezzo piano)', 'moyennement doux'], ['mf (mezzo forte)', 'moyennement fort'],
  ['f (forte)', 'fort'], ['ff (fortissimo)', 'très fort'], ['crescendo', 'de plus en plus fort'], ['decrescendo', 'de plus en plus doux'],
];
export const TEMPOS: [string, string][] = [
  ['Largo', 'très lent et large'], ['Adagio', 'lent'], ['Andante', 'allant, d’un pas tranquille'], ['Moderato', 'modéré'],
  ['Allegro', 'rapide et joyeux'], ['Presto', 'très rapide'], ['ritardando', 'en ralentissant'], ['accelerando', 'en accélérant'],
];

const nuanceTempo: Generator = (rng, params) => {
  const { liste = 'les-deux' } = (params ?? {}) as { liste?: 'nuances' | 'tempos' | 'les-deux' };
  const source = liste === 'nuances' ? NUANCES : liste === 'tempos' ? TEMPOS : pick(rng, [NUANCES, TEMPOS]);
  const [terme, sens] = pick(rng, source);
  const autres = source.filter(([t]) => t !== terme).sort(() => rng() - 0.5).slice(0, 3);
  const dansLeSens = rng() < 0.6;
  const { choix, correct } = dansLeSens
    ? shuffleChoices(rng, sens, autres.map(([, s]) => s))
    : shuffleChoices(rng, terme, autres.map(([t]) => t));
  return {
    generateur: 'nuance-tempo',
    enonce: dansLeSens ? `Que veut dire « ${terme} » ?` : `Quelle indication veut dire « ${sens} » ?`,
    reponse: { type: 'choix', choix, correct },
    explication: `« ${terme} » : ${sens}.`,
  };
};

const COMPOSEES = [
  { c: '6/8', temps: 2, croches: 6 },
  { c: '9/8', temps: 3, croches: 9 },
  { c: '12/8', temps: 4, croches: 12 },
];

const mesureComposee: Generator = (rng) => {
  const m = pick(rng, COMPOSEES);
  const q = randInt(rng, 0, 2);
  if (q === 0) {
    const { choix, correct } = shuffleChoices(rng, String(m.temps), ['2', '3', '4', '6', '9', '12'].filter((x) => x !== String(m.temps)).sort(() => rng() - 0.5).slice(0, 3));
    return {
      generateur: 'mesure-composee', enonce: `Combien de temps dans une mesure à ${m.c} ?`, reponse: { type: 'choix', choix, correct },
      explication: `À ${m.c}, il y a ${m.croches} croches groupées par trois : ${m.temps} temps d’une noire pointée chacun.`,
    };
  }
  if (q === 1) {
    const { choix, correct } = shuffleChoices(rng, String(m.croches), ['4', '6', '8', '9', '12'].filter((x) => x !== String(m.croches)).sort(() => rng() - 0.5).slice(0, 3));
    return {
      generateur: 'mesure-composee', enonce: `Combien de croches remplissent une mesure à ${m.c} ?`, reponse: { type: 'choix', choix, correct },
      explication: `Le chiffre du haut le dit : ${m.croches} croches (le 8 du bas désigne la croche).`,
    };
  }
  const { choix, correct } = shuffleChoices(rng, 'la noire pointée', ['la noire', 'la blanche', 'la croche']);
  return {
    generateur: 'mesure-composee', enonce: `À ${m.c}, quelle figure dure un temps ?`, reponse: { type: 'choix', choix, correct },
    explication: 'Dans une mesure composée, le temps se divise en trois croches : il dure une noire pointée.',
  };
};

export const GAMME_GENERATORS = {
  'intervalle-nom': intervalleNom,
  'jouer-intervalle': jouerIntervalle,
  'jouer-gamme': jouerGamme,
  armure: armureQ,
  relative,
  'jouer-accord': jouerAccord,
  'accord-nature': accordNature,
  'degre-accord': degreAccord,
  'nuance-tempo': nuanceTempo,
  'mesure-composee': mesureComposee,
} satisfies Record<string, Generator>;
