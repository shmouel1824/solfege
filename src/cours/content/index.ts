import type { Lesson } from '../types';
import { NIVEAU_1 } from './niveau1';
import { NIVEAU_2 } from './niveau2';
import { NIVEAU_3 } from './niveau3';
import { NIVEAU_4 } from './niveau4';

export const LEVELS: { niveau: 1 | 2 | 3 | 4; titre: string; sousTitre: string }[] = [
  { niveau: 1, titre: 'Les bases', sousTitre: 'Portée, clés, notes, octaves et figures : une révision solide.' },
  { niveau: 2, titre: 'Altérations et rythme', sousTitre: 'Dièses et bémols, tons et demi-tons, mesures, point et liaison.' },
  { niveau: 3, titre: 'Intervalles et gammes', sousTitre: 'Mesurer les écarts, construire les gammes majeures et mineures, lire une armure.' },
  { niveau: 4, titre: 'Accords et expression', sousTitre: 'Accords parfaits, degrés I-IV-V, nuances, tempo et mesures composées.' },
];

export const LESSONS: Lesson[] = [...NIVEAU_1, ...NIVEAU_2, ...NIVEAU_3, ...NIVEAU_4];

export function lessonById(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}
