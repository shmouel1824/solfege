import type { Lesson } from '../types';
import { NIVEAU_1 } from './niveau1';
import { NIVEAU_2 } from './niveau2';

export const LEVELS: { niveau: 1 | 2; titre: string; sousTitre: string }[] = [
  { niveau: 1, titre: 'Les bases', sousTitre: 'Portée, clés, notes, octaves et figures : une révision solide.' },
  { niveau: 2, titre: 'Altérations et rythme', sousTitre: 'Dièses et bémols, tons et demi-tons, mesures, point et liaison.' },
];

export const LESSONS: Lesson[] = [...NIVEAU_1, ...NIVEAU_2];

export function lessonById(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}
