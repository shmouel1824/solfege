import { beats, dureeName, FIGURES, measureBeats, REST_NAMES, FIGURE_NAMES, type Chiffrage, type Duree, type Figure } from '../../theory/duration';
import type { PorteeSpec } from '../types';
import { pick, shuffleChoices, type Generator, type Rng } from './util';

/** Nombre de noires, écrit en français. */
export function noiresText(b: number): string {
  const small: Record<number, string> = { 0.25: 'un quart', 0.5: 'une demie', 0.75: 'trois quarts' };
  if (b < 1) return small[b];
  const int = Math.floor(b);
  const frac = b - int;
  return frac === 0.5 ? `${int} et demie` : frac === 0 ? `${int}` : `${int} et ${small[frac]}`;
}

/** Durée en noires dans une phrase : « une demi-noire », « une noire et demie », « 3 noires ». */
export function noiresPhrase(b: number): string {
  const small: Record<number, string> = { 0.25: 'un quart de noire', 0.5: 'une demi-noire', 0.75: 'trois quarts de noire' };
  if (b < 1) return small[b];
  const int = Math.floor(b);
  const half = b - int === 0.5 ? ' et demie' : '';
  return int === 1 ? `une noire${half}` : `${int} noires${half}`;
}
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const defArticle = (d: Duree) => (d.silence && d.figure !== 'ronde' && d.figure !== 'blanche' ? 'le' : 'la');

/** Écriture de la durée pour une portée (« blanche. », « soupir »). */
const dureeStr = (d: Duree) => (d.silence ? REST_NAMES[d.figure] : FIGURE_NAMES[d.figure]) + (d.pointee ? '.' : '');
const article = (d: Duree) => (d.silence && d.figure !== 'ronde' && d.figure !== 'blanche' ? 'un' : 'une');
const NOTE_POS = 'Si3';
const single = (d: Duree, etiquette?: string): PorteeSpec['notes'][number] => ({ note: NOTE_POS, duree: dureeStr(d), etiquette });

function randomDuree(rng: Rng, opts: { silences?: boolean; pointees?: boolean }): Duree {
  const figure = pick(rng, FIGURES);
  const d: Duree = { figure };
  if (opts.silences && rng() < 0.5) d.silence = true;
  if (opts.pointees && figure !== 'double-croche' && rng() < 0.35) d.pointee = true;
  return d;
}

const figureNom: Generator = (rng, params) => {
  const opts = (params ?? {}) as { silences?: boolean; pointees?: boolean };
  const d = randomDuree(rng, opts);
  const correct = dureeName(d);
  const others: string[] = [];
  while (others.length < 3) {
    const o = dureeName({ ...randomDuree(rng, opts), silence: d.silence });
    if (o !== correct && !others.includes(o)) others.push(o);
  }
  return {
    generateur: 'figure-nom',
    enonce: d.silence ? 'Comment s’appelle ce silence ?' : 'Comment s’appelle cette figure ?',
    portee: { layout: 'sol', notes: [single(d)] },
    reponse: { type: 'choix', ...shuffleChoices(rng, correct, others) },
    explication: `C’est ${article(d)} ${correct} : ${article(d) === 'un' ? 'il' : 'elle'} dure ${noiresPhrase(beats(d))}.`,
  };
};

const BEAT_POOL = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6];
function beatDistractors(rng: Rng, correct: number): string[] {
  const near = BEAT_POOL.filter((b) => b !== correct).sort((a, b) => Math.abs(a - correct) - Math.abs(b - correct) || (rng() - 0.5));
  return near.slice(0, 3).map(noiresText);
}

const figureDuree: Generator = (rng, params) => {
  const opts = (params ?? {}) as { pointees?: boolean };
  let d: Duree;
  do d = randomDuree(rng, { pointees: opts.pointees }); while (d.figure === 'noire' && !d.pointee);
  const b = beats(d);
  return {
    generateur: 'figure-duree',
    enonce: `Combien de noires dans ${article(d)} ${dureeName(d)} ?`,
    portee: { layout: 'sol', notes: [single(d)] },
    reponse: { type: 'choix', ...shuffleChoices(rng, noiresText(b), beatDistractors(rng, b)) },
    explication: `${cap(article(d))} ${dureeName(d)} dure ${noiresPhrase(b)}.`,
  };
};

const comparerDurees: Generator = (rng, params) => {
  const pointees = Boolean((params as { pointees?: boolean } | undefined)?.pointees);
  const pool: Duree[] = [
    ...FIGURES.map((figure) => ({ figure })),
    ...FIGURES.map((figure) => ({ figure, silence: true })),
    ...(pointees ? [{ figure: 'blanche', pointee: true }, { figure: 'noire', pointee: true }] as Duree[] : []),
  ];
  const a = pick(rng, pool);
  let b = pick(rng, pool);
  if (rng() < 0.25) b = pool.find((x) => beats(x) === beats(a) && dureeName(x) !== dureeName(a)) ?? b;
  while (dureeName(b) === dureeName(a)) b = pick(rng, pool);
  const correct = beats(a) > beats(b) ? 'la 1re' : beats(b) > beats(a) ? 'la 2de' : 'elles durent autant';
  return {
    generateur: 'comparer-durees',
    enonce: 'Laquelle dure le plus longtemps ?',
    portee: { layout: 'sol', notes: [single(a, '1'), single(b, '2')] },
    reponse: { type: 'choix', ...shuffleChoices(rng, correct, ['la 1re', 'la 2de', 'elles durent autant']) },
    explication: `${cap(defArticle(a))} ${dureeName(a)} dure ${noiresPhrase(beats(a))} ; ${defArticle(b)} ${dureeName(b)}, ${noiresPhrase(beats(b))}.`,
  };
};

const FILL: Duree[] = [{ figure: 'blanche' }, { figure: 'noire' }, { figure: 'croche' }];
const MISSING: Duree[] = [{ figure: 'ronde' }, { figure: 'blanche', pointee: true }, { figure: 'blanche' }, { figure: 'noire' }, { figure: 'croche' }, { figure: 'noire', pointee: true }];

const mesureTemps: Generator = (rng, params) => {
  const pointees = Boolean((params as { pointees?: boolean } | undefined)?.pointees);
  const missingPool = MISSING.filter((m) => pointees || !m.pointee);
  const chiffrage = pick(rng, ['2/4', '3/4', '4/4'] as Chiffrage[]);
  const total = measureBeats(chiffrage);
  if (rng() < 0.25) {
    return {
      generateur: 'mesure-temps',
      enonce: `Combien de temps compte une mesure à ${chiffrage} ?`,
      portee: { layout: 'sol', notes: [], chiffrage },
      reponse: { type: 'choix', ...shuffleChoices(rng, String(total), ['2', '3', '4', '6'].filter((x) => x !== String(total)).slice(0, 3)) },
      explication: `Le chiffre du haut donne le nombre de temps : ${total} temps, d’une noire chacun.`,
    };
  }
  const missing = pick(rng, missingPool.filter((m) => beats(m) < total));
  let remaining = total - beats(missing);
  const shown: Duree[] = [];
  while (remaining > 0) {
    const options = FILL.filter((f) => beats(f) <= remaining);
    const f = pick(rng, options);
    shown.push(f);
    remaining -= beats(f);
  }
  const others = missingPool.concat([{ figure: 'double-croche' }])
    .filter((m) => beats(m) !== beats(missing))
    .sort(() => rng() - 0.5).slice(0, 3).map(dureeName);
  return {
    generateur: 'mesure-temps',
    enonce: 'Quelle figure complète cette mesure ?',
    portee: { layout: 'sol', notes: shown.map((d) => single(d)), chiffrage, barres: [shown.length - 1] },
    reponse: { type: 'choix', ...shuffleChoices(rng, dureeName(missing), others) },
    explication: `La mesure à ${chiffrage} compte ${total} temps : il manque ${noiresPhrase(beats(missing))}, soit ${article(missing)} ${dureeName(missing)}.`,
  };
};

const pointLiaison: Generator = (rng) => {
  if (rng() < 0.4) {
    const d = pick(rng, [{ figure: 'ronde', pointee: true }, { figure: 'blanche', pointee: true }, { figure: 'noire', pointee: true }, { figure: 'croche', pointee: true }] as Duree[]);
    const b = beats(d);
    return {
      generateur: 'point-liaison',
      enonce: `Combien de noires dans ${article(d)} ${dureeName(d)} ?`,
      portee: { layout: 'sol', notes: [single(d)] },
      reponse: { type: 'choix', ...shuffleChoices(rng, noiresText(b), beatDistractors(rng, b)) },
      explication: `Le point ajoute la moitié de la valeur : ${noiresText(b / 1.5)} + ${noiresText(b / 3)} = ${noiresText(b)}.`,
    };
  }
  const pool: Figure[] = ['ronde', 'blanche', 'noire', 'croche'];
  const a: Duree = { figure: pick(rng, pool) };
  const c: Duree = { figure: pick(rng, pool) };
  const sum = beats(a) + beats(c);
  return {
    generateur: 'point-liaison',
    enonce: `${cap(article(a))} ${dureeName(a)} liée à ${article(c)} ${dureeName(c)} : combien de noires en tout ?`,
    portee: { layout: 'sol', notes: [single(a), single(c)], liaisons: [[0, 1]] },
    reponse: { type: 'choix', ...shuffleChoices(rng, noiresText(sum), beatDistractors(rng, sum)) },
    explication: `La liaison additionne les durées : ${noiresText(beats(a))} + ${noiresText(beats(c))} = ${noiresText(sum)}.`,
  };
};

export const RHYTHM_GENERATORS = {
  'figure-nom': figureNom,
  'figure-duree': figureDuree,
  'comparer-durees': comparerDurees,
  'mesure-temps': mesureTemps,
  'point-liaison': pointLiaison,
} satisfies Record<string, Generator>;
