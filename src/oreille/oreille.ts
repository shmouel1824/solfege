/**
 * Oreille musicale : réglages, fabrication des questions et correction des réponses.
 * Les hauteurs sont des numéros MIDI (Do3, le Do du milieu, = 60).
 */
import type { Rng } from '../exercise/generator';

export type ExerciceId = 'hauteur' | 'note' | 'intervalle' | 'accord' | 'dictee';
export type AccordType = 'majeur' | 'mineur' | 'diminue' | 'augmente';
export type Sens = 'montant' | 'descendant' | 'ensemble' | 'melange';
export type Reference = 'chaque' | 'debut' | 'jamais';
/** `piano` : piano virtuel, clavier de l'ordinateur ou clavier MIDI connecté ; `noms` : boutons Do, Ré, Mi… */
export type ModeReponse = 'piano' | 'noms';

export interface ReglagesOreille {
  exercice: ExerciceId;
  /** Les notes que l'on peut entendre (MIDI). */
  notes: number[];
  /** Faut-il retrouver la bonne octave (au piano) ? Sinon, n'importe quel Do vaut pour un Do. */
  octaveExacte: boolean;
  /** « Quelle note ? » : nombre de notes jouées en même temps. */
  simultanees: 1 | 2 | 3;
  /** Dictée : nombre de notes de la mélodie. */
  longueur: number;
  /** Intervalles proposés, en demi-tons (1 à 12). */
  intervalles: number[];
  sens: Sens;
  accords: AccordType[];
  /** Durée de chaque son, en secondes. */
  duree: number;
  /** Nombre de réécoutes permises par question (-1 : illimité). */
  reecoutes: number;
  reference: Reference;
  reponse: ModeReponse;
  questions: number;
}

export const EXERCICES: { id: ExerciceId; icone: string; titre: string; resume: string }[] = [
  { id: 'hauteur', icone: '↕️', titre: 'Plus haut ou plus bas ?', resume: 'Deux notes : laquelle est la plus aiguë ? Le tout premier pas.' },
  { id: 'note', icone: '🎯', titre: 'Quelle note ?', resume: 'Reconnaître une note, ou plusieurs notes jouées ensemble.' },
  { id: 'intervalle', icone: '📏', titre: 'Quel intervalle ?', resume: 'L’écart entre deux notes : tierce, quinte, octave…' },
  { id: 'accord', icone: '🎨', titre: 'Majeur ou mineur ?', resume: 'La couleur d’un accord : clair, sombre, tendu…' },
  { id: 'dictee', icone: '✍️', titre: 'Dictée musicale', resume: 'Une courte mélodie à retrouver et à rejouer.' },
];

export const NOMS_INTERVALLES: Record<number, string> = {
  1: 'Seconde mineure', 2: 'Seconde majeure', 3: 'Tierce mineure', 4: 'Tierce majeure', 5: 'Quarte juste', 6: 'Triton',
  7: 'Quinte juste', 8: 'Sixte mineure', 9: 'Sixte majeure', 10: 'Septième mineure', 11: 'Septième majeure', 12: 'Octave',
};

/** Pour se souvenir d'un intervalle : le début d'un air connu (mélodies traditionnelles ou du domaine public). */
export const AIDE_INTERVALLES: Record<number, string> = {
  2: 'Frère Jacques (« Frè-re »)',
  4: 'Do-Mi, le début de l’accord majeur',
  5: 'La Marseillaise (« en-fants »)',
  7: 'Ah ! vous dirai-je, maman (« vous di- »)',
  12: 'Le grand saut de la Berceuse de Brahms',
};

export const ACCORDS: Record<AccordType, { nom: string; demiTons: number[]; couleur: string }> = {
  majeur: { nom: 'Majeur', demiTons: [0, 4, 7], couleur: 'clair et stable' },
  mineur: { nom: 'Mineur', demiTons: [0, 3, 7], couleur: 'doux, plus sombre' },
  diminue: { nom: 'Diminué', demiTons: [0, 3, 6], couleur: 'serré, inquiet' },
  augmente: { nom: 'Augmenté', demiTons: [0, 4, 8], couleur: 'flottant, étrange' },
};

const NOMS_CLASSES = ['Do', 'Do♯', 'Ré', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'La♭', 'La', 'Si♭', 'Si'];
const OCTAVE = (m: number) => Math.floor(m / 12) - 2;
export const classe = (m: number) => ((m % 12) + 12) % 12;
export const nomClasse = (c: number) => NOMS_CLASSES[classe(c)];
/** « Do3 », « Fa♯2 »… */
export const nomNote = (m: number) => `${nomClasse(m)}${OCTAVE(m)}`;

/** Groupes de notes tout prêts (Do du milieu = 60). */
export const GROUPES: { id: string; nom: string; notes: number[] }[] = [
  { id: 'do-sol', nom: 'Do et Sol', notes: [60, 67] },
  { id: 'do-re-mi', nom: 'Do · Ré · Mi', notes: [60, 62, 64] },
  { id: 'cinq', nom: '5 notes (Do à Sol)', notes: [60, 62, 64, 65, 67] },
  { id: 'gamme', nom: 'Gamme de Do', notes: [60, 62, 64, 65, 67, 69, 71, 72] },
  { id: 'noires', nom: 'Touches noires', notes: [61, 63, 66, 68, 70] },
  { id: 'chromatique', nom: 'Les 12 notes', notes: Array.from({ length: 12 }, (_, i) => 60 + i) },
  { id: 'deux-octaves', nom: 'Gamme de Do sur 2 octaves', notes: [48, 50, 52, 53, 55, 57, 59, 60, 62, 64, 65, 67, 69, 71, 72] },
];

export const REGLAGES_DEFAUT: ReglagesOreille = {
  exercice: 'note',
  notes: [60, 62, 64, 65, 67],
  octaveExacte: false,
  simultanees: 1,
  longueur: 3,
  intervalles: [3, 4, 5, 7, 12],
  sens: 'montant',
  accords: ['majeur', 'mineur'],
  duree: 1.2,
  reecoutes: -1,
  reference: 'chaque',
  reponse: 'piano',
  questions: 10,
};

export const DO_REFERENCE = 60;

export interface Question {
  exercice: ExerciceId;
  /** Ce que l'on entend : une suite de groupes (un groupe = des notes jouées ensemble). */
  sons: number[][];
  /** Notes à retrouver (« Quelle note ? », dictée), dans l'ordre. */
  attendu: number[];
  /** Questions à choix (« Plus haut ? », intervalles, accords). */
  choix?: string[];
  bonne?: number;
  /** Ce qu'il faut savoir après coup : la réponse en clair. */
  solution: string;
}

const pick = <T>(rng: Rng, xs: readonly T[]): T => xs[Math.floor(rng() * xs.length)];
const melanger = <T>(rng: Rng, xs: readonly T[]): T[] => {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const uniques = (xs: number[]) => [...new Set(xs)].sort((a, b) => a - b);

/** Réglages abîmés ou incomplets → réglages utilisables. */
export function normaliserReglages(r: Partial<ReglagesOreille> | null | undefined): ReglagesOreille {
  const d = REGLAGES_DEFAUT;
  const s = { ...d, ...(r ?? {}) } as ReglagesOreille;
  const notes = uniques((Array.isArray(s.notes) ? s.notes : d.notes).filter((m) => Number.isInteger(m) && m >= 24 && m <= 96));
  const borne = (v: unknown, min: number, max: number, def: number) => (typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : def);
  return {
    exercice: EXERCICES.some((e) => e.id === s.exercice) ? s.exercice : d.exercice,
    notes: notes.length ? notes : d.notes,
    octaveExacte: s.octaveExacte === true,
    simultanees: ([1, 2, 3] as const).includes(s.simultanees) ? s.simultanees : 1,
    longueur: Math.round(borne(s.longueur, 2, 6, d.longueur)),
    intervalles: (() => { const v = uniques((s.intervalles ?? []).filter((x) => x >= 1 && x <= 12)); return v.length >= 2 ? v : d.intervalles; })(),
    sens: (['montant', 'descendant', 'ensemble', 'melange'] as const).includes(s.sens) ? s.sens : d.sens,
    accords: (() => { const v = (s.accords ?? []).filter((x) => x in ACCORDS); return v.length >= 2 ? [...new Set(v)] : d.accords; })(),
    duree: borne(s.duree, 0.4, 3, d.duree),
    reecoutes: s.reecoutes === -1 ? -1 : Math.round(borne(s.reecoutes, 0, 5, -1)),
    reference: (['chaque', 'debut', 'jamais'] as const).includes(s.reference) ? s.reference : d.reference,
    reponse: s.reponse === 'noms' ? 'noms' : 'piano',
    questions: Math.round(borne(s.questions, 1, 50, d.questions)),
  };
}

/** Ce qui manque pour que l'exercice soit possible (vide : tout va bien). */
export function problemes(r: ReglagesOreille): string[] {
  const p: string[] = [];
  const classes = new Set(r.notes.map(classe));
  if (!r.notes.length) return ['Choisissez au moins une note : touchez les touches du petit piano, ou prenez un groupe tout prêt.'];
  if (r.exercice === 'hauteur' && r.notes.length < 2) p.push('Choisissez au moins deux notes.');
  if (r.exercice === 'note' && r.simultanees > 1 && (r.octaveExacte ? r.notes.length : classes.size) < r.simultanees)
    p.push(`Pour entendre ${r.simultanees} notes ensemble, choisissez au moins ${r.simultanees} notes différentes.`);
  if (r.exercice === 'note' && r.notes.length < 2) p.push('Choisissez au moins deux notes : avec une seule, il n’y a rien à deviner.');
  if (r.exercice === 'dictee' && r.notes.length < 2) p.push('Choisissez au moins deux notes pour la dictée.');
  return p;
}

/** Fabrique une question. `precedente` évite de reposer exactement la même. */
export function nouvelleQuestion(r: ReglagesOreille, rng: Rng, precedente?: Question): Question {
  for (let essai = 0; essai < 20; essai++) {
    const q = fabriquer(r, rng);
    if (!precedente || JSON.stringify(q.sons) !== JSON.stringify(precedente.sons)) return q;
  }
  return fabriquer(r, rng);
}

function fabriquer(r: ReglagesOreille, rng: Rng): Question {
  const pool = r.notes;
  switch (r.exercice) {
    case 'hauteur': {
      const [a, b] = melanger(rng, pool).slice(0, 2);
      const bonne = a > b ? 0 : 1;
      return {
        exercice: 'hauteur', sons: [[a], [b]], attendu: [a, b], choix: ['La première', 'La deuxième'], bonne,
        solution: `${bonne === 0 ? 'La première' : 'La deuxième'} est plus aiguë : ${nomNote(a)} puis ${nomNote(b)}.`,
      };
    }
    case 'note': {
      const choisies: number[] = [];
      for (const m of melanger(rng, pool)) {
        if (choisies.length >= r.simultanees) break;
        if (!r.octaveExacte && choisies.some((c) => classe(c) === classe(m))) continue;
        choisies.push(m);
      }
      choisies.sort((x, y) => x - y);
      return { exercice: 'note', sons: [choisies], attendu: choisies, solution: choisies.map(nomNote).join(' + ') };
    }
    case 'intervalle': {
      const ecart = pick(rng, r.intervalles);
      const bases = pool.filter((m) => m + ecart <= 96);
      const a = bases.length ? pick(rng, bases) : 60;
      const b = a + ecart;
      const sens = r.sens === 'melange' ? pick(rng, ['montant', 'descendant', 'ensemble'] as const) : r.sens;
      const sons = sens === 'montant' ? [[a], [b]] : sens === 'descendant' ? [[b], [a]] : [[a, b]];
      const choix = r.intervalles.map((i) => NOMS_INTERVALLES[i]);
      return {
        exercice: 'intervalle', sons, attendu: sens === 'descendant' ? [b, a] : [a, b], choix, bonne: r.intervalles.indexOf(ecart),
        solution: `${NOMS_INTERVALLES[ecart]} (${ecart} demi-ton${ecart > 1 ? 's' : ''}) : ${nomNote(sens === 'descendant' ? b : a)} → ${nomNote(sens === 'descendant' ? a : b)}.`,
      };
    }
    case 'accord': {
      const type = pick(rng, r.accords);
      const bases = pool.filter((m) => m + 8 <= 96);
      const f = bases.length ? pick(rng, bases) : 60;
      const notes = ACCORDS[type].demiTons.map((d) => f + d);
      return {
        exercice: 'accord', sons: [notes], attendu: notes, choix: r.accords.map((a) => ACCORDS[a].nom), bonne: r.accords.indexOf(type),
        solution: `Accord ${ACCORDS[type].nom.toLowerCase()} sur ${nomClasse(f)} : ${notes.map(nomNote).join(' – ')}.`,
      };
    }
    case 'dictee': {
      // Une petite mélodie qui avance surtout par notes voisines (dans la liste choisie), comme une vraie mélodie.
      const triees = uniques(pool);
      let i = Math.floor(rng() * triees.length);
      const melodie = [triees[i]];
      while (melodie.length < r.longueur) {
        const pas = pick(rng, [-2, -1, -1, 1, 1, 2, 0]);
        i = Math.min(triees.length - 1, Math.max(0, i + pas));
        melodie.push(triees[i]);
      }
      return { exercice: 'dictee', sons: melodie.map((m) => [m]), attendu: melodie, solution: melodie.map(nomNote).join(' – ') };
    }
  }
}

/** Deux notes « se valent » : même hauteur, ou même nom si l'octave n'est pas demandée. */
export const memeNote = (a: number, b: number, octaveExacte: boolean) => (octaveExacte ? a === b : classe(a) === classe(b));

/**
 * Corrige des notes jouées ou choisies. Pour « Quelle note ? » à plusieurs notes, l'ordre ne compte pas ;
 * pour la dictée, si. Renvoie le résultat de chaque note attendue, dans l'ordre de `attendu`.
 */
export function corrigerNotes(q: Question, donnees: number[], octaveExacte: boolean): { juste: boolean; parNote: boolean[] } {
  if (q.exercice === 'dictee') {
    const parNote = q.attendu.map((m, i) => donnees[i] !== undefined && memeNote(m, donnees[i], octaveExacte));
    return { juste: parNote.every(Boolean) && donnees.length === q.attendu.length, parNote };
  }
  const restantes = [...donnees];
  const parNote = q.attendu.map((m) => {
    const k = restantes.findIndex((d) => memeNote(m, d, octaveExacte));
    if (k < 0) return false;
    restantes.splice(k, 1);
    return true;
  });
  return { juste: parNote.every(Boolean) && restantes.length === 0, parNote };
}

/** Les touches à proposer en mode « noms » : les noms présents dans la liste, dans l'ordre de la gamme. */
export function nomsProposes(r: ReglagesOreille): number[] {
  return [...new Set(r.notes.map(classe))].sort((a, b) => a - b);
}

/** Nombre de notes à donner pour répondre (piano ou noms). */
export const notesAttendues = (q: Question) => q.attendu.length;

/** Étendue du piano à afficher pour répondre : de quoi jouer toutes les notes, au moins une octave et demie. */
export function etenduePiano(r: ReglagesOreille): [number, number] {
  const lo = Math.min(...r.notes), hi = Math.max(...r.notes) + (r.exercice === 'accord' ? 8 : r.exercice === 'intervalle' ? Math.max(...r.intervalles) : 0);
  let bas = Math.floor(lo / 12) * 12;
  let haut = Math.max(bas + 23, Math.ceil((hi + 1) / 12) * 12 - 1);
  if (haut - bas > 47) { bas = Math.floor(lo / 12) * 12; haut = bas + 47; }
  return [Math.max(21, bas), Math.min(108, haut)];
}
