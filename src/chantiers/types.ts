import type { Mains, ModeJeu } from '../morceaux/jeu';
import type { Regles } from '../morceaux/simplifier';
import type { Morceau } from '../morceaux/types';

/** Ce qu'il faut réussir pour passer au niveau suivant. */
export interface Critere { mode: ModeJeu; tempoPct: number; precision: number; mains: Mains }

export interface NiveauChantier {
  numero: number;
  titre: string;
  objectif: string;
  nouveau: string[];
  echauffement: string[];
  etapes: string[];
  conseils: string[];
  pieges: string[];
  /** Mesures à jouer (numéros de la partition complète, bornes comprises) ; null = niveau sans jeu. */
  passage: { de: number; a: number } | null;
  /** Simplifications imposées à ce niveau (le reste de la partition est l'original). */
  simplifier?: Partial<Regles>;
  /** Partition allégée : la mélodie seule à droite (voix du dessus), la basse seule à gauche (note la plus grave). */
  alleger?: { droite?: 'melodie'; gauche?: 'basse' };
  /** Un « Le saviez-vous ? » pour enrichir le niveau. */
  saviezVous?: string;
  /** Réglages proposés à l'ouverture du niveau. */
  depart: { mains: Mains; mode: ModeJeu; tempoPct: number };
  critere: Critere | null;
}

export interface Chantier {
  id: string;
  titre: string;
  sousTitre: string;
  presentation: string[];
  grille: { accords: string[]; explication: string };
  plan: { mesures: string; contenu: string }[];
  /** Étendue du clavier : les notes en dehors sont ramenées d'une octave (ou plus). */
  clavier?: { de: number; a: number };
  /**
   * La partition est fournie par le chantier lui-même (œuvre du domaine public, écrite dans l'application) :
   * rien à importer. Sinon, c'est `fichier` qui dit comment lire le fichier MIDI de l'utilisateur.
   */
  partition?: { morceau: Morceau; melodie?: Morceau };
  fichier?: {
    explication: string;
    /** Comment lire le fichier MIDI. */
    import: { grille: 'c' | 'dc'; combler?: number; couper?: boolean };
    /** Vérifie que le morceau importé a la structure attendue ; renvoie les problèmes. */
    verifier: (m: Morceau) => string[];
  };
  ecouter: { titre: string; recherche: string }[];
  niveaux: NiveauChantier[];
}
