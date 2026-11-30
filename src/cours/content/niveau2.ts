import type { Lesson } from '../types';

export const NIVEAU_2: Lesson[] = [
  {
    id: '2.1',
    niveau: 2,
    titre: 'Dièse, bémol, bécarre',
    resume: 'Monter, descendre et revenir : les altérations au piano.',
    ecrans: [
      {
        id: 'diese',
        titre: 'Le dièse ♯',
        texte: 'Le **dièse** monte une note d’un **demi-ton** : au piano, on prend la touche juste à droite. Fa♯3 est la touche noire entre Fa3 et Sol3.',
        portee: { layout: 'sol', notes: [{ note: 'Fa3', etiquette: 'Fa' }, { note: 'Fa♯3', etiquette: 'Fa♯', enAvant: true }] },
        piano: { de: 'Do3', a: 'Si3', illuminer: ['Fa3', 'Fa♯3'], etiquettes: true },
        ecoute: { notes: ['Fa3', 'Fa♯3'] },
      },
      {
        id: 'bemol',
        titre: 'Le bémol ♭',
        texte: 'Le **bémol** descend une note d’un demi-ton : on prend la touche juste à gauche. Si♭3 est la touche noire entre La3 et Si3.',
        portee: { layout: 'sol', notes: [{ note: 'Si3', etiquette: 'Si' }, { note: 'Si♭3', etiquette: 'Si♭', enAvant: true }] },
        piano: { de: 'Do3', a: 'Si3', illuminer: ['Si3', 'Si♭3'], etiquettes: true },
        ecoute: { notes: ['Si3', 'Si♭3'] },
      },
      {
        id: 'defi-fa-diese',
        portee: { layout: 'sol', notes: [{ note: 'Fa♯3' }] },
        defi: {
          consigne: 'Joue cette note altérée.',
          mode: 'une', attendu: ['Fa♯3'], piano: { de: 'Do3', a: 'Si4' },
          explication: 'Fa♯3 : la touche noire juste à droite de Fa3.',
        },
      },
      {
        id: 'defi-si-bemol',
        portee: { layout: 'sol', notes: [{ note: 'Si♭3' }] },
        defi: {
          consigne: 'Et celle-ci ?',
          mode: 'une', attendu: ['Si♭3'], piano: { de: 'Do3', a: 'Si4' },
          explication: 'Si♭3 : la touche noire juste à gauche de Si3.',
        },
      },
      {
        id: 'becarre',
        titre: 'Le bécarre ♮',
        texte: 'Le **bécarre** annule un dièse ou un bémol : la note redevient **naturelle**, sur la touche blanche.',
        piano: { de: 'Do3', a: 'Si3', illuminer: ['Fa3'], etiquettes: true },
        ecoute: { notes: ['Fa♯3', 'Fa3'] },
      },
      {
        id: 'toute-la-mesure',
        titre: 'Valable toute la mesure',
        texte: 'Une altération vaut pour **toute la mesure**, pour la même note à la même hauteur. Après la barre de mesure, elle disparaît.',
        portee: {
          layout: 'sol', chiffrage: '4/4', barres: [3],
          notes: [
            { note: 'Fa♯3', duree: 'noire', etiquette: 'Fa♯' }, { note: 'Fa3', duree: 'noire', etiquette: 'encore Fa♯', enAvant: true },
            { note: 'Sol3', duree: 'noire' }, { note: 'La3', duree: 'noire' }, { note: 'Fa3', duree: 'noire', etiquette: 'Fa' },
          ],
        },
        ecoute: { notes: ['Fa♯3', 'Fa♯3', 'Sol3', 'La3', 'Fa3'] },
      },
      {
        id: 'qcm-bemol',
        qcm: {
          question: 'Que fait le bémol ?',
          choix: ['il monte la note d’un demi-ton', 'il descend la note d’un demi-ton', 'il annule une altération'],
          correct: 1,
          explication: 'Le bémol descend d’un demi-ton ; le dièse monte ; le bécarre annule.',
        },
      },
    ],
    serie: {
      generateurs: [
        { id: 'jouer-alteration', params: { layout: 'sol', de: 'Do3', a: 'Si4' }, poids: 2 },
        { id: 'jouer-alteration', params: { layout: 'fa', de: 'Do2', a: 'Si2' }, poids: 1 },
      ],
    },
    savoirPlus: [
      {
        titre: 'Le b rond et le b carré',
        texte: 'Au Moyen Âge, la note Si pouvait se chanter plus basse ou plus haute. On écrivait un **b rond** (« b mol », c’est-à-dire doux) pour le Si abaissé et un **b carré** (« b dur ») pour le Si naturel. Le b rond est devenu notre **bémol** et le b carré notre **bécarre** ; le **dièse**, lui, tire son nom du grec *diesis*.',
        source: 'Grove Music Online, art. « Accidental » et « B » ; A. Danhauser, Théorie de la musique.',
      },
    ],
  },
  {
    id: '2.2',
    niveau: 2,
    titre: 'Tons et demi-tons',
    resume: 'Mesurer les écarts entre les notes, touche par touche.',
    ecrans: [
      {
        id: 'demi-ton',
        titre: 'Le demi-ton',
        texte: 'Le **demi-ton** est le plus petit écart du piano : deux touches **voisines**, blanches ou noires. Do3 et Do♯3 sont à un demi-ton.',
        piano: { de: 'Do3', a: 'Si3', illuminer: ['Do3', 'Do♯3'], etiquettes: true },
        ecoute: { notes: ['Do3', 'Do♯3'] },
      },
      {
        id: 'mi-fa-si-do',
        titre: 'Mi-Fa et Si-Do',
        texte: 'Entre **Mi et Fa**, et entre **Si et Do**, il n’y a pas de touche noire. Ces notes sont donc déjà à un demi-ton l’une de l’autre.',
        piano: { de: 'Do3', a: 'Do4', illuminer: ['Mi3', 'Fa3', 'Si3', 'Do4'], etiquettes: true },
        ecoute: { notes: ['Mi3', 'Fa3', 'Si3', 'Do4'] },
      },
      {
        id: 'defi-demi-ton',
        defi: {
          consigne: 'Joue un **demi-ton au-dessus de Mi3**.',
          mode: 'une', attendu: ['Fa3'], piano: { de: 'Do3', a: 'Si4' },
          explication: 'Fa3 : Mi et Fa sont voisins, sans touche noire entre eux.',
        },
      },
      {
        id: 'ton',
        titre: 'Le ton',
        texte: 'Un **ton** vaut **deux demi-tons**. De Do3 à Ré3, il y a un ton : on saute la touche noire du milieu.',
        piano: { de: 'Do3', a: 'Si3', illuminer: ['Do3', 'Ré3'], etiquettes: true },
        ecoute: { notes: ['Do3', 'Ré3'] },
      },
      {
        id: 'defi-ton',
        defi: {
          consigne: 'Joue un **ton au-dessus de Do3**.',
          mode: 'une', attendu: ['Ré3'], piano: { de: 'Do3', a: 'Si4' },
          explication: 'Ré3 : deux demi-tons au-dessus de Do3.',
        },
      },
      {
        id: 'enharmonie',
        titre: 'Deux noms, une touche',
        texte: 'Do♯ et Ré♭ sont **la même touche** : on dit que ce sont des notes **enharmoniques**. Le nom choisi dépend du contexte musical.',
        piano: { de: 'Do3', a: 'Si3', illuminer: ['Do♯3'], etiquettes: true },
        ecoute: { notes: ['Do♯3'] },
      },
      {
        id: 'defi-enharmonie',
        defi: {
          consigne: 'Joue **Do♯3**, puis **Ré♭3**.',
          mode: 'suite', attendu: ['Do♯3', 'Ré♭3'], piano: { de: 'Do3', a: 'Si4' },
          explication: 'C’est la même touche, jouée deux fois !',
        },
      },
      {
        id: 'qcm-ton',
        qcm: {
          question: 'Combien de demi-tons dans un ton ?',
          choix: ['1', '2', '3'],
          correct: 1,
          explication: 'Un ton = deux demi-tons.',
        },
      },
    ],
    serie: {
      generateurs: [
        { id: 'demi-ton', poids: 2 },
        { id: 'ton', poids: 2 },
        { id: 'enharmonie', poids: 1 },
      ],
    },
    savoirPlus: [
      {
        titre: 'Douze demi-tons égaux',
        texte: 'Sur le piano, l’octave est partagée en **12 demi-tons égaux** : c’est le **tempérament égal**. Grâce à lui, Do♯ et Ré♭ sont exactement le même son, et l’on peut jouer dans toutes les tonalités. Bach a célébré cette liberté avec *Le Clavier bien tempéré*, qui parcourt les 24 tonalités ; le tempérament qu’il utilisait n’était peut-être pas tout à fait égal, et la question est encore débattue.',
        source: 'Grove Music Online, art. « Temperaments » et « Das wohltemperirte Clavier ».',
      },
    ],
  },
  {
    id: '2.3',
    niveau: 2,
    titre: 'Les mesures simples',
    resume: 'Barres de mesure, chiffrages 2/4, 3/4 et 4/4.',
    ecrans: [
      {
        id: 'mesure',
        titre: 'La mesure',
        texte: 'La musique se découpe en **mesures**, séparées par des **barres de mesure**. Chaque mesure contient le même nombre de temps.',
        portee: {
          layout: 'sol', chiffrage: '4/4', barres: [3, 5],
          notes: ['noire', 'noire', 'noire', 'noire', 'blanche', 'blanche'].map((d) => ({ note: 'Si3', duree: d })),
        },
        ecoute: { rythme: ['noire', 'noire', 'noire', 'noire', 'blanche', 'blanche'] },
      },
      {
        id: 'chiffrage',
        titre: 'Le chiffrage',
        texte: 'Au début, deux chiffres : celui du **haut** donne le nombre de temps, celui du **bas** l’unité. Le 4 du bas veut dire : un temps = une **noire**.',
        portee: { layout: 'sol', chiffrage: '3/4', barres: [2], notes: [{ note: 'Si3', duree: 'noire', etiquette: '1' }, { note: 'Si3', duree: 'noire', etiquette: '2' }, { note: 'Si3', duree: 'noire', etiquette: '3' }] },
      },
      {
        id: 'deux-temps',
        titre: 'À 2 temps',
        texte: 'En **2/4**, chaque mesure compte deux noires, comme une marche : un-deux, un-deux.',
        portee: { layout: 'sol', chiffrage: '2/4', barres: [1, 2], notes: [{ note: 'Sol3', duree: 'noire' }, { note: 'Si3', duree: 'noire' }, { note: 'Ré4', duree: 'blanche' }] },
        ecoute: { rythme: ['noire', 'noire', 'blanche'] },
      },
      {
        id: 'trois-temps',
        titre: 'À 3 temps',
        texte: 'En **3/4**, trois temps par mesure : c’est la mesure de la **valse**. Écoute le balancement : UN-deux-trois.',
        portee: { layout: 'sol', chiffrage: '3/4', barres: [2, 4], notes: [{ note: 'Do3', duree: 'noire' }, { note: 'Mi3', duree: 'noire' }, { note: 'Sol3', duree: 'noire' }, { note: 'Do4', duree: 'blanche' }, { note: 'Sol3', duree: 'noire' }] },
        ecoute: { rythme: ['noire', 'noire', 'noire', 'blanche', 'noire'] },
      },
      {
        id: 'quatre-temps',
        titre: 'À 4 temps',
        texte: 'En **4/4**, quatre temps par mesure : c’est la plus courante. Le 1er temps de chaque mesure est le **temps fort**.',
        portee: { layout: 'sol', chiffrage: '4/4', barres: [2, 3], notes: [{ note: 'Mi3', duree: 'noire', etiquette: 'fort' }, { note: 'Sol3', duree: 'noire' }, { note: 'Si3', duree: 'blanche' }, { note: 'Do4', duree: 'ronde', etiquette: 'fort' }] },
        ecoute: { rythme: ['noire', 'noire', 'blanche', 'ronde'] },
      },
      {
        id: 'remplir',
        titre: 'Remplir une mesure',
        texte: 'Dans une mesure, la somme des durées doit égaler le nombre de temps. En 3/4, une blanche (2 temps) et une noire (1 temps) font bien **3 temps**.',
        portee: { layout: 'sol', chiffrage: '3/4', barres: [1], notes: [{ note: 'Si3', duree: 'blanche', etiquette: '2' }, { note: 'Si3', duree: 'noire', etiquette: '+ 1 = 3' }] },
      },
      {
        id: 'qcm-34',
        qcm: {
          question: 'Combien de noires dans une mesure à 3/4 ?',
          choix: ['2', '3', '4'],
          correct: 1,
          explication: 'Le chiffre du haut, 3, donne trois temps d’une noire.',
        },
      },
      {
        id: 'qcm-manque',
        qcm: {
          question: 'En 4/4, une blanche et une noire sont déjà écrites. Que manque-t-il ?',
          choix: ['une noire', 'une blanche', 'une ronde'],
          correct: 0,
          explication: '2 + 1 = 3 temps : il manque 1 temps, donc une noire.',
        },
      },
    ],
    serie: {
      generateurs: [
        { id: 'mesure-temps', poids: 2 },
        { id: 'figure-duree', poids: 1 },
      ],
    },
    savoirPlus: [
      {
        titre: 'Une invention tardive',
        texte: 'Les barres de mesure n’ont pas toujours existé. Dans la musique de la Renaissance, les parties chantées étaient souvent écrites sans elles. Elles ne se généralisent qu’au **XVIIe siècle**.',
        source: 'Grove Music Online, art. « Barline ».',
      },
    ],
  },
  {
    id: '2.4',
    niveau: 2,
    titre: 'Point et liaison',
    resume: 'Allonger une note : le point d’augmentation et la liaison de durée.',
    ecrans: [
      {
        id: 'point',
        titre: 'Le point',
        texte: 'Un **point** après une note ajoute **la moitié** de sa valeur. Une blanche pointée = 2 + 1 = **3 temps**.',
        portee: { layout: 'sol', notes: [{ note: 'Si3', duree: 'blanche', etiquette: '2 temps' }, { note: 'Si3', duree: 'blanche.', etiquette: '3 temps', enAvant: true }] },
        ecoute: { rythme: ['blanche', 'blanche.'] },
      },
      {
        id: 'noire-pointee',
        titre: 'La noire pointée',
        texte: 'Une noire pointée dure 1 temps et demi. Souvent, une croche la suit pour compléter le 2e temps.',
        portee: { layout: 'sol', chiffrage: '2/4', barres: [1, 3], notes: [{ note: 'Si3', duree: 'noire.', etiquette: '1 ½' }, { note: 'Si3', duree: 'croche', etiquette: '½' }, { note: 'Si3', duree: 'noire.' }, { note: 'Si3', duree: 'croche' }] },
        ecoute: { rythme: ['noire.', 'croche', 'noire.', 'croche'] },
      },
      {
        id: 'liaison',
        titre: 'La liaison de durée',
        texte: 'Une **liaison** relie deux notes de **même hauteur** : on joue la première et on la tient pendant la durée des deux. Blanche liée à noire = **3 temps**.',
        portee: { layout: 'sol', notes: [{ note: 'Sol3', duree: 'blanche' }, { note: 'Sol3', duree: 'noire' }], liaisons: [[0, 1]] },
        ecoute: { rythme: ['blanche.'] },
      },
      {
        id: 'barre',
        titre: 'Par-dessus la barre',
        texte: 'La liaison permet de prolonger une note **par-dessus la barre de mesure**, ce que le point ne peut pas faire.',
        portee: {
          layout: 'sol', chiffrage: '4/4', barres: [3, 5], liaisons: [[3, 4]],
          notes: [
            { note: 'Si3', duree: 'noire' }, { note: 'Si3', duree: 'noire' }, { note: 'Si3', duree: 'noire' },
            { note: 'Sol3', duree: 'noire', enAvant: true }, { note: 'Sol3', duree: 'blanche', enAvant: true }, { note: 'Si3', duree: 'blanche' },
          ],
        },
        ecoute: { rythme: ['noire', 'noire', 'noire', 'blanche.', 'blanche'] },
      },
      {
        id: 'legato',
        titre: 'Liaison ou legato ?',
        texte: 'Attention : une courbe entre deux notes de **hauteurs différentes** n’est pas une liaison de durée. C’est une liaison d’expression : on joue les notes bien liées, sans les tenir plus longtemps.',
        portee: { layout: 'sol', notes: [{ note: 'Mi3', duree: 'noire' }, { note: 'Sol3', duree: 'noire' }], liaisons: [[0, 1]] },
        ecoute: { notes: ['Mi3', 'Sol3'] },
      },
      {
        id: 'qcm-blanche-pointee',
        qcm: {
          question: 'Combien de temps dure une blanche pointée ?',
          choix: ['2 temps', '3 temps', '4 temps'],
          correct: 1,
          explication: 'Le point ajoute la moitié : 2 + 1 = 3 temps.',
        },
      },
      {
        id: 'qcm-liaison',
        qcm: {
          question: 'Une noire liée à une autre noire de même hauteur dure…',
          choix: ['1 temps', '2 temps', '3 temps'],
          correct: 1,
          explication: 'La liaison additionne les durées : 1 + 1 = 2 temps, joués d’un seul coup.',
        },
      },
    ],
    serie: {
      generateurs: [
        { id: 'point-liaison', poids: 2 },
        { id: 'figure-duree', params: { pointees: true }, poids: 1 },
        { id: 'mesure-temps', params: { pointees: true }, poids: 1 },
      ],
    },
    savoirPlus: [
      {
        titre: 'Un point très ancien',
        texte: 'Le point qui allonge une note existait déjà dans la **notation mesurée** du Moyen Âge. On l’appelait le *punctus additionis*, le « point d’addition ».',
        source: 'W. Apel, The Notation of Polyphonic Music 900–1600 ; Grove Music Online, art. « Dot ».',
      },
      {
        titre: 'Le double point',
        texte: 'Il existe aussi le **double point** : le second point ajoute encore la moitié du premier. Une noire doublement pointée vaut 1 + ½ + ¼ de temps. Leopold Mozart, le père de Wolfgang, en recommandait l’usage dans sa méthode de violon publiée en 1756.',
        source: 'L. Mozart, Versuch einer gründlichen Violinschule (1756) ; Grove Music Online, art. « Dot ».',
      },
    ],
  },
];
