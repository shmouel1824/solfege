import type { Morceau } from '../morceaux/types';
import { parseVoix } from '../morceaux/notation';
import { pitchToMidi } from '../theory/pitch';
import { nombreMesures } from './extraire';
import type { Chantier, NiveauChantier } from './types';

/**
 * Chantier « Passacaille de Haendel » — arrangement pour piano en la mineur (fichier MIDI de l'utilisateur).
 * Ce fichier ne contient AUCUNE note de l'arrangement : seulement le plan pédagogique (numéros de mesures,
 * consignes, critères). Les notes viennent du fichier MIDI que l'utilisateur importe ; elles restent dans son navigateur.
 *
 * Plan du fichier attendu (74 mesures à 4/4) : intro m1–2, puis 9 tours de la grille de 8 mesures :
 * m3–10 motif A · m11–18 motif B · m19–26 A à l'octave · m27–34 B à l'octave · m35–42 motif C ·
 * m43–50 motif D (octaves) · m51–58 A · m59–66 B · m67–74 A avec basses tenues et accord final.
 */

const NB_MESURES = 74;

function verifier(m: Morceau): string[] {
  const pb: string[] = [];
  const n = nombreMesures(m);
  if (m.chiffrage !== '4/4') pb.push(`la mesure est ${m.chiffrage} (attendu : 4/4)`);
  if (Math.abs(n - NB_MESURES) > 1) pb.push(`le fichier a ${n} mesures (attendu : ${NB_MESURES})`);
  const m3 = parseVoix(m.mainDroite, m.chiffrage, m.levee).find((e) => e.mesure === 2 && e.notes.length);
  if (!m3 || pitchToMidi(m3.notes[0]) !== 72) pb.push('la main droite ne commence pas sur Do4 à la mesure 3');
  const g1 = parseVoix(m.mainGauche, m.chiffrage, m.levee).find((e) => e.notes.length);
  if (!g1 || pitchToMidi(g1.notes[0]) % 12 !== 9) pb.push('la main gauche ne commence pas sur un La');
  return pb;
}

const n = (x: Omit<NiveauChantier, 'numero'>, numero: number): NiveauChantier => ({ ...x, numero });

const NIVEAUX: Omit<NiveauChantier, 'numero'>[] = [
  {
    titre: 'Découverte : écouter et comprendre',
    objectif: 'Connaître le morceau par l’oreille et comprendre comment il est construit, avant de jouer une seule note.',
    nouveau: ['La grille des 8 accords', 'La forme : 2 mesures d’introduction, puis 9 tours de la même grille', 'Les 4 motifs de la main droite'],
    echauffement: [
      'Jouez la gamme de la mineur harmonique, main droite puis main gauche, très lentement : La Si Do Ré Mi Fa Sol♯ La. Le Sol♯ est la note qui donne la couleur « orientale » de la cadence.',
      'Plaquez les 8 accords de la grille à la main gauche, une ronde chacun : la mineur, ré mineur, sol majeur, do majeur, fa majeur, ré mineur, mi majeur, la mineur.',
    ],
    etapes: [
      'Écoutez le morceau en entier (bouton « Écouter » plus bas), partition sous les yeux.',
      'Réécoutez en comptant les tours : à chaque fois que revient le La grave tenu de la cadence, un tour se termine.',
      'Repérez le motif de chaque tour à l’aide du tableau « Plan du morceau » de la page du chantier.',
      'Chantez (ou fredonnez) la cadence de fin de tour : La – Sol♯ – Fa♯ – Sol♯ – La.',
    ],
    conseils: [
      'Une passacaille est un morceau construit sur une suite d’accords qui revient sans cesse. Si vous connaissez la grille, vous ne serez jamais perdu.',
      'Notez la marche harmonique : chaque accord est une quinte plus bas que le précédent (la → ré → sol → do → fa…). C’est le fameux « cycle des quintes ».',
    ],
    pieges: ['Vouloir jouer tout de suite : quelques minutes d’écoute active vous feront gagner des heures.'],
    passage: { de: 1, a: 74 },
    depart: { mains: 'deux', mode: 'attente', tempoPct: 100 },
    critere: null,
  },
  {
    titre: 'Les fondations : les basses',
    objectif: 'Jouer, à la main gauche seule, la note fondamentale de chaque accord : la colonne vertébrale du morceau.',
    nouveau: ['Une seule note par mesure, tenue', 'Le grand saut de quinte entre les accords'],
    echauffement: ['Posez la main gauche sur La1 – Ré1 – Sol1 – Do1 – Fa1 – Ré1 – Mi1 – La1 en disant le nom des notes à voix haute.'],
    etapes: [
      'Le passage est simplifié : une basse par mesure (mesures 1 à 10).',
      'Mode « Attente » : l’application attend votre note. Jouez sans regarder vos mains, les yeux sur la partition.',
      'Quand c’est sûr, passez en mode « Rythme » et comptez 4 temps par note.',
    ],
    conseils: ['Les basses sont tout en bas de votre clavier (La1 = la touche la plus grave des La sur un 61 touches) : repérez-la une fois pour toutes.'],
    pieges: ['Confondre Ré1 et Mi1 : le Mi vient juste avant le retour au La, c’est la note de la cadence.'],
    passage: { de: 1, a: 10 },
    simplifier: { mainGauche: true },
    depart: { mains: 'gauche', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 60, precision: 0.9, mains: 'gauche' },
  },
  {
    titre: 'L’arpège de la main gauche',
    objectif: 'Apprendre la formule de la main gauche, qui est la même pour tous les accords.',
    nouveau: ['L’arpège de 8 croches : fondamentale grave, octave, quinte, tierce, octave, tierce, quinte, tierce'],
    echauffement: [
      'Sur l’accord de la mineur seul, jouez La1 – La2 – Mi3 – Do3 – La3 – Do3 – Mi3 – Do3 en boucle, très lentement.',
      'Doigté proposé (à adapter à votre main) : 5 sur la note grave, puis la main se replace : 5 – 2 – 3 – 1 – 3 – 2 – 3.',
    ],
    etapes: [
      'Jouez les mesures 1 à 10 en mode « Attente », main gauche.',
      'Dites le nom de l’accord au début de chaque mesure : la formule ne change pas, seule la position se déplace.',
    ],
    conseils: ['Le petit doigt sur la basse grave, puis tout le poids de la main bascule vers le haut : pensez « un saut, puis un dessin ».'],
    pieges: ['Accélérer après le saut : chaque croche doit avoir la même longueur.', 'À l’accord de mi majeur (mesure 9), la tierce est un Sol♯, pas un Sol.'],
    passage: { de: 1, a: 10 },
    depart: { mains: 'gauche', mode: 'attente', tempoPct: 50 },
    critere: { mode: 'attente', tempoPct: 50, precision: 0.9, mains: 'gauche' },
  },
  {
    titre: 'La main gauche en rythme',
    objectif: 'Tenir l’arpège régulier pendant deux tours complets, au métronome de l’application.',
    nouveau: ['Le mode « Rythme » : les notes défilent, il faut être à l’heure', 'Enchaîner deux tours sans s’arrêter'],
    echauffement: ['Une minute sur l’accord de ré mineur, puis une sur sol majeur : ce sont les deux changements de position les plus grands.'],
    etapes: [
      'Mesures 1 à 18, main gauche, mode « Rythme » à 60 %.',
      'Quand vous dépassez 90 %, montez à 70 %.',
    ],
    conseils: ['Regardez la mesure suivante pendant que vous jouez la fin de la mesure actuelle : c’est là que se prépare le déplacement.'],
    pieges: ['S’arrêter pour corriger une fausse note : en mode rythme, continuez, la musique ne s’arrête pas.'],
    passage: { de: 1, a: 18 },
    depart: { mains: 'gauche', mode: 'rythme', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'gauche' },
  },
  {
    titre: 'Motif A : la gamme sous la note pédale',
    objectif: 'Jouer le premier motif de la main droite (mesures 3 à 10).',
    nouveau: ['Une note « pédale » qui revient une croche sur deux, au-dessus d’une gamme qui descend', 'La pédale descend elle aussi, toutes les deux mesures : Do5, puis Si4, puis La4'],
    echauffement: [
      'Jouez la gamme descendante Si4 – La4 – Sol4 – Fa4 – Mi4 – Ré4 – Do4, seule, en croches.',
      'Ajoutez ensuite le Do5 entre chaque note : c’est tout le secret du motif A.',
    ],
    etapes: [
      'Main droite seule, mesures 3 à 10, mode « Attente ».',
      'Puis en mode « Rythme » à 60 %.',
    ],
    conseils: ['Doigté proposé : le 5 reste sur la pédale ; la gamme se joue avec 4 – 3 – 2 – 1, puis la main se replace d’un bloc. La pédale se joue plus légèrement que la gamme : c’est la gamme qui chante.'],
    pieges: ['La cadence des mesures 9 et 10 a un rythme différent : noire, croche, croche, noire pointée, croche, puis une ronde. Comptez-la à voix haute.'],
    passage: { de: 3, a: 10 },
    depart: { mains: 'droite', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 60, precision: 0.9, mains: 'droite' },
  },
  {
    titre: 'Les deux mains, en douceur',
    objectif: 'Réunir les mains sur le premier tour, avec une main gauche simplifiée (une basse par mesure).',
    nouveau: ['La coordination des deux mains'],
    echauffement: ['Mesure 3 seule, mains ensemble, cinq fois de suite, très lentement.'],
    etapes: [
      'Mesures 3 à 10, deux mains, main gauche simplifiée.',
      'Mode « Attente » d’abord, puis « Rythme » à 60 %.',
    ],
    conseils: ['La basse tombe avec la première croche de la main droite : visez ce point d’appui, le reste suit.'],
    pieges: ['Lâcher la basse trop tôt : elle est tenue toute la mesure.'],
    passage: { de: 3, a: 10 },
    simplifier: { mainGauche: true },
    depart: { mains: 'deux', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 60, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Le premier tour complet',
    objectif: 'Jouer l’introduction et le premier tour avec la vraie main gauche.',
    nouveau: ['Croches contre croches : les deux mains jouent ensemble à chaque croche'],
    echauffement: ['Main gauche seule, mesures 1 et 2, puis mains ensemble mesure 3 : trois fois.'],
    etapes: [
      'Mesures 1 à 10, deux mains, mode « Attente » à 50 %.',
      'Puis mode « Rythme » à 60 %.',
      'Si une mesure résiste, réglez l’extrait (dans le panneau de jeu) sur ce seul passage.',
    ],
    conseils: ['Travaillez « mains séparées, mains ensemble, mains séparées » : c’est la méthode des pianistes professionnels.'],
    pieges: ['Ralentir à chaque changement d’accord : le tempo doit rester le même, même si la main gauche saute.'],
    passage: { de: 1, a: 10 },
    depart: { mains: 'deux', mode: 'attente', tempoPct: 50 },
    critere: { mode: 'rythme', tempoPct: 60, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Motif B : la gamme qui monte',
    objectif: 'Apprendre le deuxième tour (mesures 11 à 18).',
    nouveau: ['Le motif inverse du motif A : la gamme monte, et la pédale est en dessous'],
    echauffement: ['Gamme montante Ré4 – Mi4 – Fa4 – Sol4 – La4 – Si4 – Do5, puis avec le Do4 entre chaque note.'],
    etapes: [
      'Main droite seule d’abord (sélecteur « Main droite »), mode « Attente ».',
      'Puis deux mains, mesures 11 à 18, mode « Rythme » à 60 %.',
    ],
    conseils: ['Le pouce garde la pédale grave ; les autres doigts montent. Pensez au motif A « à l’envers ».'],
    pieges: ['Le tour commence sur le Do5 aigu, pas sur la pédale.'],
    passage: { de: 11, a: 18 },
    depart: { mains: 'droite', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 60, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'La première page',
    objectif: 'Enchaîner l’introduction et les deux premiers tours sans s’arrêter.',
    nouveau: ['L’enchaînement A → B', 'Le tempo à 70 %'],
    echauffement: ['Les deux mesures de passage : mesures 10 et 11, cinq fois.'],
    etapes: ['Mesures 1 à 18, deux mains, mode « Rythme », à 60 % puis 70 %.'],
    conseils: ['Pendant la ronde de la mesure 10, préparez déjà la main droite sur le Do5 du motif B.'],
    pieges: ['Raccourcir la ronde de la mesure 10 : elle dure 4 temps entiers.'],
    passage: { de: 1, a: 18 },
    depart: { mains: 'deux', mode: 'rythme', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Une octave plus haut',
    objectif: 'Jouer les tours 3 et 4 : les motifs A et B à l’octave supérieure (mesures 19 à 34).',
    nouveau: ['La main droite dans l’aigu, jusqu’au Do6 (la touche la plus aiguë de votre Pa700)', 'La pédale Do6, tout en haut du clavier, au début du tour 3'],
    echauffement: ['Placez la main droite une octave plus haut et rejouez la mesure 3 à cette hauteur, pour vous habituer à la nouvelle position.'],
    etapes: ['Mesures 19 à 34, deux mains, mode « Attente », puis « Rythme » à 70 %.'],
    conseils: ['Ce sont exactement les mêmes doigtés qu’aux niveaux 4 et 7 : seule la place de la main change.'],
    pieges: ['Lire une octave trop bas : vérifiez la première note de chaque tour.'],
    passage: { de: 19, a: 34 },
    depart: { mains: 'deux', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Motif C : la pédale en dessous',
    objectif: 'Apprendre le cinquième tour (mesures 35 à 42).',
    nouveau: ['Une gamme qui descend depuis le haut, avec la pédale grave une croche sur deux', 'La cadence une octave plus bas (La3)'],
    echauffement: ['Gamme descendante Do5 – Si4 – La4 – Sol4 – Fa4 – Mi4 – Ré4 avec le Do4 en alternance.'],
    etapes: ['Main droite seule, puis deux mains, mesures 35 à 42, « Rythme » à 70 %.'],
    conseils: ['Le pouce reste sur la pédale ; la main « glisse » vers le bas sur la gamme.'],
    pieges: ['Le motif commence par deux pédales de suite (Do4, Do4) : ne les fusionnez pas.'],
    passage: { de: 35, a: 42 },
    depart: { mains: 'droite', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Motif D : la grande descente en octaves',
    objectif: 'Maîtriser le passage le plus spectaculaire : une gamme en octaves brisées qui descend du Do6 au La2 (mesures 43 à 50).',
    nouveau: ['Les octaves brisées : la note grave puis la même note une octave plus haut', 'Une descente de plus de trois octaves'],
    echauffement: [
      'Octaves brisées sur place, pouce et 5ᵉ doigt : Do4 – Do5, Si3 – Si4, La3 – La4… lentement, en laissant le poignet souple.',
      'Arrêtez-vous dès que la main se crispe : secouez-la, puis reprenez.',
    ],
    etapes: [
      'Mesures 43 à 50, main droite seule, mode « Attente » à 50 %.',
      'Puis deux mains, et montez progressivement jusqu’à 70 % en mode « Rythme ».',
    ],
    conseils: ['Pouce et 5ᵉ doigt gardent l’écart d’octave comme un compas ; c’est le bras qui descend, pas les doigts qui s’étirent.'],
    pieges: ['La crispation : c’est le passage où l’on se fatigue le plus. Jamais plus de 5 minutes d’affilée.', 'La descente passe sous le Do4 : vous lirez en clé de sol avec des lignes supplémentaires, vérifiez les noms des notes.'],
    passage: { de: 43, a: 50 },
    depart: { mains: 'droite', mode: 'attente', tempoPct: 50 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Le retour et la fin',
    objectif: 'Jouer les trois derniers tours (mesures 51 à 74) : le retour des motifs A et B, puis la fin avec les basses tenues.',
    nouveau: ['Au dernier tour, la main gauche ne fait plus d’arpège : des octaves tenues, une par mesure', 'La dernière note, tenue'],
    echauffement: ['Main gauche seule, mesures 67 à 74 : les octaves tenues, en comptant 4 temps chacune.'],
    etapes: ['Mesures 51 à 74, deux mains, mode « Rythme » à 70 %, puis 85 %.'],
    conseils: ['Le dernier tour est plus lent dans le caractère : laissez résonner les octaves de la main gauche.'],
    pieges: ['Continuer l’arpège par habitude au dernier tour : lisez bien la main gauche à partir de la mesure 67.'],
    passage: { de: 51, a: 74 },
    depart: { mains: 'deux', mode: 'rythme', tempoPct: 70 },
    critere: { mode: 'rythme', tempoPct: 85, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Tout le morceau',
    objectif: 'Jouer la Passacaille entière, sans s’arrêter.',
    nouveau: ['L’endurance : 74 mesures', 'Les transitions entre tous les motifs'],
    echauffement: ['Gamme de la mineur harmonique, deux mains, puis les octaves brisées du motif D.'],
    etapes: ['Mesures 1 à 74, deux mains, mode « Rythme » à 70 %, puis 85 %.'],
    conseils: [
      'Repérez vos « points de rendez-vous » : le début de chaque tour. Si vous vous perdez, rattrapez-vous au tour suivant.',
      'Jouez de mémoire les passages que vous connaissez bien : vos yeux seront libres pour les autres.',
    ],
    pieges: ['La fatigue au motif D, en plein milieu du morceau : gardez le poignet souple dès le début.'],
    passage: { de: 1, a: 74 },
    depart: { mains: 'deux', mode: 'rythme', tempoPct: 70 },
    critere: { mode: 'rythme', tempoPct: 85, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Concert',
    objectif: 'Jouer la Passacaille au vrai tempo, avec les nuances, comme en concert.',
    nouveau: ['Le tempo complet', 'Les nuances : une architecture du piano au forte'],
    echauffement: ['Jouez lentement le premier tour en écoutant uniquement le son : égalité des croches, basse bien posée.'],
    etapes: [
      'Mesures 1 à 74, deux mains, mode « Rythme » à 100 %.',
      'Proposition de nuances (à votre goût) : tours 1–2 mezzo piano, tours 3–4 crescendo vers forte, tour 5 piano, tour 6 (les octaves) grand crescendo jusqu’au fortissimo, tours 7–8 forte, dernier tour solennel, en élargissant à la toute fin.',
      'Sur votre Pa700, essayez aussi un son de cordes (Strings) : on retrouve le caractère de la version pour violon et alto.',
    ],
    conseils: ['Enregistrez-vous (votre Pa700 sait enregistrer) et réécoutez-vous : c’est le meilleur professeur.'],
    pieges: ['Jouer tout forte : sans contraste, une passacaille devient monotone.'],
    passage: { de: 1, a: 74 },
    depart: { mains: 'deux', mode: 'rythme', tempoPct: 85 },
    critere: { mode: 'rythme', tempoPct: 100, precision: 0.95, mains: 'deux' },
  },
];

export const PASSACAILLE: Chantier = {
  id: 'passacaille-haendel',
  titre: 'Passacaille',
  sousTitre: 'Haendel — arrangement pour piano en la mineur (votre fichier MIDI)',
  presentation: [
    'La Passacaille vient de la Suite pour clavecin n° 7 en sol mineur de Haendel (publiée en 1720). Au XIXᵉ siècle, le Norvégien Johan Halvorsen en a tiré une pièce célèbre pour violon et alto. La version que vous travaillez ici est un arrangement pour piano, en la mineur.',
    'Tout le morceau repose sur une seule suite de 8 accords qui revient neuf fois. À chaque tour, la main droite change de motif. C’est ce qui rend ce chantier idéal : on apprend un tour, puis le suivant, sans jamais perdre le fil.',
  ],
  grille: {
    accords: ['la mineur', 'ré mineur', 'sol majeur', 'do majeur', 'fa majeur', 'ré mineur', 'mi majeur', 'la mineur'],
    explication: 'Un accord par mesure. Chaque accord est une quinte plus bas que le précédent (le « cycle des quintes »), puis le mi majeur, avec son Sol♯, ramène vers le la mineur.',
  },
  plan: [
    { mesures: '1–2', contenu: 'Introduction : la main gauche seule, sur l’accord de la mineur' },
    { mesures: '3–10', contenu: 'Tour 1 — motif A : gamme descendante sous une note pédale' },
    { mesures: '11–18', contenu: 'Tour 2 — motif B : gamme montante au-dessus d’une pédale grave' },
    { mesures: '19–26', contenu: 'Tour 3 — motif A, une octave plus haut' },
    { mesures: '27–34', contenu: 'Tour 4 — motif B, une octave plus haut' },
    { mesures: '35–42', contenu: 'Tour 5 — motif C : gamme descendante avec la pédale en dessous' },
    { mesures: '43–50', contenu: 'Tour 6 — motif D : la grande descente en octaves brisées' },
    { mesures: '51–58', contenu: 'Tour 7 — retour du motif A' },
    { mesures: '59–66', contenu: 'Tour 8 — retour du motif B' },
    { mesures: '67–74', contenu: 'Tour 9 — motif A, la main gauche en octaves tenues ; note finale' },
  ],
  fichier: {
    explication: 'Importez le fichier « Passacaglia - Handel .mid » (74 mesures, la main droite répartie sur deux pistes, la main gauche sur une). Ses notes restent uniquement dans votre navigateur.',
    verifier,
  },
  ecouter: [
    { titre: 'Haendel — Passacaille, Suite HWV 432 (clavecin)', recherche: 'Handel Passacaille HWV 432 harpsichord' },
    { titre: 'Haendel-Halvorsen — Passacaglia (violon et alto)', recherche: 'Handel Halvorsen Passacaglia violin viola' },
    { titre: 'Passacaglia — piano (pour comparer avec votre fichier)', recherche: 'Handel Passacaglia piano' },
  ],
  niveaux: NIVEAUX.map((x, i) => n(x, i)),
};

export const CHANTIERS: Chantier[] = [PASSACAILLE];
export const chantierParId = (id: string) => CHANTIERS.find((c) => c.id === id);
