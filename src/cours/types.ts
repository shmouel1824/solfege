import type { StaffLayout } from '../theory/clef';
import type { Chiffrage } from '../theory/duration';

/** Portée d'un écran ou d'une question. Les notes s'écrivent en français : « Do3 », « Fa♯3 ». */
export interface PorteeSpec {
  layout: StaffLayout;
  /** `ensemble` : la note se superpose à la précédente (accord). */
  notes: { note: string; duree?: string; etiquette?: string; enAvant?: boolean; ensemble?: boolean }[];
  chiffrage?: Chiffrage;
  /** Armure : nombre de dièses (positif) ou de bémols (négatif). */
  armure?: number;
  /** Index de note après lequel tracer une barre de mesure. */
  barres?: number[];
  /** Paires d'index de notes liées. */
  liaisons?: [number, number][];
  animation?: 'successive';
}
export interface PianoSpec { de: string; a: string; illuminer?: string[]; etiquettes?: boolean }
/** notes : un temps chacune ; rythme : durées jouées sur La3. */
/** `notes` : « Do3+Mi3+Sol3 » joue un accord ; `durees` : une durée par note (noire par défaut) ;
 *  `velocites` : force de chaque note, de 0 à 1 ; `tempo` : noires par minute (72 par défaut). */
export interface EcouteSpec { libelle?: string; notes?: string[]; rythme?: string[]; durees?: string[]; velocites?: number[]; tempo?: number }
export type DefiMode = 'une' | 'suite' | 'ensemble';
export interface DefiSpec { consigne: string; mode: DefiMode; attendu: string[]; octaveExacte?: boolean; explication?: string; piano?: PianoSpec }
export interface QcmSpec { question: string; choix: string[]; correct: number; explication: string }
export interface Ecran {
  id: string;
  titre?: string;
  texte?: string;
  portee?: PorteeSpec;
  piano?: PianoSpec;
  ecoute?: EcouteSpec;
  defi?: DefiSpec;
  qcm?: QcmSpec;
}
export type GeneratorId =
  | 'jouer-note' | 'nommer-note' | 'jouer-octave' | 'ligne-cle' | 'jouer-alteration'
  | 'demi-ton' | 'ton' | 'enharmonie'
  | 'figure-nom' | 'figure-duree' | 'comparer-durees' | 'mesure-temps' | 'point-liaison'
  | 'intervalle-nom' | 'jouer-intervalle' | 'jouer-gamme' | 'armure' | 'relative'
  | 'jouer-accord' | 'accord-nature' | 'degre-accord' | 'nuance-tempo' | 'mesure-composee';
export interface SerieSpec { generateurs: { id: GeneratorId; params?: Record<string, unknown>; poids?: number }[]; nombre?: number }
export interface Anecdote { titre: string; texte: string; source: string }
export interface Lesson {
  id: string;
  niveau: 1 | 2 | 3 | 4;
  titre: string;
  resume: string;
  ecrans: Ecran[];
  serie: SerieSpec;
  savoirPlus: Anecdote[];
}
export type Reponse =
  | { type: 'piano'; mode: DefiMode; attendu: number[]; octaveExacte: boolean; de: number; a: number }
  | { type: 'choix'; choix: string[]; correct: number };
export interface Question { generateur: GeneratorId; enonce: string; portee?: PorteeSpec; reponse: Reponse; explication: string }
