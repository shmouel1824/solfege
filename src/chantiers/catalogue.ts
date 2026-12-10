import { AIR } from './air';
import { ANGES } from './anges';
import { PASSACAILLE } from './passacaille';
import type { Chantier } from './types';

export const CHANTIERS: Chantier[] = [PASSACAILLE, AIR, ANGES];
export const chantierParId = (id: string) => CHANTIERS.find((c) => c.id === id);
