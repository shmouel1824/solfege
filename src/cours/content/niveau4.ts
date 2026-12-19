import type { Lesson, PorteeSpec } from '../types';

type NoteP = PorteeSpec['notes'][number];
/** Un accord sur la portée : les notes suivantes se superposent à la première. */
const accord = (notes: string[], etiquette?: string, enAvant?: boolean): NoteP[] =>
  notes.map((note, i) => ({ note, ...(i === 0 && etiquette ? { etiquette } : {}), ...(i > 0 ? { ensemble: true } : {}), ...(enAvant ? { enAvant } : {}) }));
const joue = (notes: string[]) => notes.join('+');

const DEGRES_DO: [string[], string][] = [
  [['Do3', 'Mi3', 'Sol3'], 'I'], [['Ré3', 'Fa3', 'La3'], 'II'], [['Mi3', 'Sol3', 'Si3'], 'III'], [['Fa3', 'La3', 'Do4'], 'IV'],
  [['Sol3', 'Si3', 'Ré4'], 'V'], [['La3', 'Do4', 'Mi4'], 'VI'], [['Si3', 'Ré4', 'Fa4'], 'VII'],
];
const AU_CLAIR = ['Do4', 'Do4', 'Do4', 'Ré4', 'Mi4', 'Ré4', 'Do4', 'Mi4', 'Ré4', 'Ré4', 'Do4'];

export const NIVEAU_4: Lesson[] = [
  {
    id: '4.1',
    niveau: 4,
    titre: 'Les accords parfaits',
    resume: 'Trois notes ensemble : l’accord majeur et l’accord mineur.',
    ecrans: [
      {
        id: 'definition',
        titre: 'Trois notes ensemble',
        texte: 'Un **accord** est un groupe d’au moins trois notes jouées ensemble. L’**accord parfait** empile deux tierces : la **fondamentale**, la **tierce** et la **quinte**.',
        portee: { layout: 'sol', notes: [{ note: 'Do3', etiquette: 'fondamentale' }, { note: 'Mi3', etiquette: 'tierce' }, { note: 'Sol3', etiquette: 'quinte' }, ...accord(['Do3', 'Mi3', 'Sol3'], 'ensemble')] },
        piano: { de: 'Do3', a: 'Si3', illuminer: ['Do3', 'Mi3', 'Sol3'], etiquettes: true },
        ecoute: { notes: ['Do3', 'Mi3', 'Sol3', joue(['Do3', 'Mi3', 'Sol3'])], durees: ['noire', 'noire', 'noire', 'blanche'] },
      },
      {
        id: 'majeur',
        titre: 'L’accord majeur',
        texte: 'Dans un accord **majeur**, la première tierce est grande : **deux tons**, de Do à Mi. Puis un ton et demi mène à la quinte. Il sonne clair et stable.',
        portee: { layout: 'sol', notes: accord(['Do3', 'Mi3', 'Sol3'], 'Do majeur') },
        piano: { de: 'Do3', a: 'Si3', illuminer: ['Do3', 'Mi3', 'Sol3'], etiquettes: true },
        ecoute: { notes: [joue(['Do3', 'Mi3', 'Sol3'])], durees: ['ronde'] },
      },
      {
        id: 'mineur',
        titre: 'L’accord mineur',
        texte: 'Dans un accord **mineur**, c’est l’inverse : la première tierce est petite, **un ton et demi**, de La à Do. Puis deux tons mènent à la quinte, et la couleur s’assombrit.',
        portee: { layout: 'sol', notes: accord(['La3', 'Do4', 'Mi4'], 'La mineur') },
        piano: { de: 'Fa3', a: 'Fa4', illuminer: ['La3', 'Do4', 'Mi4'], etiquettes: true },
        ecoute: { notes: [joue(['La3', 'Do4', 'Mi4'])], durees: ['ronde'] },
      },
      {
        id: 'comparer',
        titre: 'Majeur ou mineur ?',
        texte: 'Il suffit de baisser la tierce d’un demi-ton pour passer de l’un à l’autre. Écoute Do majeur, puis Do mineur avec Mi♭.',
        portee: { layout: 'sol', notes: [...accord(['Do3', 'Mi3', 'Sol3'], 'Do majeur'), ...accord(['Do3', 'Mi♭3', 'Sol3'], 'Do mineur')] },
        piano: { de: 'Do3', a: 'Si3', illuminer: ['Mi♭3', 'Mi3'], etiquettes: true },
        ecoute: { notes: [joue(['Do3', 'Mi3', 'Sol3']), joue(['Do3', 'Mi♭3', 'Sol3'])], durees: ['blanche', 'blanche'] },
      },
      {
        id: 'defi-do',
        portee: { layout: 'sol', notes: accord(['Do3', 'Mi3', 'Sol3']) },
        defi: {
          consigne: 'Joue l’accord de **Do majeur** : les trois notes en même temps.',
          mode: 'ensemble', attendu: ['Do3', 'Mi3', 'Sol3'], piano: { de: 'Do3', a: 'Do4' },
          explication: 'Do3, Mi3 et Sol3 : une touche blanche sur deux, en partant de Do.',
        },
      },
      {
        id: 'defi-la-mineur',
        portee: { layout: 'sol', notes: accord(['La3', 'Do4', 'Mi4']) },
        defi: {
          consigne: 'Joue l’accord de **La mineur**, à partir de La3.',
          mode: 'ensemble', attendu: ['La3', 'Do4', 'Mi4'], piano: { de: 'Fa3', a: 'Fa4' },
          explication: 'La3, Do4 et Mi4 : une touche blanche sur deux, en partant de La.',
        },
      },
      {
        id: 'qcm-re',
        portee: { layout: 'sol', notes: accord(['Ré3', 'Fa3', 'La3']) },
        ecoute: { notes: [joue(['Ré3', 'Fa3', 'La3'])], durees: ['ronde'] },
        qcm: {
          question: 'L’accord Ré – Fa – La est-il majeur ou mineur ?',
          choix: ['majeur', 'mineur'],
          correct: 1,
          explication: 'De Ré à Fa, il n’y a qu’un ton et demi : la tierce est petite, l’accord est mineur.',
        },
      },
    ],
    serie: { generateurs: [{ id: 'jouer-accord', poids: 2 }, { id: 'accord-nature', poids: 2 }], nombre: 8 },
    savoirPlus: [
      {
        titre: 'Rameau et la basse fondamentale',
        texte: 'En 1722, Jean-Philippe Rameau publie son *Traité de l’harmonie réduite à ses principes naturels*. Il y montre que l’accord parfait naît des sons qui résonnent naturellement avec une note grave, et que ses différentes dispositions reposent sur une même **basse fondamentale**.',
        source: 'Jean-Philippe Rameau, *Traité de l’harmonie réduite à ses principes naturels* (Paris, 1722) ; Encyclopædia Universalis, article consacré au Traité.',
      },
    ],
  },
  {
    id: '4.2',
    niveau: 4,
    titre: 'Les accords I, IV et V',
    resume: 'Les trois piliers d’une tonalité, pour accompagner une mélodie.',
    ecrans: [
      {
        id: 'degres',
        titre: 'Un accord sur chaque degré',
        texte: 'On peut bâtir un accord sur chaque note de la gamme, avec les seules notes de la gamme. Trois d’entre eux sont les piliers de la tonalité : les accords des degrés **I**, **IV** et **V**.',
        portee: { layout: 'sol', notes: DEGRES_DO.flatMap(([n, d]) => accord(n, d, d === 'I' || d === 'IV' || d === 'V')) },
        ecoute: { notes: DEGRES_DO.map(([n]) => joue(n)) },
      },
      {
        id: 'en-do',
        titre: 'En Do majeur',
        texte: 'En Do majeur, ce sont **Do – Mi – Sol** (I), **Fa – La – Do** (IV) et **Sol – Si – Ré** (V). Tous les trois sont des accords majeurs.',
        portee: { layout: 'sol', notes: [...accord(['Do3', 'Mi3', 'Sol3'], 'I'), ...accord(['Fa3', 'La3', 'Do4'], 'IV'), ...accord(['Sol3', 'Si3', 'Ré4'], 'V')] },
        piano: { de: 'Do3', a: 'Mi4', illuminer: ['Fa3', 'La3', 'Do4'], etiquettes: true },
        ecoute: { notes: [joue(['Do3', 'Mi3', 'Sol3']), joue(['Fa3', 'La3', 'Do4']), joue(['Sol3', 'Si3', 'Ré4'])], durees: ['blanche', 'blanche', 'blanche'] },
      },
      {
        id: 'repos-tension',
        titre: 'Le repos et la tension',
        texte: 'L’accord **I** (la tonique) donne une impression de **repos**. L’accord **V** (la dominante) crée une **tension** qui demande à revenir au I : c’est la **cadence parfaite**, V puis I.',
        portee: { layout: 'sol', notes: [...accord(['Sol3', 'Si3', 'Ré4'], 'V'), ...accord(['Do3', 'Mi3', 'Sol3'], 'I')] },
        ecoute: { notes: [joue(['Sol3', 'Si3', 'Ré4']), joue(['Do3', 'Mi3', 'Sol3'])], durees: ['blanche', 'ronde'] },
      },
      {
        id: 'au-clair',
        titre: 'Accompagner une mélodie',
        texte: 'Avec seulement **I** et **V**, on accompagne déjà beaucoup de chansons. Écoute « Au clair de la lune » : l’accord I sous les notes de repos, l’accord V sous celles qui appellent la suite.',
        portee: {
          layout: 'sol', chiffrage: '4/4', barres: [3, 5, 9, 10],
          notes: AU_CLAIR.map((note, i) => ({
            note, duree: ['noire', 'noire', 'noire', 'noire', 'blanche', 'blanche', 'noire', 'noire', 'noire', 'noire', 'ronde'][i],
            ...([0, 4, 6, 10].includes(i) ? { etiquette: 'I' } : [5, 8].includes(i) ? { etiquette: 'V', enAvant: true } : {}),
          })),
        },
        ecoute: {
          libelle: 'Écouter avec les accords',
          notes: AU_CLAIR.map((n, i) => (i === 0 || i === 4 || i === 6 || i === 10 ? joue([n, 'Do3', 'Mi3', 'Sol3']) : i === 5 || i === 8 ? joue([n, 'Si2', 'Ré3', 'Sol3']) : n)),
          durees: ['noire', 'noire', 'noire', 'noire', 'blanche', 'blanche', 'noire', 'noire', 'noire', 'noire', 'ronde'],
          tempo: 96,
        },
      },
      {
        id: 'defi-iv',
        defi: {
          consigne: 'Joue l’accord du degré **IV** en Do majeur, à partir de Fa3.',
          mode: 'ensemble', attendu: ['Fa3', 'La3', 'Do4'], piano: { de: 'Do3', a: 'Mi4' },
          explication: 'Le IVe degré de Do majeur est Fa : Fa3, La3 et Do4.',
        },
      },
      {
        id: 'defi-v',
        defi: {
          consigne: 'Et l’accord du degré **V**, à partir de Sol3.',
          mode: 'ensemble', attendu: ['Sol3', 'Si3', 'Ré4'], piano: { de: 'Do3', a: 'Mi4' },
          explication: 'Le Ve degré de Do majeur est Sol : Sol3, Si3 et Ré4.',
        },
      },
      {
        id: 'sol-majeur',
        titre: 'Dans une autre tonalité',
        texte: 'Le principe est le même partout : en Sol majeur, I = Sol – Si – Ré, IV = Do – Mi – Sol et V = Ré – Fa♯ – La. Le Fa♯ de l’armure se retrouve dans l’accord de dominante.',
        portee: { layout: 'sol', armure: 1, notes: [...accord(['Sol3', 'Si3', 'Ré4'], 'I'), ...accord(['Do4', 'Mi4', 'Sol4'], 'IV'), ...accord(['Ré4', 'Fa4', 'La4'], 'V')] },
        ecoute: { notes: [joue(['Sol3', 'Si3', 'Ré4']), joue(['Do4', 'Mi4', 'Sol4']), joue(['Ré4', 'Fa♯4', 'La4'])], durees: ['blanche', 'blanche', 'blanche'] },
      },
      {
        id: 'qcm-fa',
        qcm: {
          question: 'En Fa majeur, quel est l’accord du degré V ?',
          choix: ['Do – Mi – Sol', 'Si♭ – Ré – Fa', 'Sol – Si – Ré', 'Ré – Fa – La'],
          correct: 0,
          explication: 'Fa (I), Sol (II), La (III), Si♭ (IV), Do (V) : l’accord du degré V est Do – Mi – Sol.',
        },
      },
    ],
    serie: {
      generateurs: [
        { id: 'degre-accord', poids: 2 },
        { id: 'jouer-accord', params: { natures: ['majeur'], fondamentales: ['Do3', 'Fa3', 'Sol3'] }, poids: 2 },
      ],
      nombre: 8,
    },
    savoirPlus: [
      {
        titre: 'Le blues en douze mesures',
        texte: 'La grille du **blues**, à la base de milliers de morceaux de jazz et de rock, n’utilise que les accords I, IV et V. Sous sa forme la plus courante : quatre mesures de I, deux de IV, deux de I, puis V, IV, I et I.',
        source: 'Wikipédia, article « Blues » (forme en douze mesures) ; Barry Kernfeld (dir.), *The New Grove Dictionary of Jazz*, article « Blues ».',
      },
    ],
  },
  {
    id: '4.3',
    niveau: 4,
    titre: 'Nuances et tempo',
    resume: 'Jouer doux ou fort, lent ou vite : les mots italiens de l’expression.',
    ecrans: [
      {
        id: 'nuances',
        titre: 'Doux ou fort : les nuances',
        texte: 'Les **nuances** indiquent la force du son. Elles s’écrivent en italien, en abrégé sous la portée : **p** (piano) veut dire doux, **f** (forte) veut dire fort.',
        portee: { layout: 'sol', notes: [...accord(['Do3', 'Mi3', 'Sol3'], 'p (doux)'), ...accord(['Do3', 'Mi3', 'Sol3'], 'f (fort)', true)] },
        ecoute: { libelle: 'Écouter p, puis f', notes: [joue(['Do3', 'Mi3', 'Sol3']), joue(['Do3', 'Mi3', 'Sol3'])], durees: ['blanche', 'blanche'], velocites: [0.22, 0.95] },
      },
      {
        id: 'echelle',
        titre: 'De pp à ff',
        texte: 'Du plus doux au plus fort : **pp** (pianissimo), **p**, **mp** (mezzo piano), **mf** (mezzo forte), **f**, **ff** (fortissimo). *Mezzo* veut dire « moyennement ».',
        portee: { layout: 'sol', notes: ['pp', 'p', 'mp', 'mf', 'f', 'ff'].map((etiquette) => ({ note: 'Sol3', etiquette })) },
        ecoute: { libelle: 'Écouter de pp à ff', notes: ['Sol3', 'Sol3', 'Sol3', 'Sol3', 'Sol3', 'Sol3'], velocites: [0.1, 0.22, 0.38, 0.55, 0.75, 1] },
      },
      {
        id: 'crescendo',
        titre: 'Crescendo et decrescendo',
        texte: 'Le **crescendo**, noté par un soufflet qui s’ouvre, fait grandir le son peu à peu. Le **decrescendo**, un soufflet qui se referme, le fait diminuer.',
        portee: { layout: 'sol', notes: ['Do3', 'Ré3', 'Mi3', 'Fa3', 'Sol3', 'Fa3', 'Mi3', 'Ré3', 'Do3'].map((note, i) => (i === 0 ? { note, etiquette: 'cresc.' } : i === 5 ? { note, etiquette: 'decresc.' } : { note })) },
        ecoute: { notes: ['Do3', 'Ré3', 'Mi3', 'Fa3', 'Sol3', 'Fa3', 'Mi3', 'Ré3', 'Do3'], velocites: [0.15, 0.3, 0.48, 0.7, 0.95, 0.7, 0.48, 0.3, 0.15] },
      },
      {
        id: 'adagio',
        titre: 'Le tempo : Adagio',
        texte: 'Le **tempo** est la vitesse de la pulsation, indiquée en italien au-dessus de la portée. **Adagio** veut dire lent : écoute le début d’« Au clair de la lune » à ce tempo.',
        portee: { layout: 'sol', chiffrage: '4/4', barres: [3], notes: [{ note: 'Do4', duree: 'noire' }, { note: 'Do4', duree: 'noire' }, { note: 'Do4', duree: 'noire' }, { note: 'Ré4', duree: 'noire' }, { note: 'Mi4', duree: 'blanche' }, { note: 'Ré4', duree: 'blanche' }] },
        ecoute: { libelle: 'Écouter en Adagio', notes: ['Do4', 'Do4', 'Do4', 'Ré4', 'Mi4', 'Ré4'], durees: ['noire', 'noire', 'noire', 'noire', 'blanche', 'blanche'], tempo: 60 },
      },
      {
        id: 'allegro',
        titre: 'Allegro, Presto…',
        texte: 'Même mélodie en **Allegro** : rapide et joyeux. Du plus lent au plus vif, on trouve **Largo**, **Adagio**, **Andante** (allant), **Moderato**, **Allegro** et **Presto** (très rapide).',
        portee: { layout: 'sol', chiffrage: '4/4', barres: [3], notes: [{ note: 'Do4', duree: 'noire' }, { note: 'Do4', duree: 'noire' }, { note: 'Do4', duree: 'noire' }, { note: 'Ré4', duree: 'noire' }, { note: 'Mi4', duree: 'blanche' }, { note: 'Ré4', duree: 'blanche' }] },
        ecoute: { libelle: 'Écouter en Allegro', notes: ['Do4', 'Do4', 'Do4', 'Ré4', 'Mi4', 'Ré4'], durees: ['noire', 'noire', 'noire', 'noire', 'blanche', 'blanche'], tempo: 140 },
      },
      {
        id: 'metronome',
        titre: 'Le métronome',
        texte: 'Pour être précis, on peut aussi indiquer un nombre de **battements par minute** : ♩ = 60, c’est une noire par seconde. Le **métronome** fait entendre ce battement.',
        ecoute: { libelle: 'Écouter ♩ = 60', rythme: ['noire', 'noire', 'noire', 'noire'], tempo: 60 },
      },
      {
        id: 'qcm-mf',
        qcm: {
          question: 'Que veut dire « mf » ?',
          choix: ['moyennement fort', 'très fort', 'moyennement doux', 'de plus en plus fort'],
          correct: 0,
          explication: 'mf, c’est mezzo forte : moyennement fort, entre mp et f.',
        },
      },
      {
        id: 'qcm-presto',
        qcm: {
          question: 'Lequel de ces tempos est le plus rapide ?',
          choix: ['Presto', 'Andante', 'Adagio', 'Largo'],
          correct: 0,
          explication: 'Presto veut dire très rapide ; Largo est le plus lent des quatre.',
        },
      },
    ],
    serie: { generateurs: [{ id: 'nuance-tempo', params: { liste: 'les-deux' } }], nombre: 8 },
    savoirPlus: [
      {
        titre: 'Le piano, un clavier « doux et fort »',
        texte: 'Vers 1700, à Florence, Bartolomeo Cristofori construit un clavier dont les cordes sont frappées par des marteaux : on peut enfin jouer doux ou fort selon la force du doigt. On l’appelle un clavecin « col piano e forte » (avec le doux et le fort), d’où nos mots **pianoforte** et **piano**.',
        source: 'Wikipédia, article « Bartolomeo Cristofori » ; Stewart Pollens, *The Early Pianoforte* (Cambridge University Press, 1995).',
      },
      {
        titre: 'Beethoven et le métronome',
        texte: 'Johann Nepomuk Maelzel fait breveter son métronome en 1815. Enthousiaste, Beethoven publie dès 1817 des indications de métronome pour ses huit premières symphonies : c’est pourquoi on lit parfois « M.M. » (métronome de Maelzel) sur les partitions.',
        source: 'Brevets de Maelzel (Paris, 14 septembre 1815 ; Londres, 5 décembre 1815) ; Beethoven-Haus Bonn, glossaire, article « Metronom ».',
      },
    ],
  },
  {
    id: '4.4',
    niveau: 4,
    titre: 'Les mesures composées',
    resume: 'Le 6/8 et ses cousins : des temps qui se divisent en trois.',
    ecrans: [
      {
        id: 'simple',
        titre: 'Deux façons de diviser le temps',
        texte: 'Dans une mesure **simple** comme 2/4, chaque temps se divise en **deux** croches. Dans une mesure **composée**, chaque temps se divise en **trois** croches : le temps vaut alors une **noire pointée**.',
        portee: { layout: 'sol', chiffrage: '2/4', barres: [3], notes: ['1', 'et', '2', 'et'].map((etiquette) => ({ note: 'Si3', duree: 'croche', etiquette })) },
        ecoute: { rythme: ['croche', 'croche', 'croche', 'croche'] },
      },
      {
        id: 'six-huit',
        titre: 'La mesure à 6/8',
        texte: 'Le **6/8** compte six croches, groupées par trois : **deux temps** d’une noire pointée chacun. On compte « 1-2-3, 4-5-6 », en appuyant sur 1 et sur 4.',
        portee: { layout: 'sol', chiffrage: '6/8', barres: [5], notes: ['1', '2', '3', '4', '5', '6'].map((etiquette, i) => ({ note: 'Si3', duree: 'croche', etiquette, ...(i % 3 === 0 ? { enAvant: true } : {}) })) },
        ecoute: { rythme: ['croche', 'croche', 'croche', 'croche', 'croche', 'croche'] },
      },
      {
        id: 'balancement',
        titre: 'Le balancement long-court',
        texte: 'En 6/8, un temps peut être une **noire pointée**, ou une **noire suivie d’une croche**. Ce motif long-court donne au 6/8 son balancement typique.',
        portee: { layout: 'sol', chiffrage: '6/8', barres: [1, 5], notes: [{ note: 'Si3', duree: 'noire.' }, { note: 'Si3', duree: 'noire.' }, { note: 'Si3', duree: 'noire' }, { note: 'Si3', duree: 'croche' }, { note: 'Si3', duree: 'noire' }, { note: 'Si3', duree: 'croche' }] },
        ecoute: { rythme: ['noire.', 'noire.', 'noire', 'croche', 'noire', 'croche'] },
      },
      {
        id: 'barque',
        titre: 'Une mesure qui berce',
        texte: 'On trouve le 6/8 dans les berceuses, les barcarolles et bien des danses. Écoute ce petit motif : il se balance comme une barque sur l’eau.',
        portee: { layout: 'sol', chiffrage: '6/8', barres: [3, 5], notes: [{ note: 'Sol3', duree: 'noire' }, { note: 'La3', duree: 'croche' }, { note: 'Sol3', duree: 'noire' }, { note: 'Mi3', duree: 'croche' }, { note: 'Sol3', duree: 'noire.' }, { note: 'Do3', duree: 'noire.' }] },
        ecoute: { notes: ['Sol3', 'La3', 'Sol3', 'Mi3', 'Sol3', 'Do3'], durees: ['noire', 'croche', 'noire', 'croche', 'noire.', 'noire.'], tempo: 100 },
      },
      {
        id: 'cousins',
        titre: '9/8 et 12/8',
        texte: 'Sur le même principe, le **9/8** a trois temps et le **12/8** en a quatre, chacun d’une noire pointée. Le chiffre du bas, 8, indique que l’on compte en croches.',
        ecoute: { libelle: 'Écouter les 4 temps du 12/8', rythme: ['noire.', 'noire.', 'noire.', 'noire.'] },
      },
      {
        id: 'qcm-temps',
        qcm: {
          question: 'Combien de temps compte une mesure à 6/8 ?',
          choix: ['2', '6', '3', '4'],
          correct: 0,
          explication: 'Six croches groupées par trois : deux temps d’une noire pointée.',
        },
      },
      {
        id: 'qcm-composee',
        qcm: {
          question: 'Laquelle de ces mesures est composée ?',
          choix: ['12/8', '4/4', '3/4', '2/4'],
          correct: 0,
          explication: 'En 12/8, chaque temps se divise en trois croches : c’est une mesure composée à quatre temps.',
        },
      },
    ],
    serie: { generateurs: [{ id: 'mesure-composee' }], nombre: 6 },
    savoirPlus: [
      {
        titre: 'La barcarolle des gondoliers',
        texte: 'La **barcarolle** imite le chant des gondoliers de Venise, et le 6/8 y reproduit le mouvement de la rame. La plus célèbre, « Belle nuit, ô nuit d’amour », ouvre un acte des *Contes d’Hoffmann* d’Offenbach (1881).',
        source: 'Wikipédia, article « Belle nuit, ô nuit d’amour » ; Stanley Sadie et Laura Macy (dir.), *The Grove Book of Operas* (2006).',
      },
    ],
  },
];
