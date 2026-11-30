import type { Lesson } from '../types';

const SOL_LINES = [
  { note: 'Mi3', etiquette: '1' }, { note: 'Sol3', etiquette: '2' }, { note: 'Si3', etiquette: '3' },
  { note: 'Ré4', etiquette: '4' }, { note: 'Fa4', etiquette: '5' },
];

export const NIVEAU_1: Lesson[] = [
  {
    id: '1.1',
    niveau: 1,
    titre: 'La portée et les clés',
    resume: 'Les 5 lignes, la clé de sol, la clé de fa et le grand système.',
    ecrans: [
      {
        id: 'portee',
        titre: 'La portée',
        texte: 'La musique s’écrit sur une **portée** : 5 lignes et 4 interlignes. On les compte **de bas en haut** : la 1re ligne est tout en bas.',
        portee: { layout: 'sol', notes: SOL_LINES, animation: 'successive' },
      },
      {
        id: 'lignes-interlignes',
        titre: 'Sur la ligne ou entre deux',
        texte: 'Une note se pose **sur une ligne** (la ligne la traverse) ou **dans un interligne**, entre deux lignes. Plus elle est haute, plus le son est aigu.',
        portee: { layout: 'sol', notes: [{ note: 'Mi3', etiquette: 'sur la ligne' }, { note: 'Fa3', etiquette: 'interligne' }, { note: 'Ré4', etiquette: 'plus aigu' }] },
        ecoute: { notes: ['Mi3', 'Fa3', 'Ré4'] },
      },
      {
        id: 'cle-sol',
        titre: 'La clé de sol',
        texte: 'Au début de la portée, la **clé** donne le nom des notes. La clé de sol s’enroule autour de la **2e ligne** : la note posée sur cette ligne s’appelle Sol.',
        portee: { layout: 'sol', notes: [{ note: 'Sol3', etiquette: 'Sol', enAvant: true }] },
        ecoute: { notes: ['Sol3'] },
      },
      {
        id: 'cle-fa',
        titre: 'La clé de fa',
        texte: 'La **clé de fa** se pose sur la **4e ligne**, entre ses deux points : la note sur cette ligne s’appelle Fa. Elle sert aux sons graves.',
        portee: { layout: 'fa', notes: [{ note: 'Fa2', etiquette: 'Fa', enAvant: true }] },
        ecoute: { notes: ['Fa2'] },
      },
      {
        id: 'grand-systeme',
        titre: 'Le grand système',
        texte: 'Au piano, on lit deux portées à la fois : la clé de sol pour la **main droite**, la clé de fa pour la **main gauche**. Entre les deux se trouve le **Do central**.',
        portee: { layout: 'grand', notes: [{ note: 'Do3', etiquette: 'Do central', enAvant: true }] },
        piano: { de: 'Do2', a: 'Si4', illuminer: ['Do3'], etiquettes: true },
      },
      {
        id: 'qcm-fa',
        qcm: {
          question: 'Sur quelle ligne se pose la clé de fa ?',
          choix: ['la 2e ligne', 'la 3e ligne', 'la 4e ligne'],
          correct: 2,
          explication: 'Les deux points de la clé de fa encadrent la 4e ligne : c’est la ligne du Fa.',
        },
      },
      {
        id: 'qcm-mains',
        qcm: {
          question: 'Dans le grand système, quelle clé sert d’habitude à la main gauche ?',
          choix: ['la clé de sol', 'la clé de fa'],
          correct: 1,
          explication: 'La main gauche joue les sons graves, écrits en clé de fa.',
        },
      },
    ],
    serie: {
      generateurs: [
        { id: 'ligne-cle', poids: 2 },
        { id: 'nommer-note', params: { layout: 'sol', de: 'Mi3', a: 'Fa4' }, poids: 1 },
      ],
    },
    savoirPlus: [
      {
        titre: 'Des lettres déguisées',
        texte: 'Les clés sont d’anciennes lettres. La clé de sol est un **G** stylisé et la clé de fa un **F** : dans la notation par lettres, encore utilisée en Allemagne et dans les pays anglophones, G désigne Sol et F désigne Fa. La clé d’ut, elle, vient du **C**, qui désigne Do.',
        source: 'Grove Music Online, art. « Clef » ; A. Danhauser, Théorie de la musique.',
      },
      {
        titre: 'Quatre lignes seulement',
        texte: 'Au Moyen Âge, le chant grégorien s’écrivait sur une portée de **4 lignes**, et les livres de chant grégorien l’utilisent toujours. La portée de 5 lignes est devenue ensuite la norme pour presque toute la musique écrite.',
        source: 'Grove Music Online, art. « Staff » ; Graduale Romanum (notation carrée).',
      },
    ],
  },
  {
    id: '1.2',
    niveau: 1,
    titre: 'Nommer les notes',
    resume: 'L’ordre des notes, les lignes et interlignes, les lignes supplémentaires.',
    ecrans: [
      {
        id: 'ordre',
        titre: 'L’ordre des notes',
        texte: 'Les notes se suivent toujours dans le même ordre : **Do, Ré, Mi, Fa, Sol, La, Si**, puis on recommence à Do. En montant, on avance d’une note à chaque ligne ou interligne.',
        portee: {
          layout: 'sol', animation: 'successive',
          notes: ['Do3', 'Ré3', 'Mi3', 'Fa3', 'Sol3', 'La3', 'Si3', 'Do4'].map((n) => ({ note: n, etiquette: n.replace(/\d/, '') })),
        },
        ecoute: { notes: ['Do3', 'Ré3', 'Mi3', 'Fa3', 'Sol3', 'La3', 'Si3', 'Do4'] },
      },
      {
        id: 'lignes-sol',
        titre: 'Les lignes en clé de sol',
        texte: 'En clé de sol, les 5 lignes portent **Mi, Sol, Si, Ré, Fa**, de bas en haut. Les interlignes portent **Fa, La, Do, Mi**.',
        portee: { layout: 'sol', notes: [{ note: 'Mi3', etiquette: 'Mi' }, { note: 'Sol3', etiquette: 'Sol' }, { note: 'Si3', etiquette: 'Si' }, { note: 'Ré4', etiquette: 'Ré' }, { note: 'Fa4', etiquette: 'Fa' }] },
      },
      {
        id: 'lignes-sup',
        titre: 'Les lignes supplémentaires',
        texte: 'Pour écrire plus grave ou plus aigu, on ajoute de **petites lignes** au-dessus ou au-dessous de la portée. Le Do écrit juste sous la portée, en clé de sol, est le Do central.',
        portee: { layout: 'sol', notes: [{ note: 'Do3', etiquette: 'Do' }, { note: 'La4', etiquette: 'La' }, { note: 'Do5', etiquette: 'Do' }] },
        ecoute: { notes: ['Do3', 'La4', 'Do5'] },
      },
      {
        id: 'defi-mi',
        portee: { layout: 'sol', notes: [{ note: 'Mi3' }] },
        defi: {
          consigne: 'Lis cette note et joue-la au piano.',
          mode: 'une', attendu: ['Mi3'], piano: { de: 'Do3', a: 'Si4' },
          explication: 'C’est le Mi3, sur la 1re ligne.',
        },
      },
      {
        id: 'defi-do',
        portee: { layout: 'sol', notes: [{ note: 'Do3' }] },
        defi: {
          consigne: 'Et celle-ci, sous la portée ?',
          mode: 'une', attendu: ['Do3'], piano: { de: 'Do2', a: 'Si4' },
          explication: 'C’est le Do central (Do3), sur sa petite ligne supplémentaire.',
        },
      },
      {
        id: 'lignes-fa',
        titre: 'En clé de fa',
        texte: 'En clé de fa, les lignes portent **Sol, Si, Ré, Fa, La**, de bas en haut. Le Do central se trouve juste **au-dessus** de la portée.',
        portee: { layout: 'fa', notes: [{ note: 'Sol1', etiquette: 'Sol' }, { note: 'Si1', etiquette: 'Si' }, { note: 'Ré2', etiquette: 'Ré' }, { note: 'Fa2', etiquette: 'Fa' }, { note: 'La2', etiquette: 'La' }, { note: 'Do3', etiquette: 'Do', enAvant: true }] },
      },
      {
        id: 'defi-fa',
        portee: { layout: 'fa', notes: [{ note: 'Fa2' }] },
        defi: {
          consigne: 'Une note en clé de fa : joue-la.',
          mode: 'une', attendu: ['Fa2'], piano: { de: 'Do1', a: 'Si3' },
          explication: 'C’est le Fa2, sur la 4e ligne : la ligne de la clé de fa.',
        },
      },
      {
        id: 'qcm-3e',
        qcm: {
          question: 'En clé de sol, quelle note est sur la 3e ligne ?',
          choix: ['La', 'Si', 'Do'],
          correct: 1,
          explication: 'Mi, Sol, Si : la 3e ligne porte le Si.',
        },
      },
    ],
    serie: {
      generateurs: [
        { id: 'nommer-note', params: { layout: 'sol' }, poids: 2 },
        { id: 'nommer-note', params: { layout: 'fa' }, poids: 1 },
        { id: 'jouer-note', params: { layout: 'sol' }, poids: 2 },
      ],
    },
    savoirPlus: [
      {
        titre: 'Un hymne pour nommer les notes',
        texte: 'Au XIe siècle, le moine **Guido d’Arezzo** cherche à aider les chanteurs à retenir les sons. Il s’appuie sur l’hymne à saint Jean-Baptiste *Ut queant laxis*, dont les phrases musicales successives commencent chacune une note plus haut : **Ut, Ré, Mi, Fa, Sol, La**. Ces premières syllabes sont devenues le nom des notes.',
        source: 'Guido d’Arezzo, Epistola de ignoto cantu (v. 1030) ; Grove Music Online, art. « Solmization ».',
      },
      {
        titre: 'D’Ut à Do, et l’arrivée du Si',
        texte: 'Le **Si** a été ajouté plus tard, à partir des initiales de *Sancte Iohannes*, la fin de l’hymne. **Ut**, difficile à chanter, a été remplacé par **Do** en Italie au XVIIe siècle ; on attribue souvent ce changement à Giovanni Battista Doni. On dit encore « ut » dans « clé d’ut ».',
        source: 'Grove Music Online, art. « Solmization » et « Doni, Giovanni Battista ».',
      },
    ],
  },
  {
    id: '1.3',
    niveau: 1,
    titre: 'Les octaves',
    resume: 'Retrouver chaque note dans la bonne octave du piano.',
    ecrans: [
      {
        id: 'octave',
        titre: 'De Do à Do',
        texte: 'Après Si, on recommence à Do, un peu plus aigu : l’espace entre deux Do s’appelle une **octave**. Sur le piano, chaque octave compte 7 touches blanches et 5 touches noires.',
        piano: { de: 'Do3', a: 'Do4', illuminer: ['Do3', 'Do4'], etiquettes: true },
        ecoute: { notes: ['Do3', 'Do4'] },
      },
      {
        id: 'do-central',
        titre: 'Le Do central',
        texte: 'Le **Do central** est au milieu du clavier. En numérotation française, c’est le **Do3** : chaque note de son octave porte le chiffre 3, comme Ré3 ou Mi3.',
        piano: { de: 'Do2', a: 'Si4', illuminer: ['Do3'], etiquettes: true },
      },
      {
        id: 'defi-do-central',
        defi: {
          consigne: 'Joue le **Do central**.',
          mode: 'une', attendu: ['Do3'], piano: { de: 'Do1', a: 'Si5' },
          explication: 'Le Do central, c’est le Do3, au milieu du clavier.',
        },
      },
      {
        id: 'numeros',
        titre: 'Les numéros d’octave',
        texte: 'Chaque octave commence à un Do. En descendant, on trouve les octaves 2, 1, 0… et même **-1** pour les toutes dernières notes graves : le piano va du **La-1** au **Do7**.',
        piano: { de: 'La-1', a: 'Do7' },
      },
      {
        id: 'defi-un-la',
        defi: {
          consigne: 'Joue un **La**, n’importe lequel.',
          mode: 'une', attendu: ['La3'], octaveExacte: false, piano: { de: 'Do2', a: 'Si4' },
          explication: 'Tous les La portent le même nom : seule l’octave change.',
        },
      },
      {
        id: 'defi-la4',
        defi: {
          consigne: 'Maintenant, joue le **La de l’octave 4**.',
          mode: 'une', attendu: ['La4'], piano: { de: 'Do2', a: 'Si5' },
          explication: 'L’octave 4 commence au Do4 : le La4 est la 6e touche blanche en comptant à partir de ce Do.',
        },
      },
      {
        id: 'qcm-numero',
        qcm: {
          question: 'Quel est le nom du Do central en numérotation française ?',
          choix: ['Do3', 'Do4', 'Do5'],
          correct: 0,
          explication: 'En France, le Do central s’appelle Do3. Dans les pays anglophones, on l’appelle souvent C4 : attention en lisant des méthodes étrangères !',
        },
      },
    ],
    serie: {
      generateurs: [
        { id: 'jouer-octave', params: { octaves: [1, 5] }, poids: 2 },
        { id: 'jouer-note', params: { layout: 'grand', de: 'Do1', a: 'Do5' }, poids: 1 },
      ],
    },
    savoirPlus: [
      {
        titre: 'Le La du diapason',
        texte: 'Pour jouer ensemble, les musiciens s’accordent sur un **La de référence** : le La3 (en numérotation française), qui vibre **440 fois par seconde**. Cette valeur a été adoptée par une conférence internationale réunie à **Londres en 1939**. Avant, la hauteur du La variait d’une ville et d’un orchestre à l’autre.',
        source: 'Conférence internationale de Londres (1939) ; norme ISO 16 ; Grove Music Online, art. « Pitch ».',
      },
      {
        titre: '88 touches',
        texte: 'La plupart des pianos modernes ont **88 touches** : 52 blanches et 36 noires, un peu plus de sept octaves. Ce format s’est imposé à la fin du XIXe siècle ; les pianos de Mozart n’avaient qu’environ cinq octaves.',
        source: 'Grove Music Online, art. « Pianoforte » (compass) ; E. Good, Giraffes, Black Dragons, and Other Pianos.',
      },
    ],
  },
  {
    id: '1.4',
    niveau: 1,
    titre: 'Figures de notes et de silences',
    resume: 'Ronde, blanche, noire, croche, double croche… et leurs silences.',
    ecrans: [
      {
        id: 'figures',
        titre: 'La durée des notes',
        texte: 'La **forme** d’une note indique combien de temps elle dure. Voici les figures, de la plus longue à la plus courte.',
        portee: {
          layout: 'sol', animation: 'successive',
          notes: [
            { note: 'Si3', duree: 'ronde', etiquette: 'ronde' }, { note: 'Si3', duree: 'blanche', etiquette: 'blanche' },
            { note: 'Si3', duree: 'noire', etiquette: 'noire' }, { note: 'Si3', duree: 'croche', etiquette: 'croche' },
            { note: 'Si3', duree: 'double-croche', etiquette: 'double croche' },
          ],
        },
      },
      {
        id: 'moitie',
        titre: 'Toujours deux fois plus court',
        texte: 'Chaque figure vaut **deux fois** la suivante : une ronde = 2 blanches, une blanche = 2 noires, une noire = 2 croches, une croche = 2 doubles croches.',
        portee: { layout: 'sol', notes: [{ note: 'Si3', duree: 'ronde', etiquette: '1 ronde' }, { note: 'Si3', duree: 'blanche', etiquette: '= 2 blanches' }, { note: 'Si3', duree: 'blanche' }], barres: [0] },
        ecoute: { rythme: ['ronde', 'blanche', 'blanche'] },
      },
      {
        id: 'ecoute-temps',
        titre: 'Compter les temps',
        texte: 'La **noire** sert d’unité : on la compte 1 temps. La blanche dure 2 temps et la ronde 4. Écoute !',
        portee: { layout: 'sol', notes: [{ note: 'Si3', duree: 'noire', etiquette: '1' }, { note: 'Si3', duree: 'noire', etiquette: '1' }, { note: 'Si3', duree: 'blanche', etiquette: '2' }, { note: 'Si3', duree: 'ronde', etiquette: '4' }] },
        ecoute: { rythme: ['noire', 'noire', 'blanche', 'ronde'] },
      },
      {
        id: 'croches',
        titre: 'Les croches',
        texte: 'Deux croches durent autant qu’**une noire**. Les doubles croches vont encore deux fois plus vite.',
        portee: {
          layout: 'sol',
          notes: ['noire', 'croche', 'croche', 'double-croche', 'double-croche', 'double-croche', 'double-croche', 'noire'].map((d) => ({ note: 'Si3', duree: d })),
        },
        ecoute: { rythme: ['noire', 'croche', 'croche', 'double-croche', 'double-croche', 'double-croche', 'double-croche', 'noire'] },
      },
      {
        id: 'silences',
        titre: 'Les silences',
        texte: 'Chaque figure a son **silence** de même durée : la pause (une ronde), la demi-pause (une blanche), le soupir (une noire), le demi-soupir (une croche) et le quart de soupir (une double croche).',
        portee: {
          layout: 'sol',
          notes: [
            { note: 'Si3', duree: 'pause', etiquette: 'pause' }, { note: 'Si3', duree: 'demi-pause', etiquette: 'demi-pause' },
            { note: 'Si3', duree: 'soupir', etiquette: 'soupir' }, { note: 'Si3', duree: 'demi-soupir', etiquette: 'demi-soupir' },
            { note: 'Si3', duree: 'quart de soupir', etiquette: 'quart' },
          ],
        },
      },
      {
        id: 'pause-demi-pause',
        titre: 'Pause ou demi-pause ?',
        texte: 'Astuce : la **pause** pend sous la 4e ligne, la **demi-pause** est posée sur la 3e ligne. La pause est la plus longue : elle « pèse » plus lourd, alors elle pend !',
        portee: { layout: 'sol', notes: [{ note: 'Si3', duree: 'pause', etiquette: 'pause (4 temps)' }, { note: 'Si3', duree: 'demi-pause', etiquette: 'demi-pause (2 temps)' }] },
      },
      {
        id: 'qcm-ronde',
        qcm: {
          question: 'Combien de noires dans une ronde ?',
          choix: ['2', '4', '8'],
          correct: 1,
          explication: 'Une ronde = 2 blanches = 4 noires.',
        },
      },
      {
        id: 'qcm-soupir',
        qcm: {
          question: 'Quel silence dure autant qu’une noire ?',
          choix: ['le soupir', 'la demi-pause', 'le demi-soupir'],
          correct: 0,
          explication: 'Le soupir dure une noire ; le demi-soupir, une croche.',
        },
      },
    ],
    serie: {
      generateurs: [
        { id: 'figure-nom', params: { silences: true }, poids: 2 },
        { id: 'figure-duree', poids: 1 },
        { id: 'comparer-durees', poids: 1 },
      ],
    },
    savoirPlus: [
      {
        titre: 'Quand toutes les notes étaient noires',
        texte: 'Au Moyen Âge, les notes s’écrivaient pleines, en **noir**. Au XVe siècle, les copistes se mettent à dessiner les notes longues **évidées**, « blanches » : c’est la notation dite blanche. La distinction entre notes blanches et noires, et le nom de la **blanche**, viennent de là.',
        source: 'W. Apel, The Notation of Polyphonic Music 900–1600 ; Grove Music Online, art. « Notation » (white mensural notation).',
      },
    ],
  },
];
