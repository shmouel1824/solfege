import { AIR } from './air';
import { PASSACAILLE } from './passacaille';
import type { Chantier } from './types';

export const CHANTIERS: Chantier[] = [PASSACAILLE, AIR];
export const chantierParId = (id: string) => CHANTIERS.find((c) => c.id === id);
