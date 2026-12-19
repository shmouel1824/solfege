import type { Lesson, PorteeSpec } from '../types';

const DO_MAJEUR = ['Do3', 'Ré3', 'Mi3', 'Fa3', 'Sol3', 'La3', 'Si3', 'Do4'];
const LA_MINEUR = ['La3', 'Si3', 'Do4', 'Ré4', 'Mi4', 'Fa4', 'Sol4', 'La4'];
const suite = (notes: string[], extra: Partial<PorteeSpec> = {}, etiquettes: string[] = []): PorteeSpec => ({
  layout: 'sol', ...extra,
  notes: notes.map((note, i) => (etiquettes[i] ? { note, etiquette: etiquettes[i] } : { note })),
});

export const NIVEAU_3: Lesson[] = [
  {
    id: '3.1',
    niveau: 3,
    titre: 'Les intervalles',
    resume: 'Mesurer l’écart entre deux notes : de la seconde à l’octave.',
    ecrans: [
      {
        id: 'compter',
        titre: 'Mesurer un écart',
        texte: 'Un **intervalle** est l’écart entre deux notes. Pour le nommer, on **compte les notes**, la première et la dernière comprises. De Do3 à Mi3 : Do, Ré, Mi, trois notes, c’est une **tierce**.',
        portee: suite(['Do3', 'Ré3', 'Mi3'], {}, ['1', '2', '3']),
        piano: { de: 'Do3', a: 'Si3', illuminer: ['Do3', 'Mi3'], etiquettes: true },
        ecoute: { notes: ['Do3', 'Ré3', 'Mi3'] },
      },
      {
        id: 'noms',
        titre: 'Les noms des intervalles',
        texte: 'Deux notes voisines forment une **seconde**. Viennent ensuite la **tierce** (3), la **quarte** (4), la **quinte** (5), la **sixte** (6), la **septième** (7) et l’**octave** (8).',
        portee: suite(DO_MAJEUR, {}, ['Do', '2de', '3ce', '4te', '5te', '6te', '7e', '8ve']),
        ecoute: { notes: DO_MAJEUR },
      },
      {
        id: 'couleurs',
        titre: 'Chaque intervalle a sa couleur',
        texte: 'Avec l’oreille, les intervalles se reconnaissent vite. La **quinte** sonne ouverte et solide ; l’**octave** semble redire la même note, plus haut.',
        portee: suite(['Do3', 'Sol3', 'Do3', 'Do4'], { barres: [1] }, ['', 'quinte', '', 'octave']),
        ecoute: { notes: ['Do3', 'Sol3', 'Do3', 'Do4'] },
      },
      {
        id: 'defi-tierce',
        portee: suite(['Ré3']),
        defi: {
          consigne: 'Joue la **tierce** au-dessus de Ré3, sur les touches blanches.',
          mode: 'une', attendu: ['Fa3'], piano: { de: 'Do3', a: 'Si3' },
          explication: 'Ré, Mi, Fa : trois notes. La tierce au-dessus de Ré3 est Fa3.',
        },
      },
      {
        id: 'defi-quinte',
        portee: suite(['Do3']),
        defi: {
          consigne: 'Joue maintenant la **quinte** au-dessus de Do3.',
          mode: 'une', attendu: ['Sol3'], piano: { de: 'Do3', a: 'Si3' },
          explication: 'Do, Ré, Mi, Fa, Sol : cinq notes. La quinte au-dessus de Do3 est Sol3.',
        },
      },
      {
        id: 'harmonique',
        titre: 'L’une après l’autre, ou ensemble',
        texte: 'Deux notes jouées l’une après l’autre forment un intervalle **mélodique**. Jouées ensemble, elles forment un intervalle **harmonique**.',
        portee: { layout: 'sol', notes: [{ note: 'Do3' }, { note: 'Mi3' }, { note: 'Do3', etiquette: 'ensemble' }, { note: 'Mi3', ensemble: true }] },
        piano: { de: 'Do3', a: 'Si3', illuminer: ['Do3', 'Mi3'], etiquettes: true },
        ecoute: { notes: ['Do3', 'Mi3', 'Do3+Mi3'] },
      },
      {
        id: 'qcm-quinte',
        portee: suite(['Fa3', 'Do4']),
        qcm: {
          question: 'De Fa3 à Do4, quel est l’intervalle ?',
          choix: ['une quarte', 'une quinte', 'une sixte'],
          correct: 1,
          explication: 'Fa, Sol, La, Si, Do : cinq notes, c’est une quinte.',
        },
      },
    ],
    serie: { generateurs: [{ id: 'intervalle-nom', poids: 2 }, { id: 'jouer-intervalle', poids: 2 }], nombre: 8 },
    savoirPlus: [
      {
        titre: 'Une quarte pour hymne',
        texte: 'La Marseillaise commence par trois notes répétées, puis saute d’une **quarte** vers le haut (de Ré à Sol, dans la version la plus courante) : ce saut donne tout son élan à l’appel « Allons… ».',
        source: 'Claude Joseph Rouget de Lisle, *Chant de guerre pour l’armée du Rhin* (1792) ; Wikipédia, article « La Marseillaise ».',
      },
      {
        titre: 'Huit notes, une octave',
        texte: 'Le mot **octave** vient du latin *octavus*, « huitième » : de Do à Do, on compte bien huit notes.',
        source: 'Dictionnaire de l’Académie française, 9e édition, article « Octave ».',
      },
    ],
  },
  {
    id: '3.2',
    niveau: 3,
    titre: 'La gamme majeure',
    resume: 'Le modèle ton-ton-demi-ton qui fabrique toutes les gammes majeures.',
    ecrans: [
      {
        id: 'definition',
        titre: 'Une échelle de huit marches',
        texte: 'Une **gamme** est une suite de notes qui monte degré par degré, de la **tonique** jusqu’à la même note à l’octave. La gamme de **Do majeur** n’utilise que les touches blanches.',
        portee: suite(DO_MAJEUR),
        piano: { de: 'Do3', a: 'Mi4', illuminer: DO_MAJEUR, etiquettes: true },
        ecoute: { notes: DO_MAJEUR },
      },
      {
        id: 'modele',
        titre: 'Le modèle : ton, ton, demi-ton…',
        texte: 'Entre les notes, les écarts suivent toujours le même modèle : **ton, ton, demi-ton, ton, ton, ton, demi-ton**. En Do majeur, les deux demi-tons tombent entre Mi et Fa, et entre Si et Do.',
        portee: suite(DO_MAJEUR, {}, ['', 'ton', 'ton', '½ ton', 'ton', 'ton', 'ton', '½ ton']),
        piano: { de: 'Do3', a: 'Mi4', illuminer: ['Mi3', 'Fa3', 'Si3', 'Do4'], etiquettes: true },
        ecoute: { notes: DO_MAJEUR },
      },
      {
        id: 'sol-majeur',
        titre: 'Partir de Sol',
        texte: 'Partons de Sol3 en gardant le même modèle. Pour avoir un demi-ton entre la 7e et la 8e note, il faut un **Fa♯** : la gamme de **Sol majeur** a donc un dièse.',
        portee: { layout: 'sol', notes: ['Sol3', 'La3', 'Si3', 'Do4', 'Ré4', 'Mi4', 'Fa♯4', 'Sol4'].map((note) => (note === 'Fa♯4' ? { note, enAvant: true, etiquette: 'Fa♯' } : { note })) },
        piano: { de: 'Fa3', a: 'Si4', illuminer: ['Sol3', 'La3', 'Si3', 'Do4', 'Ré4', 'Mi4', 'Fa♯4', 'Sol4'], etiquettes: true },
        ecoute: { notes: ['Sol3', 'La3', 'Si3', 'Do4', 'Ré4', 'Mi4', 'Fa♯4', 'Sol4'] },
      },
      {
        id: 'defi-do',
        portee: suite(DO_MAJEUR),
        defi: {
          consigne: 'Joue la gamme de **Do majeur**, de Do3 à Do4.',
          mode: 'suite', attendu: DO_MAJEUR, piano: { de: 'Do3', a: 'Mi4' },
          explication: 'Huit touches blanches à la suite : Do, Ré, Mi, Fa, Sol, La, Si, Do.',
        },
      },
      {
        id: 'defi-sol',
        portee: { layout: 'sol', notes: ['Sol3', 'La3', 'Si3', 'Do4', 'Ré4', 'Mi4', 'Fa♯4', 'Sol4'].map((note) => ({ note })) },
        defi: {
          consigne: 'Joue la gamme de **Sol majeur**, de Sol3 à Sol4, sans oublier le Fa♯.',
          mode: 'suite', attendu: ['Sol3', 'La3', 'Si3', 'Do4', 'Ré4', 'Mi4', 'Fa♯4', 'Sol4'], piano: { de: 'Fa3', a: 'Si4' },
          explication: 'Sol, La, Si, Do, Ré, Mi, Fa♯, Sol : la touche noire Fa♯ remplace le Fa.',
        },
      },
      {
        id: 'fa-majeur',
        titre: 'Avec un bémol : Fa majeur',
        texte: 'Depuis Fa3, le modèle demande un demi-ton entre la 3e et la 4e note : c’est un **Si♭**. Chaque gamme majeure a ainsi ses propres altérations.',
        portee: { layout: 'sol', notes: ['Fa3', 'Sol3', 'La3', 'Si♭3', 'Do4', 'Ré4', 'Mi4', 'Fa4'].map((note) => (note === 'Si♭3' ? { note, enAvant: true, etiquette: 'Si♭' } : { note })) },
        piano: { de: 'Do3', a: 'Si4', illuminer: ['Fa3', 'Sol3', 'La3', 'Si♭3', 'Do4', 'Ré4', 'Mi4', 'Fa4'], etiquettes: true },
        ecoute: { notes: ['Fa3', 'Sol3', 'La3', 'Si♭3', 'Do4', 'Ré4', 'Mi4', 'Fa4'] },
      },
      {
        id: 'degres',
        titre: 'Les degrés',
        texte: 'Chaque note de la gamme est un **degré**, numéroté en chiffres romains. Le degré I est la **tonique**, le V la **dominante**, et le VII la **sensible** : elle attire l’oreille vers la tonique.',
        portee: suite(DO_MAJEUR, {}, ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'I']),
        ecoute: { notes: DO_MAJEUR },
      },
      {
        id: 'qcm-re',
        qcm: {
          question: 'Quelles altérations faut-il pour la gamme de Ré majeur ?',
          choix: ['Fa♯ et Do♯', 'Si♭ seulement', 'aucune', 'Fa♯ seulement'],
          correct: 0,
          explication: 'Avec le modèle ton, ton, demi-ton… à partir de Ré : Ré, Mi, Fa♯, Sol, La, Si, Do♯, Ré.',
        },
      },
    ],
    serie: {
      generateurs: [
        { id: 'jouer-gamme', params: { toniques: ['Do3', 'Sol3', 'Fa3', 'Ré3'], mode: 'majeure' }, poids: 3 },
        { id: 'ton', poids: 1 },
        { id: 'demi-ton', poids: 1 },
      ],
      nombre: 7,
    },
    savoirPlus: [
      {
        titre: 'Do, une biche…',
        texte: 'Dans la comédie musicale *La Mélodie du bonheur*, la gouvernante Maria apprend aux enfants à chanter la gamme majeure, note après note, dans la chanson « Do-Ré-Mi ».',
        source: 'Richard Rodgers et Oscar Hammerstein II, *The Sound of Music* (Broadway, 1959) ; Wikipédia, article « Do-Re-Mi ».',
      },
    ],
  },
  {
    id: '3.3',
    niveau: 3,
    titre: 'Armure et tonalité',
    resume: 'Écrire les altérations une fois pour toutes, et reconnaître la tonalité.',
    ecrans: [
      {
        id: 'idee',
        titre: 'Une fois pour toutes',
        texte: 'Plutôt que d’écrire le dièse devant chaque Fa, on le place une seule fois, juste après la clé. C’est l’**armure** : elle vaut pour toutes les notes de ce nom, à toutes les octaves.',
        portee: { layout: 'sol', armure: 1, notes: [{ note: 'Sol3' }, { note: 'Fa3', etiquette: 'Fa♯', enAvant: true }, { note: 'Fa4', etiquette: 'Fa♯ aussi', enAvant: true }, { note: 'Sol4' }] },
        ecoute: { notes: ['Sol3', 'Fa♯3', 'Fa♯4', 'Sol4'] },
      },
      {
        id: 'ordre-dieses',
        titre: 'L’ordre des dièses',
        texte: 'Les dièses de l’armure arrivent toujours dans le même ordre : **Fa, Do, Sol, Ré, La, Mi, Si**. Une armure à deux dièses contient donc Fa♯ et Do♯.',
        portee: { layout: 'sol', armure: 7, notes: [] },
      },
      {
        id: 'ordre-bemols',
        titre: 'L’ordre des bémols',
        texte: 'Les bémols suivent l’ordre inverse : **Si, Mi, La, Ré, Sol, Do, Fa**. Une armure à un bémol ne contient que Si♭.',
        portee: { layout: 'sol', armure: -7, notes: [] },
      },
      {
        id: 'lire',
        titre: 'Lire une armure',
        texte: 'Avec des dièses, la tonalité majeure est un **demi-ton au-dessus du dernier dièse** : ici Do♯, donc **Ré majeur**. Avec des bémols, c’est l’**avant-dernier bémol** qui donne le nom (et un seul bémol, c’est Fa majeur).',
        portee: suite(['Ré3', 'Mi3', 'Fa3', 'Sol3', 'La3', 'Si3', 'Do4', 'Ré4'], { armure: 2 }),
        ecoute: { notes: ['Ré3', 'Mi3', 'Fa♯3', 'Sol3', 'La3', 'Si3', 'Do♯4', 'Ré4'] },
      },
      {
        id: 'qcm-sol',
        portee: { layout: 'sol', armure: 1, notes: [] },
        qcm: {
          question: 'Un seul dièse à l’armure : quelle est la tonalité majeure ?',
          choix: ['Sol majeur', 'Ré majeur', 'Fa majeur'],
          correct: 0,
          explication: 'Le dièse est Fa♯ ; un demi-ton au-dessus, c’est Sol : Sol majeur.',
        },
      },
      {
        id: 'defi-armure',
        portee: { layout: 'sol', armure: 2, notes: [{ note: 'Fa3' }] },
        defi: {
          consigne: 'Joue cette note en respectant l’armure.',
          mode: 'une', attendu: ['Fa♯3'], piano: { de: 'Do3', a: 'Si3' },
          explication: 'L’armure contient Fa♯ : la note posée sur le Fa se joue Fa♯3.',
        },
      },
      {
        id: 'defi-gamme-re',
        portee: suite(['Ré3', 'Mi3', 'Fa3', 'Sol3', 'La3', 'Si3', 'Do4', 'Ré4'], { armure: 2 }),
        defi: {
          consigne: 'Joue cette gamme en respectant l’armure.',
          mode: 'suite', attendu: ['Ré3', 'Mi3', 'Fa♯3', 'Sol3', 'La3', 'Si3', 'Do♯4', 'Ré4'], piano: { de: 'Do3', a: 'Mi4' },
          explication: 'Deux dièses, Fa♯ et Do♯ : c’est la gamme de Ré majeur.',
        },
      },
    ],
    serie: {
      generateurs: [
        { id: 'armure', params: { max: 2 }, poids: 3 },
        { id: 'jouer-gamme', params: { toniques: ['Sol3', 'Ré3', 'Fa3'], mode: 'majeure' }, poids: 1 },
      ],
      nombre: 8,
    },
    savoirPlus: [
      {
        titre: 'Une chaîne de quintes',
        texte: 'L’ordre des dièses n’est pas un hasard : chaque nouveau dièse est une **quinte** au-dessus du précédent (Fa, Do, Sol, Ré…). L’ordre des bémols descend, lui, de quinte en quinte : c’est le fameux **cycle des quintes**.',
        source: 'Adolphe Danhauser, *Théorie de la musique* (1872), chapitre des tonalités ; Wikipédia, article « Cycle des quintes ».',
      },
    ],
  },
  {
    id: '3.4',
    niveau: 3,
    titre: 'La gamme mineure',
    resume: 'La relative mineure, la gamme naturelle et la gamme harmonique.',
    ecrans: [
      {
        id: 'relative',
        titre: 'La relative mineure',
        texte: 'Chaque gamme majeure a une **relative mineure** : les mêmes notes, mais en partant du **6e degré**. La relative de Do majeur est **La mineur**, de La à La sur les touches blanches.',
        portee: suite(LA_MINEUR),
        piano: { de: 'Fa3', a: 'Do5', illuminer: LA_MINEUR, etiquettes: true },
        ecoute: { notes: LA_MINEUR },
      },
      {
        id: 'couleur',
        titre: 'Une couleur plus sombre',
        texte: 'La gamme mineure place ses demi-tons ailleurs : **ton, demi-ton, ton, ton, demi-ton, ton, ton**. Dès la 3e note on l’entend : elle est plus proche de la tonique, et la couleur s’assombrit.',
        portee: { layout: 'sol', barres: [2], notes: [{ note: 'Do3', etiquette: 'majeur' }, { note: 'Ré3' }, { note: 'Mi3', enAvant: true }, { note: 'La3', etiquette: 'mineur' }, { note: 'Si3' }, { note: 'Do4', enAvant: true }] },
        ecoute: { notes: ['Do3', 'Ré3', 'Mi3', 'La3', 'Si3', 'Do4'] },
      },
      {
        id: 'meme-armure',
        titre: 'La même armure',
        texte: 'Une gamme et sa relative partagent la **même armure**. Pour trouver la relative mineure, on descend d’un **ton et demi** depuis la tonique majeure : Sol majeur donne Mi mineur, avec le même Fa♯.',
        portee: suite(['Mi3', 'Fa3', 'Sol3', 'La3', 'Si3', 'Do4', 'Ré4', 'Mi4'], { armure: 1 }),
        ecoute: { notes: ['Mi3', 'Fa♯3', 'Sol3', 'La3', 'Si3', 'Do4', 'Ré4', 'Mi4'] },
      },
      {
        id: 'harmonique',
        titre: 'La mineure harmonique',
        texte: 'Dans la mineure **naturelle**, la 7e note est à un ton de la tonique et n’attire pas vers elle. On la monte d’un demi-ton pour en faire une **sensible** : c’est la gamme mineure **harmonique**, avec Sol♯ en La mineur.',
        portee: { layout: 'sol', notes: ['La3', 'Si3', 'Do4', 'Ré4', 'Mi4', 'Fa4', 'Sol♯4', 'La4'].map((note) => (note === 'Sol♯4' ? { note, enAvant: true, etiquette: 'sensible' } : { note })) },
        piano: { de: 'Fa3', a: 'Do5', illuminer: ['Sol4', 'Sol♯4'], etiquettes: true },
        ecoute: { notes: ['La3', 'Si3', 'Do4', 'Ré4', 'Mi4', 'Fa4', 'Sol♯4', 'La4'] },
      },
      {
        id: 'defi-la',
        portee: suite(LA_MINEUR),
        defi: {
          consigne: 'Joue la gamme de **La mineur naturelle**, de La3 à La4.',
          mode: 'suite', attendu: LA_MINEUR, piano: { de: 'Fa3', a: 'Do5' },
          explication: 'Les touches blanches de La à La : La, Si, Do, Ré, Mi, Fa, Sol, La.',
        },
      },
      {
        id: 'defi-la-harmonique',
        portee: suite(['La3', 'Si3', 'Do4', 'Ré4', 'Mi4', 'Fa4', 'Sol♯4', 'La4']),
        defi: {
          consigne: 'Et maintenant la **mineure harmonique** : la même gamme, avec Sol♯.',
          mode: 'suite', attendu: ['La3', 'Si3', 'Do4', 'Ré4', 'Mi4', 'Fa4', 'Sol♯4', 'La4'], piano: { de: 'Fa3', a: 'Do5' },
          explication: 'La, Si, Do, Ré, Mi, Fa, Sol♯, La : la touche noire Sol♯ mène vers La.',
        },
      },
      {
        id: 'qcm-relative',
        qcm: {
          question: 'Quelle est la relative mineure de Fa majeur ?',
          choix: ['Ré mineur', 'La mineur', 'Sol mineur', 'Mi mineur'],
          correct: 0,
          explication: 'Un ton et demi sous Fa, on trouve Ré : Ré mineur partage le Si♭ de Fa majeur.',
        },
      },
    ],
    serie: {
      generateurs: [
        { id: 'relative', poids: 2 },
        { id: 'jouer-gamme', params: { toniques: ['La3', 'Mi3', 'Ré3'], mode: 'mineure-naturelle' }, poids: 1 },
        { id: 'jouer-gamme', params: { toniques: ['La3', 'Mi3'], mode: 'mineure-harmonique' }, poids: 1 },
        { id: 'armure', params: { max: 2, mineur: true }, poids: 1 },
      ],
      nombre: 8,
    },
    savoirPlus: [
      {
        titre: 'Des chefs-d’œuvre en mineur',
        texte: 'La célèbre **Cinquième symphonie** de Beethoven, avec ses quatre notes du destin, est en **do mineur**. Le **Requiem** de Mozart, sa dernière œuvre, est en **ré mineur**.',
        source: 'Ludwig van Beethoven, Symphonie n° 5 en do mineur, op. 67 (1808) ; Wolfgang Amadeus Mozart, Requiem en ré mineur, K. 626 (1791).',
      },
    ],
  },
];
