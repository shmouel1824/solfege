import type { Lesson, Question, SerieSpec } from '../types';
import type { GeneratorId } from '../types';
import { NOTE_GENERATORS } from './notes';
import { INTERVAL_GENERATORS } from './intervalles';
import { RHYTHM_GENERATORS } from './rythme';
import { GAMME_GENERATORS } from './gammes';
import type { Generator, Rng } from './util';

export const GENERATORS: Record<GeneratorId, Generator> = { ...NOTE_GENERATORS, ...INTERVAL_GENERATORS, ...RHYTHM_GENERATORS, ...GAMME_GENERATORS };

/** Série de questions (10 par défaut), tirage pondéré, sans deux énoncés identiques de suite. */
export function makeSerie(spec: SerieSpec, rng: Rng): Question[] {
  const n = spec.nombre ?? 10;
  const total = spec.generateurs.reduce((t, g) => t + (g.poids ?? 1), 0);
  const out: Question[] = [];
  while (out.length < n) {
    let q: Question | undefined;
    for (let attempt = 0; attempt < 12; attempt++) {
      let r = rng() * total;
      const g = spec.generateurs.find((x) => (r -= x.poids ?? 1) < 0) ?? spec.generateurs[0];
      q = GENERATORS[g.id](rng, g.params);
      if (out.length === 0 || q.enonce !== out[out.length - 1].enonce) break;
    }
    out.push(q!);
  }
  return out;
}

/** Test d'entrée : 12 questions réparties entre les leçons (au moins 2 chacune), mélangées. */
export function makePlacementTest(lessons: Lesson[], rng: Rng): { question: Question; lessonId: string }[] {
  const per = lessons.map(() => Math.floor(12 / lessons.length));
  for (let left = 12 - per.reduce((a, b) => a + b, 0); left > 0; left--) per[Math.floor(rng() * per.length)]++;
  const all = lessons.flatMap((l, i) => makeSerie({ ...l.serie, nombre: per[i] }, rng).map((question) => ({ question, lessonId: l.id })));
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return all;
}
