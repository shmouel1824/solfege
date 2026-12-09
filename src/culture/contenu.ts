import { COMPOSITEURS_1 } from './compositeurs-1';
import { COMPOSITEURS_2 } from './compositeurs-2';
import { HISTOIRE as HISTOIRE_1, EPOQUES } from './histoire';
import { HISTOIRE_2 } from './histoire-2';
import type { Compositeur, Famille } from './types';

export const COMPOSITEURS: Compositeur[] = [...COMPOSITEURS_1, ...COMPOSITEURS_2];
export const HISTOIRE = [...HISTOIRE_1, ...HISTOIRE_2];
export { EPOQUES };
export const FAMILLES: Record<Famille, string> = {
  classique: 'Classique', jazz: 'Jazz & blues', chanson: 'Chanson', pop: 'Rock & pop', monde: 'Musiques du monde', film: 'Musique de film',
};
export const compositeurParId = (id: string) => COMPOSITEURS.find((c) => c.id === id);
export const carteParId = (id: string) => HISTOIRE.find((c) => c.id === id);
