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
  fichier: {
    explication: string;
    /** Vérifie que le morceau importé a la structure attendue ; renvoie les problèmes. */
    verifier: (m: Morceau) => string[];
  };
  ecouter: { titre: string; recherche: string }[];
  niveaux: NiveauChantier[];
}
