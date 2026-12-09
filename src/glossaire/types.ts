import type { Chiffrage } from '../theory/duration';

export type Theme =
  | 'notation' | 'rythme' | 'tempo' | 'nuances' | 'articulation' | 'caractere'
  | 'theorie' | 'harmonie' | 'ornements' | 'formes' | 'instruments' | 'styles' | 'jazz' | 'piano';
export type Niveau = 'courant' | 'intermediaire' | 'rare';

/** Un petit exemple écrit, affiché sur une portée et jouable (notation compacte de l'application). */
export interface ExempleNote {
  droite: string;
  gauche?: string;
  chiffrage?: Chiffrage;
  levee?: number;
  /** Noires par minute (80 par défaut). */
  tempo?: number;
  /** Manière de jouer l'exemple. */
  jeu?: 'staccato' | 'legato';
  dynamique?: 'crescendo' | 'decrescendo' | 'piano' | 'forte';
}

export interface Terme {
  id: string;
  terme: string;
  /** Autres graphies, abréviations, symboles (cherchables). */
  aussi?: string[];
  theme: Theme;
  niveau: Niveau;
  /** Origine du mot : « italien, “lent” ». */
  origine?: string;
  definition: string;
  exemple: string;
  notation?: ExempleNote;
  ecouter?: { titre: string; recherche: string };
  voir?: string[];
}
