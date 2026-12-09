import type { Morceau } from '../morceaux/types';
import { parseVoix } from '../morceaux/notation';
import { pitchToMidi } from '../theory/pitch';
import { nombreMesures } from './extraire';
import type { Chantier, NiveauChantier } from './types';

/**
 * Chantier « Air » de Bach (Suite n° 3, BWV 1068) — arrangement pour piano en sol majeur (fichier MIDI de l'utilisateur).
 * Comme pour la Passacaille : AUCUNE note de l'arrangement ici, seulement le plan pédagogique.
 *
 * Plan du fichier attendu (72 mesures à 4/4 ; une mesure du fichier = une demi-mesure de Bach) :
 * partie A m1–12 (phrases m1–4, m5–8, m9–12, cadence en ré majeur), reprise m13–24 (seule la dernière mesure change) ;
 * partie B m25–48 (phrases m25–32 → mi mineur, m33–40 → la mineur, m41–48 → retour en sol majeur), reprise identique m49–72.
 */

const NB_MESURES = 72;

function verifier(m: Morceau): string[] {
  const pb: string[] = [];
  const n = nombreMesures(m);
  if (m.chiffrage !== '4/4') pb.push(`la mesure est ${m.chiffrage} (attendu : 4/4)`);
  if (Math.abs(n - NB_MESURES) > 1) pb.push(`le fichier a ${n} mesures (attendu : ${NB_MESURES})`);
  const d1 = parseVoix(m.mainDroite, m.chiffrage, m.levee).find((e) => e.notes.length);
  if (!d1 || Math.max(...d1.notes.map(pitchToMidi)) !== 71) pb.push('la mélodie ne commence pas sur un Si3 tenu');
  const g1 = parseVoix(m.mainGauche, m.chiffrage, m.levee).find((e) => e.notes.length);
  if (!g1 || pitchToMidi(g1.notes[0]) % 12 !== 7) pb.push('la basse ne commence pas sur un Sol');
  return pb;
}

type N = Omit<NiveauChantier, 'numero'>;

interface Phrase {
  nom: string;          // « A1 »…
  de: number; a: number;
  basse: Pick<N, 'nouveau' | 'echauffement' | 'conseils' | 'pieges' | 'saviezVous'>;
  melodie: Pick<N, 'nouveau' | 'echauffement' | 'conseils' | 'pieges' | 'saviezVous'>;
  allegee: Pick<N, 'nouveau' | 'conseils' | 'pieges' | 'saviezVous'>;
  vraie: Pick<N, 'nouveau' | 'echauffement' | 'conseils' | 'pieges' | 'saviezVous'>;
}

/** Les 4 marches d'une phrase : basse seule, mélodie seule, deux mains allégées, vraie partition. */
function marches(p: Phrase): N[] {
  const m = `mesures ${p.de} à ${p.a}`;
  return [
    {
      titre: `Phrase ${p.nom} — la basse`, objectif: `Jouer la basse de la phrase ${p.nom} (${m}), main gauche seule.`,
      ...p.basse,
      etapes: [
        `Révision : une fois la phrase précédente, au tempo où vous l’avez réussie.`,
        `Main gauche seule, ${m}, mode « Attente » : une note par temps, régulière comme un pas.`,
        'Puis en mode « Rythme » à 60 %, puis à 70 %.',
      ],
      passage: { de: p.de, a: p.a }, alleger: { gauche: 'basse' },
      depart: { mains: 'gauche', mode: 'attente', tempoPct: 60 },
      critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'gauche' },
    },
    {
      titre: `Phrase ${p.nom} — la mélodie`, objectif: `Chanter puis jouer la mélodie de la phrase ${p.nom}, sans les voix d’accompagnement.`,
      ...p.melodie,
      etapes: [
        'Écoutez la phrase (bouton « Écouter »), puis chantez la mélodie — à voix basse, c’est très bien.',
        `Main droite seule, ${m} : la partition ne montre que la mélodie. Mode « Attente », puis « Rythme » à 60 % et 70 %.`,
        'Jouez lié (legato) : chaque note doit toucher la suivante, sans trou.',
      ],
      passage: { de: p.de, a: p.a }, alleger: { droite: 'melodie' },
      depart: { mains: 'droite', mode: 'attente', tempoPct: 60 },
      critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'droite' },
    },
    {
      titre: `Phrase ${p.nom} — les deux mains, version allégée`, objectif: `Réunir la mélodie et la basse de la phrase ${p.nom}.`,
      ...p.allegee,
      echauffement: ['Premier temps de chaque mesure seulement, mains ensemble : la note de basse et la note de mélodie, pour entendre les accords « squelettes ».'],
      etapes: [
        `Deux mains, ${m} : mélodie à droite, basse à gauche.`,
        'Mode « Attente » d’abord, puis « Rythme » à 60 %.',
      ],
      passage: { de: p.de, a: p.a }, alleger: { droite: 'melodie', gauche: 'basse' },
      depart: { mains: 'deux', mode: 'attente', tempoPct: 60 },
      critere: { mode: 'rythme', tempoPct: 60, precision: 0.9, mains: 'deux' },
    },
    {
      titre: `Phrase ${p.nom} — la vraie partition`, objectif: `Jouer la phrase ${p.nom} complète, avec les voix intérieures.`,
      ...p.vraie,
      etapes: [
        `Main droite seule d’abord (sélecteur « Main droite »), ${m}, mode « Attente » : la mélodie et ses voix d’accompagnement.`,
        'Puis deux mains, mode « Attente », puis « Rythme » à 60 % et 70 %.',
        'Écoutez-vous : la mélodie doit rester au-dessus, plus chantante que les voix intérieures.',
      ],
      passage: { de: p.de, a: p.a },
      depart: { mains: 'droite', mode: 'attente', tempoPct: 60 },
      critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'deux' },
    },
  ];
}

const A1: Phrase = {
  nom: 'A1', de: 1, a: 4,
  basse: {
    nouveau: ['La « basse qui marche » : une note par temps', 'Les sauts d’octave : la même note en bas puis en haut (ou l’inverse)', 'La ligne descend pas à pas : Sol, Fa♯, Mi, Ré, Do…'],
    echauffement: ['Main gauche, sauts d’octave sur place : Sol1 – Sol2, Fa♯2 – Fa♯1, cinq fois chacun. Le 5ᵉ doigt en bas, le pouce en haut.'],
    conseils: ['Doigté : 5 sur la note grave, 1 sur la note aiguë. Le poignet reste souple ; c’est le bras qui transporte la main.', 'Pensez la basse comme une marche tranquille : chaque pas a le même poids.'],
    pieges: ['À la mesure 3, le Do devient Do♯ au troisième temps : c’est un chromatisme, il faut le lire.'],
    saviezVous: 'À l’orchestre de Bach, cette basse est jouée par les violoncelles, les contrebasses et le clavecin : c’est la « basse continue », qui soutient tout l’édifice du début à la fin.',
  },
  melodie: {
    nouveau: ['Une très longue note : le Si3, joué à la mesure 1 puis rejoué et tenu jusque dans la mesure 3 — la mélodie commence en « flottant »', 'Puis une descente souple de Mi4 vers Ré3'],
    echauffement: ['Chantez la note tenue en comptant ses temps, puis la descente des mesures 3 et 4.'],
    conseils: ['Tenez la note longue jusqu’au bout de sa valeur, même si le son du piano diminue : écoutez-la mourir.'],
    pieges: ['Relâcher trop tôt le Si3 rejoué à la mesure 2 : il se prolonge jusqu’au début de la mesure 3.'],
    saviezVous: 'Pendant cette longue note, l’harmonie change en dessous : la même note devient tour à tour consonante puis dissonante. Ce frottement qui se résout, c’est un « retard », l’un des secrets de l’émotion chez Bach.',
  },
  allegee: {
    nouveau: ['Tenir une note de la main droite pendant que la main gauche marche'],
    conseils: ['Pendant la note tenue, toute votre attention va à la main gauche : la droite ne bouge pas.'],
    pieges: ['Rejouer la note tenue en même temps que la basse : la droite reste enfoncée.'],
    saviezVous: 'Wilhelmj a transposé la mélodie pour qu’un violon puisse la jouer tout entière sur sa corde la plus grave, la corde de sol : d’où le surnom « Air sur la corde de sol ». Votre arrangement, lui, est en sol majeur, alors que l’original de Bach est en ré majeur.',
  },
  vraie: {
    nouveau: ['Les voix intérieures : deux notes d’accompagnement sous la mélodie, à la main droite'],
    echauffement: ['Plaquez les accords de la main droite des mesures 1 et 2 (Si3 – Sol3 – Ré3, puis Si3 – Sol3 – Mi3) en écoutant que le Si du dessus ressorte.'],
    conseils: ['Doigté : la mélodie au 4ᵉ ou 5ᵉ doigt, les voix intérieures aux doigts 1, 2 et 3. Appuyez un peu plus sur le doigt de la mélodie : c’est le « voicing ».'],
    pieges: ['Jouer toutes les notes avec la même force : la mélodie se noie dans les accords.'],
    saviezVous: 'Dans l’original, ces voix intérieures sont jouées par les seconds violons et les altos. Au piano, une seule main joue trois musiciens à la fois !',
  },
};

const A2: Phrase = {
  nom: 'A2', de: 5, a: 8,
  basse: {
    nouveau: ['Des accords s’ajoutent à la basse : la note de basse reste seule sur le premier temps, puis des accords de deux notes', 'Dans cette version, seule la basse (la note la plus grave) est gardée'],
    echauffement: ['Lisez la basse des mesures 5 à 8 en nommant les notes : Si, Sol♯, La, Fa♯ au premier temps de chaque mesure.'],
    conseils: ['Repérez le dessin : les mesures 7 et 8 reproduisent les mesures 5 et 6, un ton plus bas.'],
    pieges: ['Le Sol♯ de la mesure 6 : une note étrangère à sol majeur, elle annonce la mineur.'],
    saviezVous: 'Sol♯ et Fa♮ n’appartiennent pas à la gamme de sol majeur : Bach « emprunte » un instant la tonalité de la mineur. Ces couleurs passagères donnent à l’Air sa mélancolie.',
  },
  melodie: {
    nouveau: ['Une note haute tenue (Ré4, puis Do4) suivie d’un petit dessin qui descend et remonte'],
    echauffement: ['Chantez les mesures 5–6, puis les mesures 7–8 : c’est le même dessin, un ton plus bas.'],
    conseils: ['Faites sentir la ressemblance : jouez la deuxième fois un peu plus doucement, comme un écho.'],
    pieges: ['Le Fa naturel (pas Fa♯) des mesures 5 et 6.'],
    saviezVous: 'Répéter un même motif un degré plus haut ou plus bas s’appelle une « séquence » (ou marche). Bach l’utilise sans cesse : l’oreille reconnaît le dessin et se laisse porter.',
  },
  allegee: {
    nouveau: ['Coordonner la basse et la mélodie dans la séquence'],
    conseils: ['Comptez à voix haute « 1 – 2 – 3 – 4 » : la mélodie commence souvent après le temps (sur le « et »).'],
    pieges: ['Entrer trop tôt aux mesures 6 et 8 : la mélodie démarre un demi-temps après la basse.'],
    saviezVous: 'Bach a écrit ses quatre suites pour orchestre (il les appelait « ouvertures ») ; la troisième, celle de l’Air, date probablement des environs de 1730, à Leipzig — la date exacte reste incertaine.',
  },
  vraie: {
    nouveau: ['Sous la note tenue, une voix intérieure bouge (Fa – Mi – Fa) : il faut tenir et bouger dans la même main', 'À gauche, les accords de deux notes sur les temps 2 et 3'],
    echauffement: ['Main droite, mesure 5 : tenez le Ré4 avec le 5ᵉ doigt et jouez dessous Fa3 – Mi3 – Fa3 avec 2 – 1 – 2, très lentement.'],
    conseils: ['La main gauche joue maintenant de vrais accords : gardez la basse plus présente que les notes du dessus.'],
    pieges: ['Lâcher le Ré4 en jouant la voix intérieure.'],
    saviezVous: 'Tenir une note pendant qu’une autre voix bouge dans la même main, c’est l’ABC du jeu polyphonique — exactement ce que les organistes comme Bach pratiquaient chaque jour.',
  },
};

const A3: Phrase = {
  nom: 'A3', de: 9, a: 12,
  basse: {
    nouveau: ['La petite gamme de la mesure 12 : Ré – Mi – Fa♯ – Sol – La – Do – Si – La, en croches'],
    echauffement: ['Gamme de ré majeur, main gauche, de Ré1 à La1, très lentement.'],
    conseils: ['À la mesure 12, la basse accélère (croches) : gardez la même pulsation, ce sont deux notes par temps.'],
    pieges: ['Le Do♯ de la mesure 10 : la musique part vers ré majeur.'],
    saviezVous: 'Cette petite gamme relance la musique vers la reprise. À la deuxième fois (mesure 24), elle disparaît : la basse tient simplement un Ré, pour conclure.',
  },
  melodie: {
    nouveau: ['Les premières doubles croches (mesures 10 et 11) : de petits ornements', 'La cadence en ré majeur, mesure 12'],
    echauffement: ['Mesure 10 seule, très lentement, en comptant « 1 et 2 et » ; les doubles croches se glissent sur le « et ».'],
    conseils: ['Les doubles croches sont des ornements : légères, sans accent, comme une respiration.'],
    pieges: ['Presser les doubles croches : en mode « Rythme », elles ont exactement la moitié d’une croche.'],
    saviezVous: 'À l’époque baroque, les musiciens ajoutaient souvent leurs propres ornements, surtout dans les reprises. Ces doubles croches sont des ornements écrits.',
  },
  allegee: {
    nouveau: ['Les ornements de la mélodie avec la basse régulière en dessous'],
    conseils: ['La basse est votre métronome : ne la laissez pas ralentir pendant les doubles croches.'],
    pieges: ['La fin de la phrase : la main gauche part en croches pendant que la droite tient l’accord.'],
    saviezVous: 'La partie A se termine en ré majeur, la tonalité de la dominante. C’est la règle des danses baroques en deux parties : la première partie s’éloigne de la tonique, la seconde y revient.',
  },
  vraie: {
    nouveau: ['Ornements et voix intérieures ensemble', 'L’accord final à trois notes (Fa♯2 – La2 – Ré3)'],
    echauffement: ['Mesure 11, main droite seule, très lentement : repérez quelle note est la mélodie (celle du dessus).'],
    conseils: ['Laissez l’accord final résonner pendant la gamme de la main gauche.'],
    pieges: ['La mesure 11 est la plus chargée de la partie A : travaillez-la seule (Extrait) si elle résiste.'],
    saviezVous: 'Un « Air », à l’époque de Bach, désigne une pièce lente et chantante, sans pas de danse : c’est un moment de repos au milieu des danses vives de la suite.',
  },
};

const B1: Phrase = {
  nom: 'B1', de: 25, a: 32,
  basse: {
    nouveau: ['La partie B : 8 mesures pour cette première phrase', 'Une note très grave (Si0) que votre Pa700 n’a pas : elle est remontée d’une octave'],
    echauffement: ['Main gauche : nommez la première note de chaque mesure de 25 à 32, puis jouez-les en rondes.'],
    conseils: ['À partir de la mesure 30, la basse monte pas à pas (Ré♯, Mi, Fa♯…) : laissez-la vous porter vers la fin de phrase.'],
    pieges: ['Le Ré♯ de la mesure 30 : c’est la note sensible de mi mineur, elle tire vers le Mi.'],
    saviezVous: 'Votre clavier de 61 touches descend jusqu’au Do1. Les quelques notes plus graves de l’arrangement (La0 et Si0) sont jouées une octave plus haut : c’est ce que font tous les pianistes sur un petit clavier.',
  },
  melodie: {
    nouveau: ['Un « groupetto » (petit tour autour d’une note) en doubles croches, mesure 25', 'Le point culminant Mi4, mesure 27'],
    echauffement: ['Chantez la montée vers le Mi4 de la mesure 27 : c’est le sommet de la phrase.'],
    conseils: ['Faites un léger crescendo jusqu’au Mi4, puis laissez redescendre.'],
    pieges: ['Le Ré♯ chromatique au début de la mesure 29.'],
    saviezVous: 'La partie B est deux fois plus longue que la partie A (12 mesures de Bach contre 6) : la musique voyage plus loin avant de revenir à la maison.',
  },
  allegee: {
    nouveau: ['La première modulation de la partie B : vers mi mineur'],
    conseils: ['Repérez la cadence de la mesure 32 : un accord de mi mineur, tenu. Respirez avant la suite.'],
    pieges: ['La basse et la mélodie montent ensemble aux mesures 29–30 : ne vous laissez pas emporter, gardez le tempo.'],
    saviezVous: 'Mi mineur est le « relatif mineur » de sol majeur : même armure (un dièse), mais une couleur plus sombre.',
  },
  vraie: {
    nouveau: ['Des accords plus riches à la main droite (mesures 25–26)'],
    echauffement: ['Mesure 26, main droite : l’accord Ré4 – Si3 – Fa3 plaqué, cinq fois, en faisant ressortir le Ré4.'],
    conseils: ['Le Fa naturel de la mesure 26 frotte contre le reste : laissez entendre cette tension.'],
    pieges: ['Les doubles croches de la mesure 28 en même temps que la voix tenue.'],
    saviezVous: 'Félix Mendelssohn, qui a tant fait pour faire redécouvrir Bach, a dirigé cette Suite n° 3 à Leipzig, et en a donné la première audition anglaise à Londres en 1844.',
  },
};

const B2: Phrase = {
  nom: 'B2', de: 33, a: 40,
  basse: {
    nouveau: ['Basse très grave (La0, Si0) remontée d’une octave', 'Mesures 37 à 39 : chaque mesure commence un ton plus haut'],
    echauffement: ['Main gauche, premiers temps des mesures 37, 38, 39 : Si, Do♯, Ré♯ — une échelle qui monte.'],
    conseils: ['Pensez « escalier » : la basse monte marche après marche jusqu’à la cadence de la mesure 40.'],
    pieges: ['Do♯ et Ré♯ : des altérations de passage à lire avec soin.'],
    saviezVous: 'Une basse qui monte par degrés crée une tension croissante : l’oreille attend l’arrivée. Ici, l’arrivée est la cadence en la mineur, mesure 40.',
  },
  melodie: {
    nouveau: ['Une séquence montante : Sol3, puis La3, puis Si3 tenus, chacun suivi du même petit dessin', 'L’accord de la majeur à 4 notes (mesure 34)'],
    echauffement: ['Chantez les mesures 37, 38 et 39 : le même motif, chaque fois un ton plus haut.'],
    conseils: ['Faites grandir le son à chaque marche de la séquence.'],
    pieges: ['Sol♯3 à la mesure 39 (pas Sol).'],
    saviezVous: 'Comme dans la phrase A2, Bach utilise une séquence — mais cette fois elle monte, ce qui donne une impression d’élan.',
  },
  allegee: {
    nouveau: ['La séquence montante aux deux mains'],
    conseils: ['Laissez la musique monter en intensité jusqu’à la mesure 39, puis détendez-vous sur la cadence.'],
    pieges: ['La main gauche descend dans le grave pendant que la droite monte : surveillez les deux.'],
    saviezVous: 'Dans les années 1960, le groupe vocal des Swingle Singers a chanté cet Air en version jazz a cappella : l’une des adaptations qui ont popularisé Bach auprès d’un très large public.',
  },
  vraie: {
    nouveau: ['L’accord de 4 notes à la main droite (mesure 34)', 'Des voix intérieures sous les notes tenues de la séquence'],
    echauffement: ['Mesure 34, main droite : Mi4 – Do♯4 – La3 – Mi3 plaqué ; doigté 5 – 4 – 2 – 1.'],
    conseils: ['Dans la séquence, tenez la note longue du dessus avec le 4ᵉ ou 5ᵉ doigt et faites bouger la voix intérieure en dessous, comme à la phrase A2.'],
    pieges: ['La mesure 35 et ses doubles croches : à travailler seule si besoin.'],
    saviezVous: 'La phrase se termine en la mineur : en quelques mesures, Bach a déjà visité ré majeur, mi mineur et la mineur, avant de rentrer en sol majeur.',
  },
};

const B3: Phrase = {
  nom: 'B3', de: 41, a: 48,
  basse: {
    nouveau: ['Mesures 42 à 44 : une basse qui descend en octaves, Sol – Fa – Mi – Ré – Do – Si', 'L’accord final à deux notes (Ré2 + Sol1)'],
    echauffement: ['Octaves descendantes, main gauche : Sol2 – Sol1, Fa1 – Fa2, Mi2 – Mi1… lentement.'],
    conseils: ['Faites entendre la grande descente : c’est elle qui ramène la musique vers sol majeur.'],
    pieges: ['Le Fa naturel de la mesure 42.'],
    saviezVous: 'Une basse qui descend par degrés conjoints est l’une des formules les plus anciennes et les plus expressives de la musique baroque ; elle donne une impression de retour inéluctable.',
  },
  melodie: {
    nouveau: ['L’arpège qui monte jusqu’au Fa4 (mesure 43) : la note la plus aiguë du morceau', 'Les dernières doubles croches et la cadence finale en sol majeur'],
    echauffement: ['Chantez l’arpège Si3 – Ré4 – Fa4 de la mesure 43, puis sa retombée.'],
    conseils: ['Le Fa4 est le sommet de tout l’Air : donnez-lui de la lumière, sans dureté.'],
    pieges: ['Fa naturel (pas Fa♯) au sommet de la mesure 43.'],
    saviezVous: 'Le Fa naturel ajouté à l’accord de sol crée un accord de « septième de dominante » qui appelle do majeur : c’est l’accord de la mesure 44.',
  },
  allegee: {
    nouveau: ['La fin du morceau aux deux mains : la basse descend, la mélodie monte'],
    conseils: ['Ralentissez très légèrement sur les deux dernières mesures : c’est la fin de la partie B.'],
    pieges: ['Les mouvements contraires (une main monte, l’autre descend) aux mesures 42–43.'],
    saviezVous: 'Partie A : de sol majeur vers ré majeur. Partie B : de ré majeur, par mi mineur et la mineur, jusqu’à sol majeur. Toute la forme de l’Air tient dans ce voyage.',
  },
  vraie: {
    nouveau: ['L’accord de do majeur à 4 notes (mesure 44)', 'L’accord final de sol majeur à trois notes'],
    echauffement: ['Mesure 44, main droite : Mi4 – Do4 – Sol3 – Mi3 plaqué, en faisant chanter le Mi4.'],
    conseils: ['Laissez l’accord final résonner jusqu’au bout de sa valeur.'],
    pieges: ['Les mesures 46 et 47, avec doubles croches et voix intérieures : les plus délicates de la partie B.'],
    saviezVous: 'Bach a peut-être fait jouer ses suites au Collegium Musicum de Leipzig, un orchestre d’étudiants et d’amateurs qui se produisait au café Zimmermann.',
  },
};

const NIVEAUX: N[] = [
  {
    titre: 'Découverte : écouter, comprendre la forme',
    objectif: 'Connaître l’Air par l’oreille et comprendre son plan avant de jouer : deux parties, chacune jouée deux fois.',
    nouveau: ['La forme A – A – B – B', 'Les trois phrases de la partie A et les trois phrases de la partie B', 'Les trois couches : la mélodie, les voix intérieures, la basse'],
    echauffement: ['Gamme de sol majeur, mains séparées, très lentement et très lié : Sol La Si Do Ré Mi Fa♯ Sol.'],
    etapes: [
      'Écoutez le morceau en entier (bouton « Écouter » plus bas), partition sous les yeux.',
      'Réécoutez en suivant uniquement la basse : elle ne s’arrête jamais.',
      'Réécoutez en suivant uniquement la mélodie, celle du dessus.',
      'Repérez les reprises à l’aide du « Plan du morceau » sur la page du chantier.',
    ],
    conseils: ['L’Air est lent : sa difficulté n’est pas la vitesse, mais le chant — jouer lié, tenir les notes, équilibrer les voix.'],
    pieges: ['Vouloir aller vite : ce morceau se gagne en lenteur.'],
    saviezVous: 'L’Air est le deuxième mouvement de la Suite pour orchestre n° 3 en ré majeur (BWV 1068). Son surnom « sur la corde de sol » vient d’un arrangement pour violon du violoniste August Wilhelmj (1871) ; l’idée que Bach l’aurait écrit pour la seule corde de sol est une légende tardive.',
    passage: { de: 1, a: 72 },
    depart: { mains: 'deux', mode: 'attente', tempoPct: 100 },
    critere: null,
  },
  ...marches(A1),
  ...marches(A2),
  ...marches(A3),
  {
    titre: 'Toute la partie A, avec sa reprise',
    objectif: 'Enchaîner les trois phrases de la partie A, puis la reprise et sa fin différente (mesures 1 à 24).',
    nouveau: ['La reprise : les mesures 13 à 24 répètent 1 à 12, seule la dernière mesure change', 'Enchaîner les phrases sans s’arrêter'],
    echauffement: ['Les passages d’une phrase à l’autre : mesures 4–5 et 8–9, trois fois chacun.'],
    etapes: ['Mesures 1 à 24, deux mains, mode « Rythme » à 70 %, puis 80 %.'],
    conseils: ['Pour la reprise, essayez une autre couleur : plus doux, comme un écho.'],
    pieges: ['Mesure 24 : la gamme de la main gauche disparaît, la basse tient un simple Ré.'],
    saviezVous: 'Chaque partie est jouée deux fois parce que l’Air garde la forme des danses de l’époque, en deux parties avec reprises.',
    passage: { de: 1, a: 24 },
    depart: { mains: 'deux', mode: 'rythme', tempoPct: 70 },
    critere: { mode: 'rythme', tempoPct: 80, precision: 0.9, mains: 'deux' },
  },
  ...marches(B1),
  ...marches(B2),
  ...marches(B3),
  {
    titre: 'Toute la partie B',
    objectif: 'Enchaîner les trois phrases de la partie B (mesures 25 à 48). La reprise (49 à 72) est identique.',
    nouveau: ['Les 24 mesures de la partie B d’un seul tenant', 'Les trois cadences : mi mineur, la mineur, sol majeur'],
    echauffement: ['Les passages entre phrases : mesures 32–33 et 40–41.'],
    etapes: ['Mesures 25 à 48, deux mains, mode « Rythme » à 70 %, puis 80 %.'],
    conseils: ['Pensez en grandes phrases de 8 mesures, avec une respiration à chaque cadence.'],
    pieges: ['La fatigue de la main droite dans les passages à voix intérieures : relâchez la main à chaque note longue.'],
    saviezVous: 'Pour la reprise, beaucoup d’interprètes changent de couleur ou ajoutent de petits ornements, comme on le faisait à l’époque de Bach.',
    passage: { de: 25, a: 48 },
    depart: { mains: 'deux', mode: 'rythme', tempoPct: 70 },
    critere: { mode: 'rythme', tempoPct: 80, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Concert',
    objectif: 'Jouer l’Air en entier, avec ses reprises, au vrai tempo — lent, lié et chantant.',
    nouveau: ['Les 72 mesures', 'L’interprétation : legato, équilibre des voix, respiration des phrases'],
    echauffement: ['Gamme de sol majeur très liée, puis la mesure 1 seule, en écoutant la note tenue de la mélodie.'],
    etapes: [
      'Mesures 1 à 72, deux mains, mode « Rythme » à 85 %, puis 100 %.',
      'Nuances proposées (à votre goût) : partie A mezzo piano, reprise piano ; partie B en vagues, plus intense vers le Mi4 (mesure 27) et le Fa4 (mesure 43), reprise plus intime ; un léger ralenti sur la dernière cadence.',
      'Sur votre Pa700, essayez aussi un son d’orgue ou de cordes : on retrouve l’orchestre de Bach.',
    ],
    conseils: ['Enregistrez-vous (votre Pa700 sait enregistrer) : écoutez si la mélodie chante au-dessus de tout.'],
    pieges: ['Jouer « note par note » : pensez en phrases, avec un début, un sommet et une fin.'],
    saviezVous: 'Il n’y a qu’une poignée de notes par mesure, et pourtant c’est l’une des pages les plus célèbres de la musique : tout est dans la manière de les faire chanter.',
    passage: { de: 1, a: 72 },
    depart: { mains: 'deux', mode: 'rythme', tempoPct: 85 },
    critere: { mode: 'rythme', tempoPct: 100, precision: 0.9, mains: 'deux' },
  },
];

export const AIR: Chantier = {
  id: 'air-bach',
  titre: 'Air',
  sousTitre: 'Bach — Suite n° 3, BWV 1068 · arrangement pour piano en sol majeur (votre fichier MIDI)',
  presentation: [
    'L’« Air » est le deuxième mouvement de la Suite pour orchestre n° 3 en ré majeur de Jean-Sébastien Bach, composée vraisemblablement vers 1730 à Leipzig. Une mélodie lente et chantante flotte au-dessus d’une basse qui marche sans jamais s’arrêter.',
    'Votre arrangement est en sol majeur. Une mesure du fichier correspond à une demi-mesure de la partition de Bach : les 18 mesures de Bach, avec leurs reprises, donnent les 72 mesures de votre fichier — dont 36 seulement sont à apprendre, puisque chaque partie est jouée deux fois.',
  ],
  grille: {
    accords: ['A1 · m1–4', 'A2 · m5–8', 'A3 · m9–12 → ré majeur', 'B1 · m25–32 → mi mineur', 'B2 · m33–40 → la mineur', 'B3 · m41–48 → sol majeur'],
    explication: 'Les six phrases du morceau et leur point d’arrivée. Chaque phrase s’apprend en quatre marches : la basse, la mélodie, les deux mains allégées, la vraie partition.',
  },
  plan: [
    { mesures: '1–4', contenu: 'Partie A, phrase A1 — la longue note tenue sur la basse qui marche' },
    { mesures: '5–8', contenu: 'Phrase A2 — un motif répété un ton plus bas (séquence), couleurs de la mineur' },
    { mesures: '9–12', contenu: 'Phrase A3 — premiers ornements, cadence en ré majeur, gamme de basse' },
    { mesures: '13–24', contenu: 'Reprise de la partie A (la dernière mesure change)' },
    { mesures: '25–32', contenu: 'Partie B, phrase B1 — sommet Mi4, vers mi mineur' },
    { mesures: '33–40', contenu: 'Phrase B2 — séquence montante, vers la mineur' },
    { mesures: '41–48', contenu: 'Phrase B3 — sommet Fa4, basse descendante, retour en sol majeur' },
    { mesures: '49–72', contenu: 'Reprise de la partie B (identique)' },
  ],
  clavier: { de: 36, a: 96 },
  fichier: {
    import: { grille: 'dc', combler: 1 },
    explication: 'Importez le fichier « j-s-bach-air-on-the-g-string-piano-arrangement.mid » (72 mesures). Ses notes restent uniquement dans votre navigateur ; les quelques basses trop graves pour un clavier de 61 touches sont jouées une octave plus haut.',
    verifier,
  },
  ecouter: [
    { titre: 'Bach — Suite n° 3, Air (orchestre)', recherche: 'Bach Orchestral Suite 3 Air BWV 1068' },
    { titre: 'Bach-Wilhelmj — Air sur la corde de sol (violon)', recherche: 'Bach Wilhelmj Air on the G String violin' },
    { titre: 'Air — piano (pour comparer avec votre fichier)', recherche: 'Bach Air on the G String piano' },
  ],
  niveaux: NIVEAUX.map((x, i) => ({ ...x, numero: i })),
};
