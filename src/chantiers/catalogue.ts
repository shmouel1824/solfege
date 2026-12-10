import { AIR } from './air';
import { ANGES } from './anges';
import { ANGES_FA } from './anges-fa';
import { PASSACAILLE } from './passacaille';
import type { Chantier } from './types';

export const CHANTIERS: Chantier[] = [PASSACAILLE, AIR, ANGES, ANGES_FA];
export const chantierParId = (id: string) => CHANTIERS.find((c) => c.id === id);
