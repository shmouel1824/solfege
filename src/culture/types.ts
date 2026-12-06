/** Culture musicale : fiches de compositeurs et cartes d'histoire. */
export type Statut = 'atteste' | 'discute' | 'legende';
export type Famille = 'classique' | 'jazz' | 'chanson' | 'pop' | 'monde' | 'film';
export type EpoqueId = 'antiquite' | 'moyen-age' | 'renaissance' | 'baroque' | 'classique' | 'romantique' | 'moderne' | 'contemporain';

export interface Anecdote { titre: string; texte: string; statut: Statut }
export interface Question { question: string; choix: string[]; bonne: number; explication: string }
export interface Ecoute { titre: string; recherche: string }
export interface Source { titre: string; url?: string }

export interface Compositeur {
  id: string;
  nom: string;
  dates: string;            // affichage, ex. « 1685 – 1750 »
  naissance: number;        // pour trier et placer sur la frise
  pays: string;
  famille: Famille;
  epoque: EpoqueId;
  accroche: string;         // une phrase
  vie: string[];            // paragraphes
  combat: string;
  anecdotes: Anecdote[];
  ecouter: Ecoute[];
  morceaux?: { id: string; note: string }[]; // morceaux de la réserve
  quiz: Question[];
  sources: Source[];
}

export interface CarteHistoire {
  id: string;
  titre: string;
  periode: string;
  epoque: EpoqueId;
  paragraphes: string[];
  aRetenir: string[];
  ecouter: Ecoute[];
  compositeurs: string[];   // ids
  morceaux?: { id: string; note: string }[];
  quiz: Question[];
  sources: Source[];
}
