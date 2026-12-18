import type { Morceau } from '../morceaux/types';
import type { Chantier, NiveauChantier } from './types';

/**
 * Chantier « Menuet en sol » (BWV Anh. 114, Petit livre d'Anna Magdalena Bach, 1725 ; aujourd'hui attribué à
 * Christian Petzold). Œuvre du domaine public : la partition complète est écrite ici, rien à importer.
 *
 * Source : Mutopia Project n° 75 (Allen Garvin, d'après l'édition Bach-Gesellschaft, licence CC0), fichier LilyPond
 * « anna-magdalena-04.ly » lu note à note (mode relatif résolu à la main ; la première partie est aussi celle,
 * déjà vérifiée, de la réserve de morceaux).
 *
 * Forme : deux parties répétées (A A B B) de 16 mesures, à 3/4.
 * A : phrase 1 m1–8 (s'arrête sur La, suspendue), phrase 2 m9–16 (conclut sur Sol).
 * B : phrase 3 m17–24 (part vers ré majeur : Do♯), phrase 4 m25–32 (revient en sol).
 */

const MD =
  // A
  'Ré4:n Sol3:c La3 Si3 Do4 | Ré4:n Sol3 Sol3 | Mi4:n Do4:c Ré4 Mi4 Fa♯4 | Sol4:n Sol3 Sol3 | '
  + 'Do4:n Ré4:c Do4 Si3 La3 | Si3:n Do4:c Si3 La3 Sol3 | Fa♯3:n Sol3:c La3 Si3 Sol3 | La3:b. | '
  + 'Ré4:n Sol3:c La3 Si3 Do4 | Ré4:n Sol3 Sol3 | Mi4:n Do4:c Ré4 Mi4 Fa♯4 | Sol4:n Sol3 Sol3 | '
  + 'Do4:n Ré4:c Do4 Si3 La3 | Si3:n Do4:c Si3 La3 Sol3 | La3:n Si3:c La3 Sol3 Fa♯3 | Sol3:b. | '
  // B
  + 'Si4:n Sol4:c La4 Si4 Sol4 | La4:n Ré4:c Mi4 Fa♯4 Ré4 | Sol4:n Mi4:c Fa♯4 Sol4 Ré4 | Do♯4:n Si3:c Do♯4 La3:n | '
  + 'La3:c Si3 Do♯4 Ré4 Mi4 Fa♯4 | Sol4:n Fa♯4 Mi4 | Fa♯4:n La3 Do♯4 | Ré4:b. | '
  + 'Ré4:n Sol3:c Fa♯3 Sol3:n | Mi4:n Sol3:c Fa♯3 Sol3:n | Ré4:n Do4 Si3 | La3:c Sol3 Fa♯3 Sol3 La3:n | '
  + 'Ré3:c Mi3 Fa♯3 Sol3 La3 Si3 | Do4:n Si3 La3 | Si3:c Ré4 Sol3:n Fa♯3 | Sol3+Ré3+Si2:b.';

const MG =
  // A
  'Sol2+Si2+Ré3:b La2:n | Si2:b. | Do3:b. | Si2:b. | '
  + 'La2:b. | Sol2:b. | Ré3:n Si2 Sol2 | Ré3:n Ré2:c Do3 Si2 La2 | '
  + 'Si2:b La2:n | Sol2:n Si2 Sol2 | Do3:b. | Si2:n Do3:c Si2 La2 Sol2 | '
  + 'La2:b Fa♯2:n | Sol2:b Si2:n | Do3:n Ré3 Ré2 | Sol2:b Sol1:n | '
  // B
  + 'Sol2:b. | Fa♯2:b. | Mi2:n Sol2 Mi2 | La2:b La1:n | '
  + 'La2:b. | Si2:n Ré3 Do♯3 | Ré3:n Fa♯2 La2 | Ré3:n Ré2 Do3 | '
  + 'Si2:n Si2+Ré3:b | Do3:n Do3+Mi3:b | Si2:n La2 Sol2 | Ré3:b -:n | '
  + 'Ré2:b Ré2+Fa♯2:n | Mi2:n Sol2 Fa♯2 | Sol2:n Si1 Ré2 | Sol2:n Ré2 Sol1';

const MENUET: Morceau = {
  id: 'chantier-menuet-en-sol',
  titre: 'Menuet en sol',
  compositeur: 'Christian Petzold (longtemps attribué à J.-S. Bach)',
  epoque: 'vers 1725 — Petit livre d’Anna Magdalena Bach, BWV Anh. 114',
  niveau: 3,
  chiffrage: '3/4',
  tempo: 110,
  presentation: 'Le menuet complet : deux parties de 16 mesures, chacune jouée deux fois.',
  source: 'Mutopia Project (Allen Garvin, d’après l’édition Bach-Gesellschaft ; domaine public), lu note à note.',
  adaptation: 'Les ornements (pincés, appoggiature) ne sont pas écrits : un niveau les explique. Aux mesures 25, 26 et 29, la main gauche à deux voix est écrite en accords. Les reprises ne sont pas écrites.',
  mainDroite: MD,
  mainGauche: MG,
  accompagnement: 'Main gauche originale.',
  rechercheYoutube: 'Minuet in G major BWV Anh 114 piano',
};

type N = Omit<NiveauChantier, 'numero'>;

const NIVEAUX: N[] = [
  {
    titre: 'Découverte : une danse à trois temps',
    objectif: 'Écouter le menuet, sentir sa danse à trois temps et repérer ses quatre phrases, avant de jouer.',
    nouveau: [
      'La forme A A B B : deux parties de 16 mesures, chacune jouée deux fois',
      'Quatre phrases de 8 mesures : 1 (m1–8), 2 (m9–16), 3 (m17–24), 4 (m25–32)',
      'Sol majeur : un dièse, Fa♯',
    ],
    echauffement: [
      'Frappez dans vos mains « UN-deux-trois », en appuyant le premier temps, pendant toute une écoute.',
      'Gamme de sol majeur, main droite puis main gauche, une octave (le pouce passe après le Si).',
    ],
    etapes: [
      'Écoutez une interprétation au piano (bouton « Écouter » ci-dessous ou liens du chantier).',
      'Écoutez la partition de la séance en suivant les mesures : repérez le début de chaque phrase.',
      'Chantez la mélodie de la première phrase : « Ré – sol-la-si-do – Ré – sol – sol ».',
    ],
    conseils: ['Un menuet se danse : pensez à des pas élégants et légers, pas à une marche.'],
    pieges: ['Compter « 1-2-3-4 » par habitude : ici chaque mesure n’a que trois temps.'],
    saviezVous: 'Ce menuet figure dans le second « petit livre » que Bach offrit à sa femme Anna Magdalena, commencé en 1725 : il y porte le n° 4, à la page 44.',
    passage: null,
    depart: { mains: 'droite', mode: 'attente', tempoPct: 60 },
    critere: null,
  },
  // —— Partie A, phrase 1 (m1–8)
  {
    titre: 'Phrase 1 — la main droite',
    objectif: 'Jouer la première phrase (mesures 1 à 8), main droite seule.',
    nouveau: ['La noire suivie de quatre croches (mesure 1), puis les noires répétées (mesure 2)', 'Le Fa♯ de la mesure 3', 'La blanche pointée de la mesure 8, qui suspend la phrase'],
    echauffement: ['Main droite, pouce sur Sol3 : Sol – La – Si – Do – Ré, puis retour, en croches régulières.'],
    etapes: [
      'Mesures 1 à 4 en mode « Attente », en cherchant un doigté stable (5 sur le Ré, 1 sur le Sol).',
      'Mesures 5 à 8 en mode « Attente » : les croches descendent.',
      'Mesures 1 à 8 en mode « Rythme » à 60 %, puis 70 %.',
    ],
    conseils: ['Le Ré de chaque début de mesure est un peu plus appuyé : c’est le premier temps de la danse.'],
    pieges: ['Accélérer dans les croches : elles ont exactement la moitié d’une noire.'],
    saviezVous: 'Pendant plus de deux siècles, ce menuet a été joué comme une œuvre de Bach. C’est seulement dans les années 1970 que le musicologue Hans-Joachim Schulze a montré qu’il était de Christian Petzold, organiste à Dresde.',
    passage: { de: 1, a: 8 },
    depart: { mains: 'droite', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'droite' },
  },
  {
    titre: 'Phrase 1 — la main gauche',
    objectif: 'Jouer la basse de la première phrase (mesures 1 à 8), main gauche seule.',
    nouveau: ['L’accord de sol (Sol – Si – Ré) de la mesure 1', 'Les blanches pointées qui tiennent toute la mesure', 'Les mesures 7 et 8 : la basse se met à bouger'],
    echauffement: ['Main gauche : plaquez l’accord Sol2 – Si2 – Ré3 (doigté 5 – 3 – 1), quatre fois, puis la gamme de sol descendante.'],
    etapes: [
      'Mesures 1 à 6 en mode « Attente » : tenez chaque blanche pointée trois temps entiers.',
      'Mesures 7 et 8 en mode « Attente » : la noire et les croches.',
      'Mesures 1 à 8 en mode « Rythme » à 60 %, puis 70 %.',
    ],
    conseils: ['Comptez à voix haute « 1-2-3 » sur chaque blanche pointée : c’est la note la plus souvent écourtée.'],
    pieges: ['Lâcher la blanche pointée trop tôt pour préparer la suivante.'],
    saviezVous: 'La basse descend presque toujours pas à pas : Si, Do, Si, La, Sol… On appelle cela une marche conjointe. Elle donne au menuet sa stabilité tranquille sous la mélodie qui danse.',
    passage: { de: 1, a: 8 },
    depart: { mains: 'gauche', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'gauche' },
  },
  {
    titre: 'Phrase 1 — les deux mains',
    objectif: 'Assembler la première phrase, mesures 1 à 8, mains ensemble.',
    nouveau: ['Des croches à droite pendant que la gauche tient une note longue'],
    echauffement: ['Mesure 1 seule, mains ensemble, en mode « Attente », trois fois.'],
    etapes: [
      'Mesures 1 à 4, mode « Attente », mains ensemble.',
      'Mesures 1 à 8, mode « Rythme » à 60 %, puis 70 %.',
    ],
    conseils: ['Les deux mains ne jouent ensemble que sur les premiers temps : vérifiez-les, le reste suit.'],
    pieges: ['La main gauche qui rejoue sa note sur chaque croche de la droite : elle tient !'],
    saviezVous: 'Le menuet est une danse de cour française, à trois temps, très en vogue à Versailles sous Louis XIV. Au XVIIIᵉ siècle, toute l’Europe le dansait… et le jouait.',
    passage: { de: 1, a: 8 },
    depart: { mains: 'deux', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'deux' },
  },
  // —— Partie A, phrase 2 (m9–16)
  {
    titre: 'Phrase 2 — la main droite',
    objectif: 'Jouer la deuxième phrase (mesures 9 à 16), main droite.',
    nouveau: ['Les mesures 9 à 14 reprennent la phrase 1', 'La fin change : mesures 15 et 16, la phrase se pose sur Sol'],
    echauffement: ['Comparez sur la partition les mesures 7–8 et 15–16 : la première fin reste suspendue, la seconde conclut.'],
    etapes: [
      'Mesures 15 et 16 seules, en mode « Attente ».',
      'Mesures 9 à 16 en mode « Rythme » à 65 %, puis 75 %.',
    ],
    conseils: ['Faites entendre la différence : la mesure 8 interroge, la mesure 16 répond.'],
    pieges: ['Jouer la fin de la phrase 1 (Fa♯ – Sol – La – Si) à la place de La – Si – La – Sol – Fa♯.'],
    saviezVous: 'Une phrase qui finit en suspens puis une phrase semblable qui conclut : en musique, on parle d’« antécédent » et de « conséquent », comme une question et sa réponse.',
    passage: { de: 9, a: 16 },
    depart: { mains: 'droite', mode: 'attente', tempoPct: 65 },
    critere: { mode: 'rythme', tempoPct: 75, precision: 0.9, mains: 'droite' },
  },
  {
    titre: 'Phrase 2 — la main gauche',
    objectif: 'Jouer la basse de la deuxième phrase (mesures 9 à 16), main gauche.',
    nouveau: ['Une basse plus mobile : des noires (mesure 10) et des croches (mesure 12)', 'La cadence : Do – Ré – Ré grave, puis Sol (mesures 15–16)'],
    echauffement: ['Main gauche : Ré3 – Ré2 (saut d’octave), doigté 1 – 5, cinq fois.'],
    etapes: [
      'Mesures 12 à 16 en mode « Attente ».',
      'Mesures 9 à 16 en mode « Rythme » à 65 %, puis 75 %.',
    ],
    conseils: ['La mesure 16 se termine sur un Sol grave : laissez-le sonner, c’est la fin de la première partie.'],
    pieges: ['Le saut d’octave de la mesure 15 : préparez le 5ᵉ doigt pendant la noire précédente.'],
    saviezVous: 'La fin Ré → Sol de la basse (mesures 15–16) s’appelle une cadence parfaite : la dominante (Ré) se résout sur la tonique (Sol). C’est la ponctuation la plus forte de la musique tonale.',
    passage: { de: 9, a: 16 },
    depart: { mains: 'gauche', mode: 'attente', tempoPct: 65 },
    critere: { mode: 'rythme', tempoPct: 75, precision: 0.9, mains: 'gauche' },
  },
  {
    titre: 'Phrase 2 — les deux mains',
    objectif: 'Assembler la deuxième phrase, mesures 9 à 16.',
    nouveau: ['Mesure 12 : croches aux deux mains, mais pas en même temps (la droite joue des noires)'],
    echauffement: ['Mesure 12 seule, mains ensemble, en mode « Attente ».'],
    etapes: [
      'Mesures 9 à 12, mode « Attente », mains ensemble.',
      'Mesures 9 à 16, mode « Rythme » à 65 %, puis 75 %.',
    ],
    conseils: ['Dans les mesures où les deux mains bougent, écoutez surtout la main qui a les croches.'],
    pieges: ['Ralentir à la cadence de la mesure 15 avant d’arriver à la fin.'],
    saviezVous: 'Christian Petzold était organiste de l’église Sainte-Sophie de Dresde depuis 1703. En 1709, il devint aussi compositeur de la chambre et organiste de la cour, et ses tournées le menèrent jusqu’à Paris (1714) et Venise (1716).',
    passage: { de: 9, a: 16 },
    depart: { mains: 'deux', mode: 'attente', tempoPct: 65 },
    critere: { mode: 'rythme', tempoPct: 75, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Toute la partie A',
    objectif: 'Enchaîner les mesures 1 à 16, mains ensemble.',
    nouveau: ['Tenir 16 mesures d’un seul souffle', 'Rejouer la partie : la reprise (le signe ‖: :‖) fait jouer la partie A deux fois'],
    echauffement: ['Mesures 7 à 10 (le passage de la phrase 1 à la phrase 2), mains ensemble.'],
    etapes: ['Mesures 1 à 16, mode « Rythme » à 70 %, puis 80 %.', 'Jouez-la deux fois de suite, comme la reprise le demande.'],
    conseils: ['À la reprise, on peut jouer un peu plus doucement, comme un écho.'],
    pieges: ['S’arrêter à la mesure 8 : elle est suspendue, la phrase continue.'],
    saviezVous: 'Dans le manuscrit de la suite de Petzold, le menuet en sol majeur est suivi d’un second menuet en sol mineur, puis on reprend le premier : majeur, mineur, majeur. C’est pourquoi les deux menuets sont souvent joués ensemble.',
    passage: { de: 1, a: 16 },
    depart: { mains: 'deux', mode: 'rythme', tempoPct: 70 },
    critere: { mode: 'rythme', tempoPct: 80, precision: 0.9, mains: 'deux' },
  },
  // —— Partie B, phrase 3 (m17–24)
  {
    titre: 'Phrase 3 — la main droite',
    objectif: 'Jouer la troisième phrase (mesures 17 à 24), main droite.',
    nouveau: ['Le grand départ dans l’aigu : Si4 (mesure 17)', 'Le Do♯ : la musique part vers ré majeur', 'La montée en croches de la mesure 21 (La – Si – Do♯ – Ré – Mi – Fa♯)'],
    echauffement: ['Gamme de ré majeur, main droite (Fa♯ et Do♯), une octave.'],
    etapes: [
      'Mesures 17 à 20 en mode « Attente » : repérez les Do♯.',
      'Mesures 21 à 24 en mode « Attente » : la montée, puis la descente vers Ré.',
      'Mesures 17 à 24 en mode « Rythme » à 60 %, puis 70 %.',
    ],
    conseils: ['À la mesure 21, gardez la main souple : passage du pouce après le Do♯ (doigté 1-2-3, 1-2-3).'],
    pieges: ['Oublier le dièse du Do : il change tout, c’est lui qui fait entendre ré majeur.'],
    saviezVous: 'Dans un menuet de cette époque, la seconde partie commence presque toujours dans une autre tonalité, souvent celle de la dominante (ici ré majeur), puis revient à la tonalité de départ.',
    passage: { de: 17, a: 24 },
    depart: { mains: 'droite', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'droite' },
  },
  {
    titre: 'Phrase 3 — la main gauche',
    objectif: 'Jouer la basse de la troisième phrase (mesures 17 à 24), main gauche.',
    nouveau: ['La basse descend Sol – Fa♯ – Mi (mesures 17 à 19)', 'Le Do♯ de la main gauche (mesure 22), puis le Do bécarre (mesure 24)'],
    echauffement: ['Main gauche : Sol2 – Fa♯2 – Mi2, en blanches pointées, puis La2 – La1 (saut d’octave).'],
    etapes: [
      'Mesures 17 à 20 en mode « Attente ».',
      'Mesures 21 à 24 en mode « Attente » : le Do♯ puis, à la mesure 24, le Do qui redevient naturel.',
      'Mesures 17 à 24 en mode « Rythme » à 60 %, puis 70 %.',
    ],
    conseils: ['Le Do bécarre de la mesure 24 prépare le retour vers sol majeur : appuyez-le légèrement.'],
    pieges: ['Garder le Do♯ par habitude à la mesure 24.'],
    saviezVous: 'Le bécarre (♮) annule un dièse ou un bémol pour le reste de la mesure. Celui de la mesure 24 est un rappel : il prévient que le Do♯ entendu juste avant n’est plus valable.',
    passage: { de: 17, a: 24 },
    depart: { mains: 'gauche', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'gauche' },
  },
  {
    titre: 'Phrase 3 — les deux mains',
    objectif: 'Assembler la troisième phrase, mesures 17 à 24.',
    nouveau: ['Les mains s’écartent : mélodie dans l’aigu, basse dans le grave'],
    echauffement: ['Mesures 20 et 21, mains ensemble, en mode « Attente ».'],
    etapes: [
      'Mesures 17 à 20, mode « Attente », mains ensemble.',
      'Mesures 17 à 24, mode « Rythme » à 60 %, puis 70 %.',
    ],
    conseils: ['Regardez la partition, pas le clavier : vos mains connaissent déjà leur chemin.'],
    pieges: ['La mesure 20, où la main droite finit par une noire sur le troisième temps : ne la raccourcissez pas.'],
    saviezVous: 'En 1720, Petzold composa la musique de l’inauguration du nouvel orgue Silbermann de Sainte-Sophie. Bach joua lui-même un concert sur cet orgue lors de sa visite à Dresde, en septembre 1725 — l’année où il commença le petit livre d’Anna Magdalena.',
    passage: { de: 17, a: 24 },
    depart: { mains: 'deux', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'deux' },
  },
  // —— Partie B, phrase 4 (m25–32)
  {
    titre: 'Phrase 4 — la main droite',
    objectif: 'Jouer la dernière phrase (mesures 25 à 32), main droite.',
    nouveau: ['Le motif « Ré – sol-fa♯ – sol » (mesures 25 et 26)', 'La gamme montante en croches de la mesure 29 (Ré3 à Si3)', 'La fin sur l’accord de sol (mesure 32)'],
    echauffement: ['Main droite : Ré3 – Mi3 – Fa♯3 – Sol3 – La3 – Si3 – Do4, en croches, avec passage du pouce.'],
    etapes: [
      'Mesures 25 à 28 en mode « Attente ».',
      'Mesures 29 à 32 en mode « Attente ».',
      'Mesures 25 à 32 en mode « Rythme » à 60 %, puis 70 %.',
    ],
    conseils: ['Les mesures 25 et 26 sont un écho : la seconde commence un ton plus haut (Mi au lieu de Ré).'],
    pieges: ['La mesure 31 (Si – Ré puis Sol – Fa♯) : le rythme change, croches puis noires.'],
    saviezVous: 'En 1965, le groupe américain The Toys a fait de cette mélodie une chanson pop, « A Lover’s Concerto », vendue à plus de deux millions d’exemplaires — mais à quatre temps au lieu de trois.',
    passage: { de: 25, a: 32 },
    depart: { mains: 'droite', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'droite' },
  },
  {
    titre: 'Phrase 4 — la main gauche',
    objectif: 'Jouer la basse de la dernière phrase (mesures 25 à 32), main gauche.',
    nouveau: ['Deux notes ensemble (mesures 25, 26 et 29) : la main gauche joue à deux voix', 'La fin : Sol – Ré – Sol grave'],
    echauffement: ['Main gauche : Si2 puis Si2 + Ré3 ensemble (doigté 3 et 1), quatre fois.'],
    etapes: [
      'Mesures 25 à 28 en mode « Attente ».',
      'Mesures 29 à 32 en mode « Attente ».',
      'Mesures 25 à 32 en mode « Rythme » à 60 %, puis 70 %.',
    ],
    conseils: ['Le silence de la mesure 28 (troisième temps) fait respirer la musique : ne le remplissez pas.'],
    pieges: ['Rejouer la note du bas sur le 3ᵉ temps des mesures 25 et 26 : dans cette partition, elle est tenue avec la note du haut.'],
    saviezVous: 'Sur la partition originale, la main gauche des mesures 25, 26 et 29 est écrite à deux voix (une note tenue, l’autre qui entre plus tard). L’application les écrit en accords, plus simples à lire : le son reste très proche.',
    passage: { de: 25, a: 32 },
    depart: { mains: 'gauche', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'gauche' },
  },
  {
    titre: 'Phrase 4 — les deux mains',
    objectif: 'Assembler la dernière phrase, mesures 25 à 32.',
    nouveau: ['Les deux mains à deux voix en même temps (mesures 25–26)', 'Les deux gammes de la mesure 29 : la droite monte pendant que la gauche tient'],
    echauffement: ['Mesure 29 seule, mains ensemble, en mode « Attente ».'],
    etapes: [
      'Mesures 25 à 28, mode « Attente », mains ensemble.',
      'Mesures 25 à 32, mode « Rythme » à 60 %, puis 70 %.',
    ],
    conseils: ['Ralentissez à peine sur les deux dernières mesures : c’est la fin du menuet.'],
    pieges: ['Lâcher l’accord final trop tôt : il vaut trois temps.'],
    saviezVous: 'Le petit livre d’Anna Magdalena de 1725 contient des œuvres de Bach mais aussi de ses contemporains, comme Petzold, François Couperin ou Georg Böhm : c’était un recueil de famille pour jouer et apprendre.',
    passage: { de: 25, a: 32 },
    depart: { mains: 'deux', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Toute la partie B',
    objectif: 'Enchaîner les mesures 17 à 32, mains ensemble.',
    nouveau: ['Le voyage vers ré majeur, puis le retour en sol'],
    echauffement: ['Mesures 23 à 26 (le passage de la phrase 3 à la phrase 4), mains ensemble.'],
    etapes: ['Mesures 17 à 32, mode « Rythme » à 70 %, puis 80 %.', 'Jouez-la deux fois de suite, comme la reprise le demande.'],
    conseils: ['Ressentez le retour à la maison à la mesure 25 : sol majeur revient après le Do bécarre.'],
    pieges: ['Garder des Do♯ dans la phrase 4 : il n’y en a plus.'],
    saviezVous: 'Le numéro BWV vient du catalogue des œuvres de Bach (Bach-Werke-Verzeichnis). « Anh. », pour Anhang (« annexe » en allemand), signale les œuvres douteuses ou d’un autre auteur : c’est le cas de ce menuet.',
    passage: { de: 17, a: 32 },
    depart: { mains: 'deux', mode: 'rythme', tempoPct: 70 },
    critere: { mode: 'rythme', tempoPct: 80, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Le menuet en entier',
    objectif: 'Jouer tout le menuet (mesures 1 à 32), mains ensemble.',
    nouveau: ['Passer de la partie A à la partie B sans s’arrêter'],
    echauffement: ['Mesures 15 à 18 (de la fin de A au début de B), mains ensemble.'],
    etapes: ['Mesures 1 à 32, mode « Rythme » à 75 %, puis 80 %.'],
    conseils: ['Si vous trébuchez, continuez au temps suivant : un danseur ne s’arrête pas au milieu du bal.'],
    pieges: ['Le grand saut de la mesure 17 vers le Si aigu : préparez-le pendant la blanche pointée de la mesure 16.'],
    saviezVous: 'Petzold mourut en 1733 ; à l’orgue de Sainte-Sophie de Dresde, c’est le fils aîné de Bach, Wilhelm Friedemann, qui lui succéda.',
    passage: { de: 1, a: 32 },
    depart: { mains: 'deux', mode: 'rythme', tempoPct: 75 },
    critere: { mode: 'rythme', tempoPct: 80, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Les ornements',
    objectif: 'Découvrir les ornements de la partition originale et, si vous le souhaitez, les ajouter.',
    nouveau: [
      'Le pincé (mordant) : la note, la note du dessous, la note — très vite (sur les Do des mesures 3, 5, 11 et 13)',
      'L’appoggiature de la mesure 8 : un Si qui « s’appuie » avant le La',
      'Le trille court (pincé renversé) sur le Si de la mesure 30',
    ],
    echauffement: ['Main droite, lentement puis plus vite : Do4 – Si3 – Do4, doigté 3 – 2 – 3, dix fois.'],
    etapes: [
      'Jouez les mesures 1 à 16 sans ornements, puis en ajoutant le pincé de la mesure 3.',
      'Ajoutez les autres ornements un par un, sans changer le tempo.',
    ],
    conseils: ['Un ornement se joue légèrement, comme une petite décoration : il ne doit pas retarder le temps.'],
    pieges: ['Ajouter les ornements avant que le menuet soit sûr : ils viennent en dernier. L’application ne les compte pas : jouez-les librement.'],
    saviezVous: 'À l’époque baroque, les clavecinistes ornaient la musique en la jouant : le son du clavecin s’éteint vite, et les ornements mettent en valeur les notes importantes.',
    passage: { de: 1, a: 16 },
    depart: { mains: 'deux', mode: 'attente', tempoPct: 70 },
    critere: null,
  },
  {
    titre: 'Le caractère de la danse',
    objectif: 'Jouer tout le menuet à 90 % du tempo, avec le balancement du trois temps et des nuances.',
    nouveau: ['Le premier temps un peu plus appuyé, les deux autres plus légers', 'Des croches liées par deux ou par quatre, des noires un peu détachées'],
    echauffement: ['Gamme de sol majeur, puis la mesure 1 en jouant les noires détachées et les croches liées.'],
    etapes: ['Mesures 1 à 32, mode « Rythme » à 85 %, puis 90 %.'],
    conseils: ['Imaginez des danseurs qui font la révérence : élégant, jamais lourd.'],
    pieges: ['Tout jouer de la même force : la musique perd sa danse.'],
    saviezVous: 'Le menuet se dansait en couple, à petits pas mesurés : les danseurs dessinaient sur le parquet une figure en forme de Z, en se croisant et en se saluant.',
    passage: { de: 1, a: 32 },
    depart: { mains: 'deux', mode: 'rythme', tempoPct: 85 },
    critere: { mode: 'rythme', tempoPct: 90, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Presque prêt',
    objectif: 'Jouer tout le menuet à 95 % du tempo, avec les reprises (A A B B).',
    nouveau: ['Le menuet complet avec ses reprises : 64 mesures en tout'],
    echauffement: ['La phrase 3 seule, au tempo.'],
    etapes: ['Mesures 1 à 32, mode « Rythme » à 95 %.', 'Puis jouez A deux fois et B deux fois, sans l’application, comme en concert.'],
    conseils: ['Variez la reprise : plus doux, ou avec les ornements.'],
    pieges: ['La fatigue de la main gauche dans les blanches pointées : relâchez le poignet entre les notes.'],
    saviezVous: 'Le film « Professeur Holland » (Mr. Holland’s Opus, 1995) utilise la chanson « A Lover’s Concerto », tirée de ce menuet.',
    passage: { de: 1, a: 32 },
    depart: { mains: 'deux', mode: 'rythme', tempoPct: 90 },
    critere: { mode: 'rythme', tempoPct: 95, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Concert',
    objectif: 'Jouer le Menuet en sol au vrai tempo, avec élégance.',
    nouveau: ['Le menuet entier au tempo, avec nuances, ornements et reprises'],
    echauffement: ['Gamme de sol majeur, puis les mesures 1 et 17 au tempo.'],
    etapes: ['Mesures 1 à 32, mode « Rythme » à 100 %.', 'Enregistrez-vous et écoutez-vous comme un spectateur.'],
    conseils: ['Jouez-le pour quelqu’un : c’est le cadeau qu’on se faisait en famille chez les Bach.'],
    pieges: ['Penser aux notes au lieu de la danse : souriez, c’est un menuet !'],
    saviezVous: 'Vous jouez maintenant l’un des morceaux les plus joués par les pianistes débutants du monde entier, et une pièce que la famille Bach jouait chez elle il y a trois siècles.',
    passage: { de: 1, a: 32 },
    depart: { mains: 'deux', mode: 'rythme', tempoPct: 95 },
    critere: { mode: 'rythme', tempoPct: 100, precision: 0.9, mains: 'deux' },
  },
];

export const MENUET_SOL: Chantier = {
  id: 'menuet-sol',
  titre: 'Menuet en sol',
  sousTitre: 'Petzold (longtemps attribué à Bach) — BWV Anh. 114, partition originale complète',
  presentation: [
    'Le célèbre « Menuet de Bach », tiré du petit livre d’Anna Magdalena Bach (1725), aujourd’hui attribué à Christian Petzold, organiste à Dresde. La partition originale complète est intégrée au chantier : rien à importer.',
    'Il compte 32 mesures à trois temps, en deux parties de 16 mesures qui se jouent chacune deux fois (A A B B). La partie A reste en sol majeur ; la partie B voyage vers ré majeur, puis revient.',
  ],
  grille: {
    accords: ['Phrase 1 · m1–8', 'Phrase 2 · m9–16', 'Phrase 3 · m17–24', 'Phrase 4 · m25–32'],
    explication: 'Chaque phrase s’apprend main droite, main gauche, puis à deux mains ; ensuite on assemble chaque partie, puis le menuet entier, et on termine par les ornements, le caractère de la danse et le concert.',
  },
  plan: [
    { mesures: '1–8', contenu: 'Phrase 1 — la mélodie qui danse, la basse en blanches pointées ; elle s’arrête en suspens sur La' },
    { mesures: '9–16', contenu: 'Phrase 2 — la même, mais elle conclut sur Sol (cadence parfaite)' },
    { mesures: '17–24', contenu: 'Phrase 3 — départ dans l’aigu, Do♯ : on part vers ré majeur' },
    { mesures: '25–32', contenu: 'Phrase 4 — écho « Ré – sol-fa♯-sol », gamme montante, retour et fin en sol' },
  ],
  partition: { morceau: MENUET, melodie: MENUET },
  ecouter: [
    { titre: 'Menuet en sol — piano', recherche: 'Minuet in G major BWV Anh 114 piano' },
    { titre: 'Menuet en sol — clavecin', recherche: 'Minuet in G major BWV Anh 114 harpsichord' },
    { titre: 'Menuets en sol majeur et sol mineur (Anh. 114 et 115)', recherche: 'Petzold Minuet G major G minor Anh 114 115' },
  ],
  niveaux: NIVEAUX.map((x, i) => ({ ...x, numero: i })),
};

export { MENUET };
