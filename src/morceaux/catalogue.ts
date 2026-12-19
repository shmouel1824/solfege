/**
 * Catalogue de « Que jouer ? » : des titres et des informations, aucune note.
 * Pour les morceaux hors réserve, la difficulté et l'étendue sont des ESTIMATIONS (arrangements faciles courants).
 */
export type Genre = 'classique' | 'traditionnel' | 'enfantin' | 'israelien' | 'chanson' | 'film' | 'jazz';

export const GENRES: Record<Genre, string> = {
  classique: 'Classique',
  traditionnel: 'Traditionnel',
  enfantin: 'Chanson enfantine',
  israelien: 'Chant israélien',
  chanson: 'Chanson',
  film: 'Musique de film',
  jazz: 'Jazz et ragtime',
};

export interface EntreeCatalogue {
  id: string;
  titre: string;
  compositeur: string;
  genre: Genre;
  /** 1 à 5, comme la réserve. */
  niveau: 1 | 2 | 3 | 4 | 5;
  /** Étendue de la main droite, en octaves (estimation). */
  etendue: number;
  /** Une main suffit pour la mélodie, ou il faut deux mains pour que le morceau tienne. */
  mains: 'une' | 'deux';
  /** Œuvre libre de droits (domaine public). */
  libre: boolean;
  /** Identifiant dans la réserve officielle, si le morceau y est. */
  reserve?: string;
  /** Mots pour chercher le MIDI (nom usuel du compositeur + titre, souvent en anglais sur les sites). */
  recherche: string;
}

const L = (e: Omit<EntreeCatalogue, 'libre'>): EntreeCatalogue => ({ ...e, libre: true });
const P = (e: Omit<EntreeCatalogue, 'libre'>): EntreeCatalogue => ({ ...e, libre: false });

export const CATALOGUE: EntreeCatalogue[] = [
  // --- Dans la réserve (vérifiés) ---
  L({ id: 'au-clair-de-la-lune', titre: 'Au clair de la lune', compositeur: 'Traditionnel', genre: 'enfantin', niveau: 1, etendue: 0.75, mains: 'une', reserve: 'au-clair-de-la-lune', recherche: 'Au clair de la lune' }),
  L({ id: 'ah-vous-dirai-je-maman', titre: 'Ah ! vous dirai-je, maman', compositeur: 'Traditionnel', genre: 'enfantin', niveau: 1, etendue: 0.75, mains: 'une', reserve: 'ah-vous-dirai-je-maman', recherche: 'Ah vous dirai-je maman' }),
  L({ id: 'frere-jacques', titre: 'Frère Jacques', compositeur: 'Traditionnel', genre: 'enfantin', niveau: 2, etendue: 0.75, mains: 'une', reserve: 'frere-jacques', recherche: 'Frere Jacques' }),
  L({ id: 'ode-a-la-joie', titre: 'Ode à la joie', compositeur: 'Beethoven', genre: 'classique', niveau: 2, etendue: 0.75, mains: 'une', reserve: 'ode-a-la-joie', recherche: 'Beethoven Ode to Joy' }),
  L({ id: 'menuet-en-sol', titre: 'Menuet en sol', compositeur: 'Petzold (attr. Bach)', genre: 'classique', niveau: 3, etendue: 1.25, mains: 'deux', reserve: 'menuet-en-sol', recherche: 'Bach Minuet in G BWV Anh 114' }),
  L({ id: 'lettre-a-elise', titre: 'Lettre à Élise', compositeur: 'Beethoven', genre: 'classique', niveau: 4, etendue: 1.25, mains: 'deux', reserve: 'lettre-a-elise', recherche: 'Beethoven Fur Elise' }),
  L({ id: 'schumann-choral', titre: 'Un choral (Album pour la jeunesse, n° 4)', compositeur: 'Robert Schumann', genre: 'classique', niveau: 2, etendue: 0.75, mains: 'deux', reserve: 'un-choral-schumann', recherche: 'Schumann Album for the Young Op 68 No 4 Chorale' }),
  L({ id: 'schumann-pays-lointains', titre: 'Gens et pays lointains (Scènes d’enfants, n° 1)', compositeur: 'Robert Schumann', genre: 'classique', niveau: 2, etendue: 1, mains: 'deux', reserve: 'gens-et-pays-lointains', recherche: 'Schumann Kinderszenen Von fremden Landern und Menschen' }),
  L({ id: 'haendel-menuet-re', titre: 'Menuet en ré (Pièces d’Aylesford)', compositeur: 'Georg Friedrich Haendel', genre: 'classique', niveau: 3, etendue: 1, mains: 'deux', reserve: 'menuet-haendel', recherche: 'Handel Aylesford Pieces Minuet' }),
  L({ id: 'schumann-chasseur', titre: 'Chanson du chasseur (Album pour la jeunesse, n° 7)', compositeur: 'Robert Schumann', genre: 'classique', niveau: 3, etendue: 1.5, mains: 'deux', reserve: 'chanson-du-chasseur', recherche: 'Schumann Hunting Song Op 68 No 7' }),
  L({ id: 'mozart-menuet-k2', titre: 'Menuet en fa, K. 2', compositeur: 'Wolfgang Amadeus Mozart', genre: 'classique', niveau: 3, etendue: 1.25, mains: 'deux', reserve: 'menuet-en-fa-mozart', recherche: 'Mozart Minuet in F K 2' }),
  L({ id: 'clementi-sonatine-1', titre: 'Sonatine op. 36 n° 1', compositeur: 'Muzio Clementi', genre: 'classique', niveau: 3, etendue: 1.5, mains: 'deux', reserve: 'sonatine-clementi', recherche: 'Clementi Sonatina Op 36 No 1' }),
  L({ id: 'schumann-gai-laboureur', titre: 'Le gai laboureur', compositeur: 'Robert Schumann', genre: 'classique', niveau: 3, etendue: 1.5, mains: 'deux', reserve: 'gai-laboureur', recherche: 'Schumann Happy Farmer Op 68' }),
  L({ id: 'bach-prelude-do', titre: 'Prélude en do (Clavier bien tempéré, n° 1)', compositeur: 'Johann Sebastian Bach', genre: 'classique', niveau: 4, etendue: 2, mains: 'deux', reserve: 'prelude-en-do-bach', recherche: 'Bach Prelude in C BWV 846' }),
  L({ id: 'burgmuller-arabesque', titre: 'Arabesque (op. 100 n° 2)', compositeur: 'Friedrich Burgmüller', genre: 'classique', niveau: 4, etendue: 1.5, mains: 'deux', reserve: 'arabesque-burgmuller', recherche: 'Burgmuller Arabesque Op 100' }),
  L({ id: 'satie-gymnopedie', titre: 'Gymnopédie n° 1', compositeur: 'Erik Satie', genre: 'classique', niveau: 3, etendue: 2, mains: 'deux', reserve: 'gymnopedie-1', recherche: 'Satie Gymnopedie No 1' }),

  // --- Enfantin et traditionnel (libres) ---
  L({ id: 'j-ai-du-bon-tabac', titre: 'J’ai du bon tabac', compositeur: 'Traditionnel', genre: 'enfantin', niveau: 1, etendue: 0.75, mains: 'une', reserve: 'j-ai-du-bon-tabac', recherche: 'J ai du bon tabac' }),
  L({ id: 'il-etait-une-bergere', titre: 'Il était une bergère', compositeur: 'Traditionnel', genre: 'enfantin', niveau: 1, etendue: 0.75, mains: 'une', recherche: 'Il etait une bergere' }),
  L({ id: 'sur-le-pont-d-avignon', titre: 'Sur le pont d’Avignon', compositeur: 'Traditionnel', genre: 'enfantin', niveau: 1, etendue: 0.75, mains: 'une', reserve: 'sur-le-pont-d-avignon', recherche: 'Sur le pont d Avignon' }),
  L({ id: 'alouette', titre: 'Alouette', compositeur: 'Traditionnel', genre: 'enfantin', niveau: 2, etendue: 0.75, mains: 'une', recherche: 'Alouette' }),
  L({ id: 'a-la-claire-fontaine', titre: 'À la claire fontaine', compositeur: 'Traditionnel', genre: 'traditionnel', niveau: 2, etendue: 1, mains: 'une', recherche: 'A la claire fontaine' }),
  L({ id: 'douce-nuit', titre: 'Douce nuit', compositeur: 'Franz Gruber', genre: 'traditionnel', niveau: 2, etendue: 1, mains: 'une', recherche: 'Gruber Silent Night Stille Nacht' }),
  L({ id: 'amazing-grace', titre: 'Amazing Grace', compositeur: 'Traditionnel', genre: 'traditionnel', niveau: 2, etendue: 1, mains: 'une', recherche: 'Amazing Grace' }),
  L({ id: 'scarborough-fair', titre: 'Scarborough Fair', compositeur: 'Traditionnel anglais', genre: 'traditionnel', niveau: 2, etendue: 1, mains: 'une', recherche: 'Scarborough Fair' }),
  L({ id: 'greensleeves', titre: 'Greensleeves', compositeur: 'Traditionnel anglais', genre: 'traditionnel', niveau: 3, etendue: 1.25, mains: 'une', reserve: 'greensleeves', recherche: 'Greensleeves' }),
  L({ id: 'plaisir-d-amour', titre: 'Plaisir d’amour', compositeur: 'Jean-Paul-Égide Martini', genre: 'traditionnel', niveau: 3, etendue: 1.25, mains: 'deux', recherche: 'Martini Plaisir d amour' }),

  // --- Chants israéliens libres ---
  L({ id: 'hevenu-shalom-aleichem', titre: 'Hevenu shalom aleichem', compositeur: 'Traditionnel', genre: 'israelien', niveau: 2, etendue: 1, mains: 'une', recherche: 'Hevenu Shalom Aleichem' }),
  L({ id: 'hatikvah', titre: 'Hatikvah', compositeur: 'Samuel Cohen, d’après un air traditionnel', genre: 'israelien', niveau: 2, etendue: 1, mains: 'une', recherche: 'Hatikvah' }),
  L({ id: 'hava-nagila', titre: 'Hava Nagila', compositeur: 'Traditionnel (Abraham Zvi Idelsohn)', genre: 'israelien', niveau: 3, etendue: 1, mains: 'deux', recherche: 'Hava Nagila' }),

  // --- Classique facile à moyen ---
  L({ id: 'schumann-melodie', titre: 'Mélodie (Album pour la jeunesse, n° 1)', compositeur: 'Robert Schumann', genre: 'classique', niveau: 4, etendue: 1, mains: 'deux', reserve: 'melodie-schumann', recherche: 'Schumann Album for the Young Melody Op 68 No 1' }),
  L({ id: 'brahms-berceuse', titre: 'Berceuse', compositeur: 'Johannes Brahms', genre: 'classique', niveau: 2, etendue: 1, mains: 'une', reserve: 'berceuse-brahms', recherche: 'Brahms Lullaby Wiegenlied' }),
  L({ id: 'dvorak-largo', titre: 'Symphonie du Nouveau Monde (thème du Largo)', compositeur: 'Antonín Dvořák', genre: 'classique', niveau: 2, etendue: 1, mains: 'une', recherche: 'Dvorak New World Symphony Largo' }),
  L({ id: 'petzold-menuet-sol-mineur', titre: 'Menuet en sol mineur', compositeur: 'Petzold (attr. Bach)', genre: 'classique', niveau: 3, etendue: 1.25, mains: 'deux', reserve: 'menuet-en-sol-mineur', recherche: 'Bach Minuet in G minor BWV Anh 115' }),
  L({ id: 'bach-musette', titre: 'Musette en ré', compositeur: 'Bach (attr.)', genre: 'classique', niveau: 3, etendue: 1.5, mains: 'deux', recherche: 'Bach Musette in D BWV Anh 126' }),
  L({ id: 'beethoven-sonatine-sol', titre: 'Sonatine en sol', compositeur: 'Beethoven (attr.)', genre: 'classique', niveau: 3, etendue: 1.5, mains: 'deux', recherche: 'Beethoven Sonatina in G Anh 5' }),
  L({ id: 'burgmuller-candeur', titre: 'La candeur (op. 100 n° 1)', compositeur: 'Friedrich Burgmüller', genre: 'classique', niveau: 3, etendue: 1.25, mains: 'deux', reserve: 'la-candeur', recherche: 'Burgmuller Candeur Op 100' }),
  L({ id: 'tchaikovski-chanson-ancienne', titre: 'Chanson ancienne française', compositeur: 'Piotr Ilitch Tchaïkovski', genre: 'classique', niveau: 3, etendue: 1.25, mains: 'deux', recherche: 'Tchaikovsky Old French Song Op 39' }),
  L({ id: 'haendel-sarabande', titre: 'Sarabande en ré mineur', compositeur: 'Georg Friedrich Haendel', genre: 'classique', niveau: 3, etendue: 1.5, mains: 'deux', recherche: 'Handel Sarabande HWV 437' }),
  L({ id: 'pachelbel-canon', titre: 'Canon (thème)', compositeur: 'Johann Pachelbel', genre: 'classique', niveau: 3, etendue: 1.5, mains: 'deux', recherche: 'Pachelbel Canon in D' }),
  L({ id: 'grieg-roi-montagne', titre: 'Dans l’antre du roi de la montagne', compositeur: 'Edvard Grieg', genre: 'classique', niveau: 3, etendue: 1.5, mains: 'deux', recherche: 'Grieg In the Hall of the Mountain King' }),
  L({ id: 'grieg-matin', titre: 'Au matin (Peer Gynt)', compositeur: 'Edvard Grieg', genre: 'classique', niveau: 3, etendue: 1.5, mains: 'deux', recherche: 'Grieg Morning Mood Peer Gynt' }),
  L({ id: 'offenbach-cancan', titre: 'Galop infernal (« French cancan »)', compositeur: 'Jacques Offenbach', genre: 'classique', niveau: 3, etendue: 1.5, mains: 'deux', recherche: 'Offenbach Can Can Galop Infernal' }),
  L({ id: 'bizet-habanera', titre: 'Habanera (Carmen)', compositeur: 'Georges Bizet', genre: 'classique', niveau: 3, etendue: 1.25, mains: 'deux', recherche: 'Bizet Habanera Carmen' }),
  L({ id: 'vivaldi-printemps', titre: 'Le Printemps (thème)', compositeur: 'Antonio Vivaldi', genre: 'classique', niveau: 3, etendue: 1.25, mains: 'deux', recherche: 'Vivaldi Spring Four Seasons' }),
  L({ id: 'mozart-sonate-facile', titre: 'Sonate facile K. 545 (1er mouvement)', compositeur: 'Wolfgang Amadeus Mozart', genre: 'classique', niveau: 4, etendue: 2, mains: 'deux', reserve: 'sonate-facile-mozart', recherche: 'Mozart Sonata K 545' }),
  L({ id: 'chopin-prelude-7', titre: 'Prélude op. 28 n° 7', compositeur: 'Frédéric Chopin', genre: 'classique', niveau: 5, etendue: 1.5, mains: 'deux', reserve: 'prelude-7-chopin', recherche: 'Chopin Prelude Op 28 No 7' }),
  L({ id: 'sakura', titre: 'Sakura (Cerisiers en fleurs)', compositeur: 'Traditionnel japonais', genre: 'traditionnel', niveau: 2, etendue: 1, mains: 'une', reserve: 'sakura', recherche: 'Sakura Sakura' }),
  L({ id: 'chopin-prelude-4', titre: 'Prélude op. 28 n° 4', compositeur: 'Frédéric Chopin', genre: 'classique', niveau: 4, etendue: 1.5, mains: 'deux', recherche: 'Chopin Prelude Op 28 No 4' }),
  L({ id: 'beethoven-clair-de-lune', titre: 'Sonate « Clair de lune » (1er mouvement)', compositeur: 'Beethoven', genre: 'classique', niveau: 4, etendue: 2, mains: 'deux', recherche: 'Beethoven Moonlight Sonata 1st movement' }),
  L({ id: 'mozart-marche-turque', titre: 'Marche turque', compositeur: 'Wolfgang Amadeus Mozart', genre: 'classique', niveau: 5, etendue: 2.5, mains: 'deux', recherche: 'Mozart Rondo alla Turca' }),
  L({ id: 'debussy-clair-de-lune', titre: 'Clair de lune (Suite bergamasque)', compositeur: 'Claude Debussy', genre: 'classique', niveau: 5, etendue: 4, mains: 'deux', recherche: 'Debussy Clair de Lune' }),
  L({ id: 'debussy-reverie', titre: 'Rêverie', compositeur: 'Claude Debussy', genre: 'classique', niveau: 5, etendue: 3, mains: 'deux', recherche: 'Debussy Reverie' }),
  L({ id: 'chopin-nocturne-9-2', titre: 'Nocturne op. 9 n° 2', compositeur: 'Frédéric Chopin', genre: 'classique', niveau: 5, etendue: 3, mains: 'deux', recherche: 'Chopin Nocturne Op 9 No 2' }),

  // --- Ragtime libre ---
  L({ id: 'joplin-entertainer', titre: 'The Entertainer', compositeur: 'Scott Joplin', genre: 'jazz', niveau: 4, etendue: 2, mains: 'deux', recherche: 'Joplin The Entertainer' }),
  L({ id: 'joplin-maple-leaf', titre: 'Maple Leaf Rag', compositeur: 'Scott Joplin', genre: 'jazz', niveau: 5, etendue: 3, mains: 'deux', recherche: 'Joplin Maple Leaf Rag' }),

  // --- Modernes (protégés : pas de MIDI gratuit fiable) ---
  P({ id: 'yerushalayim-shel-zahav', titre: 'Yerushalayim shel zahav', compositeur: 'Naomi Shemer', genre: 'israelien', niveau: 3, etendue: 1.25, mains: 'une', recherche: 'Yerushalayim Shel Zahav' }),
  P({ id: 'erev-shel-shoshanim', titre: 'Erev shel shoshanim', compositeur: 'Yosef Hadar', genre: 'israelien', niveau: 2, etendue: 1, mains: 'une', recherche: 'Erev Shel Shoshanim' }),
  P({ id: 'bashana-haba-a', titre: 'Bashana haba’a', compositeur: 'Nurit Hirsh', genre: 'israelien', niveau: 2, etendue: 1, mains: 'une', recherche: 'Bashana Haba a' }),
  P({ id: 'la-vie-en-rose', titre: 'La vie en rose', compositeur: 'Louiguy', genre: 'chanson', niveau: 3, etendue: 1.25, mains: 'une', recherche: 'La vie en rose' }),
  P({ id: 'hymne-a-l-amour', titre: 'Hymne à l’amour', compositeur: 'Marguerite Monnot', genre: 'chanson', niveau: 3, etendue: 1.5, mains: 'une', recherche: 'Hymne a l amour' }),
  P({ id: 'les-feuilles-mortes', titre: 'Les feuilles mortes', compositeur: 'Joseph Kosma', genre: 'chanson', niveau: 3, etendue: 1.25, mains: 'une', recherche: 'Les feuilles mortes Autumn Leaves' }),
  P({ id: 'comptine-autre-ete', titre: 'Comptine d’un autre été', compositeur: 'Yann Tiersen', genre: 'film', niveau: 4, etendue: 2, mains: 'deux', recherche: 'Tiersen Comptine d un autre ete' }),
  P({ id: 'panthere-rose', titre: 'La Panthère rose', compositeur: 'Henry Mancini', genre: 'film', niveau: 3, etendue: 1.5, mains: 'deux', recherche: 'Pink Panther theme' }),
  P({ id: 'le-parrain', titre: 'Le Parrain (thème d’amour)', compositeur: 'Nino Rota', genre: 'film', niveau: 3, etendue: 1.25, mains: 'une', recherche: 'Godfather love theme' }),
  P({ id: 'hedwig', titre: 'Hedwig’s Theme (Harry Potter)', compositeur: 'John Williams', genre: 'film', niveau: 4, etendue: 1.5, mains: 'deux', recherche: 'Hedwig s Theme' }),
  P({ id: 'fly-me-to-the-moon', titre: 'Fly Me to the Moon', compositeur: 'Bart Howard', genre: 'jazz', niveau: 3, etendue: 1.25, mains: 'une', recherche: 'Fly me to the moon' }),
];

/** Les sites gratuits retenus, avec une recherche limitée au site. */
export const SITES_MIDI = [
  { nom: 'Mutopia Project', domaine: 'mutopiaproject.org', note: 'partitions et MIDI du domaine public' },
  { nom: 'piano-midi.de', domaine: 'piano-midi.de', note: 'piano classique, saisi note par note' },
  { nom: 'Kunst der Fuge', domaine: 'kunstderfuge.com', note: 'classique, 5 fichiers gratuits par jour' },
] as const;

export const lienRecherche = (domaine: string, recherche: string) =>
  `https://duckduckgo.com/?q=${encodeURIComponent(`site:${domaine} ${recherche} midi`)}`;

export type Rythmes = 'simples' | 'croches' | 'pointees' | 'tout';

export interface NiveauEleve { de: number; a: number; rythmes: Rythmes; mains: 'une' | 'deux'; genres?: Genre[] }

/** Niveau de l'élève : le plus faible entre ses rythmes et l'étendue de sa zone. */
export function niveauEleve(n: NiveauEleve): 1 | 2 | 3 | 4 | 5 {
  const parRythme = { simples: 1, croches: 2, pointees: 3, tout: 5 }[n.rythmes];
  const octaves = (n.a - n.de) / 12;
  const parZone = octaves < 0.9 ? 1 : octaves < 1.2 ? 2 : octaves < 1.6 ? 3 : octaves < 2.5 ? 4 : 5;
  return Math.max(1, Math.min(parRythme, parZone)) as 1 | 2 | 3 | 4 | 5;
}

export interface Suggestion { entree: EntreeCatalogue; categorie: 'portee' | 'defi' }

/** Morceaux à la portée de l'élève, puis un petit défi (niveau + 1) ; la réserve d'abord. */
export function suggerer(n: NiveauEleve, enReserve: (id: string) => boolean = () => false): Suggestion[] {
  const niv = niveauEleve(n);
  const octaves = (n.a - n.de) / 12;
  return CATALOGUE
    .filter((e) => !n.genres?.length || n.genres.includes(e.genre))
    .filter((e) => n.mains === 'deux' || e.mains === 'une')
    .filter((e) => e.niveau <= niv + 1 && e.etendue <= octaves + 0.3)
    .map((e) => ({ entree: e, categorie: e.niveau <= niv ? 'portee' as const : 'defi' as const }))
    .sort((x, y) =>
      (x.categorie === y.categorie ? 0 : x.categorie === 'portee' ? -1 : 1)
      || (Number(enReserve(y.entree.reserve ?? y.entree.id)) - Number(enReserve(x.entree.reserve ?? x.entree.id)))
      || (y.entree.niveau - x.entree.niveau)
      || x.entree.titre.localeCompare(y.entree.titre, 'fr'));
}
