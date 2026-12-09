import type { Chiffrage } from '../theory/duration';

export type Version = 'sol' | 'sol-fa';

export interface Morceau {
  id: string;
  titre: string;
  /** « Traditionnel » pour une chanson populaire. */
  compositeur: string;
  /** Époque ou date, ex. « XVIIIe siècle », « 1810 ». */
  epoque: string;
  niveau: 1 | 2 | 3 | 4 | 5;
  chiffrage: Chiffrage;
  /** Tempo conseillé, en noires par minute. */
  tempo: number;
  /** Anacrouse : durée de la mesure incomplète du début, en noires. */
  levee?: number;
  presentation: string;
  /** D'où vient la mélodie, et comment elle a été vérifiée. */
  source: string;
  /** Adaptations faites (transposition, extrait, fin simplifiée…). */
  adaptation?: string;
  /** Main droite (clé de sol). */
  mainDroite: string;
  /** Main gauche (clé de fa) pour la version « sol + fa ». */
  mainGauche: string;
  /** Qui a écrit la main gauche, si ce n'est pas le compositeur. */
  accompagnement?: string;
  /** Une vidéo choisie et vérifiée (identifiant YouTube) ; sinon, lien de recherche. */
  youtube?: { id: string; titre: string };
  /** Mots pour la recherche YouTube. */
  rechercheYoutube: string;
  /** La mélodie est à la main gauche : la partition s'ouvre directement sur les deux portées. */
  melodieMainGauche?: boolean;
  /** Numéro affiché de la première mesure entière (extraits d'un morceau plus long ; 1 par défaut). */
  numeroPremiereMesure?: number;
}
