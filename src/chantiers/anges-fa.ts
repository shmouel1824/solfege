import type { Morceau } from '../morceaux/types';
import { parseVoix } from '../morceaux/notation';
import { pitchToMidi } from '../theory/pitch';
import { nombreMesures } from './extraire';
import type { Chantier, NiveauChantier } from './types';

/**
 * Chantier « Les Anges dans nos campagnes — la grande version » : arrangement pour piano en fa majeur,
 * transcrit par l'utilisateur avec la rubrique Audio → MIDI (« Angels We Have Heard On High », version piano).
 * AUCUNE note de l'arrangement ici : seulement le plan pédagogique ; le fichier reste dans le navigateur.
 *
 * Plan du fichier attendu (≈ 89 mesures à 4/4, ♩ = 104) :
 * introduction m1–3 (« in excelsis Deo » à l'aigu, en accords) · couplet 1 m4–11 · refrain 1 m12–23 (deux « Gloria » :
 * m12–17 et m18–23) · liaison m24 · couplet 2 m25–32 · refrain 2 m33–44 · liaison m45 · couplet 3 m46–53 ·
 * refrain 3 m54–65 · liaison m66 · couplet 4 m67–74 · refrain 4 m75–86 · fin m87–89.
 */

const NB_MESURES = 88;

function verifier(m: Morceau): string[] {
  const pb: string[] = [];
  const n = nombreMesures(m);
  if (m.chiffrage !== '4/4') pb.push(`la mesure est ${m.chiffrage} (attendu : 4/4)`);
  if (Math.abs(n - NB_MESURES) > 2) pb.push(`le fichier a ${n} mesures (attendu : environ ${NB_MESURES})`);
  const droite = parseVoix(m.mainDroite, m.chiffrage, m.levee);
  const gauche = parseVoix(m.mainGauche, m.chiffrage, m.levee);
  const d1 = droite.find((e) => e.notes.length);
  if (!d1 || Math.max(...d1.notes.map(pitchToMidi)) % 12 !== 5) pb.push('le premier accord de la main droite n’a pas un Fa en haut');
  // fa majeur : des Si bémol, pas de Si naturel (l'autre version du chantier « Anges » est en sol majeur, avec des Fa♯)
  const hauteurs = [...droite, ...gauche].flatMap((e) => e.notes.map((p) => pitchToMidi(p) % 12));
  const sib = hauteurs.filter((h) => h === 10).length;
  const si = hauteurs.filter((h) => h === 11).length;
  if (sib <= si) pb.push('le morceau n’est pas en fa majeur (on attend des Si bémol)');
  return pb;
}

type N = Omit<NiveauChantier, 'numero'>;

const NIVEAUX: N[] = [
  {
    titre: 'Découverte : écouter, chanter, repérer',
    objectif: 'Installer cette version dans l’oreille et repérer sa construction, avant de jouer.',
    nouveau: [
      'La forme : une introduction, puis quatre fois « couplet + refrain » — les quatre tours sont presque identiques',
      'La tonalité : fa majeur, un seul bémol (Si♭)',
      'Le tempo : ♩ = 104, plus vif que votre première version (♩ = 90)',
    ],
    echauffement: [
      'Gamme de fa majeur, main droite (doigté 1-2-3-4, 1-2-3-4 : le pouce passe après le Si♭), puis main gauche, une octave, lentement.',
      'Les trois accords du morceau, main droite, plaqués : Fa (Fa–La–Do), Si♭ (Si♭–Ré–Fa), Do (Do–Mi–Sol).',
    ],
    etapes: [
      'Réécoutez l’enregistrement d’où vient votre fichier, puis la partition de la séance (bouton « Écouter »).',
      'Suivez la partition en écoutant et repérez les quatre couplets : mesures 4, 25, 46 et 67.',
      'Chantez le refrain : « Glo-o-o-o-ria » (la longue vocalise), puis « in ex-cel-sis De-o ».',
    ],
    conseils: ['Les quatre tours se ressemblent : en apprenant bien un couplet et un refrain, vous connaissez déjà presque tout le morceau.'],
    pieges: ['Vouloir tout jouer tout de suite : ce niveau sert à comprendre et à écouter.'],
    saviezVous: 'En anglais, ce noël s’appelle « Angels We Have Heard on High ». Les paroles anglaises ne sont pas une traduction exacte : c’est une adaptation libre écrite vers 1860 par James Chadwick, évêque catholique de Hexham et Newcastle, dans le nord de l’Angleterre.',
    passage: null,
    depart: { mains: 'droite', mode: 'attente', tempoPct: 60 },
    critere: null,
  },
  // —— Couplet (m4–11)
  {
    titre: 'Le couplet — la mélodie seule',
    objectif: 'Jouer la mélodie du premier couplet (mesures 4 à 11), main droite, sans les accords.',
    nouveau: ['La mélodie sur La3 – Si♭3 – Do4 (et Sol3, Fa3) : « Les an-ges dans nos cam-pa-gnes »', 'Deux phrases de quatre mesures identiques (mesures 4–7 puis 8–11)'],
    echauffement: ['Main droite, pouce sur Fa3 : Fa – Sol – La – Si♭ – Do puis retour, très lié, trois fois.'],
    etapes: [
      'Mesures 4 à 7 en mode « Attente » : les trois La répétés, puis le Do, la noire pointée et sa croche.',
      'Remarquez que les mesures 8 à 11 répètent exactement les mesures 4 à 7.',
      'Mesures 4 à 11 en mode « Rythme » à 60 %, puis 70 %.',
    ],
    conseils: ['Comptez « 1-2-3-et » sur la noire pointée de la mesure 5 : la croche Si♭ arrive sur le « et ».'],
    pieges: ['Accélérer sur les La répétés : posez-les calmement, comme une voix qui récite.'],
    saviezVous: 'Les recueils de cantiques en anglais donnent souvent le début de cette mélodie en chiffres : 3-3-3-5, 5-4-3… (les degrés de la gamme). En fa majeur, cela donne exactement La-La-La-Do, Do-Si♭-La : le début de votre couplet.',
    passage: { de: 4, a: 11 },
    alleger: { droite: 'melodie' },
    depart: { mains: 'droite', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'droite' },
  },
  {
    titre: 'Le couplet — la mélodie dans ses accords',
    objectif: 'Jouer le couplet comme dans votre fichier : la mélodie en haut, des accords en dessous (mesures 4 à 11).',
    nouveau: ['L’accord de fa en renversement (Do3 – Fa3 – La3), la mélodie toujours au-dessus', 'Faire chanter la note du haut plus fort que les autres'],
    echauffement: ['Plaquez Do3–Fa3–La3 (doigté 1-2-4 ou 1-3-5), quatre fois, en appuyant un peu plus le 5e doigt.'],
    etapes: [
      'Mesures 4 et 5 en mode « Attente » : la main garde la forme de l’accord, seul le haut bouge.',
      'Mesures 4 à 11 en mode « Attente », puis en mode « Rythme » à 60 % et 70 %.',
    ],
    conseils: ['Pensez « mélodie d’abord » : le pouce et les doigts du milieu accompagnent, le 4e et le 5e doigt chantent.'],
    pieges: ['Des accords tous de la même force : la mélodie disparaît. Écoutez la note du haut.'],
    saviezVous: 'L’harmonisation la plus répandue aux États-Unis, celle de l’organiste américain Edward Shippen Barnes (1887–1958), parue dans un recueil de cantiques en 1937, est justement en fa majeur, comme votre version.',
    passage: { de: 4, a: 11 },
    depart: { mains: 'droite', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'droite' },
  },
  {
    titre: 'Le couplet — la main gauche',
    objectif: 'Jouer l’accompagnement du couplet (mesures 4 à 11), main gauche seule, régulier.',
    nouveau: ['La basse grave (Fa1, Do2) puis l’accord égrené au-dessus (Do2, La2, Fa2)', 'Les deux accords du couplet : fa et do'],
    echauffement: ['Main gauche : Fa1 – Do2 – La2 – Fa2, doigté 5 – 3 – 1 – 2, dix fois sans s’arrêter.'],
    etapes: [
      'Mesures 4 et 5 en mode « Attente », en repérant le passage de l’accord de fa à celui de do.',
      'Mesures 4 à 11 en mode « Rythme » à 60 %, puis 70 %.',
    ],
    conseils: ['La basse du premier temps est la plus importante : un peu plus de poids sur elle, le reste plus léger.'],
    pieges: ['Regarder le clavier à chaque saut vers la basse : mémorisez la distance avec la main, les yeux sur la partition.'],
    saviezVous: 'Une basse suivie de l’accord « égrené » au-dessus s’appelle un accompagnement en arpège : le piano imite ainsi la harpe ou la guitare qui accompagnent un chant.',
    passage: { de: 4, a: 11 },
    depart: { mains: 'gauche', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'gauche' },
  },
  {
    titre: 'Le couplet — les deux mains',
    objectif: 'Assembler le premier couplet, mesures 4 à 11, mains ensemble.',
    nouveau: ['Coordonner les accords de la main droite avec la basse et l’arpège de la main gauche'],
    echauffement: ['Mesure 4 seule, mains ensemble, en mode « Attente », trois fois.'],
    etapes: [
      'Mesures 4 à 7, mode « Attente », mains ensemble.',
      'Mesures 4 à 11, mode « Rythme » à 60 %, puis 70 %.',
    ],
    conseils: ['Si une mesure résiste, isolez-la deux fois, puis rejouez la phrase entière.'],
    pieges: ['La main gauche qui ralentit la droite sur les sauts de basse : préparez la basse pendant la dernière croche.'],
    saviezVous: 'Le couplet a la même forme que bien des chansons populaires : une phrase de quatre mesures, puis sa répétition exacte. Le refrain, lui, change complètement de caractère.',
    passage: { de: 4, a: 11 },
    depart: { mains: 'deux', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'deux' },
  },
  // —— Refrain (m12–24)
  {
    titre: 'Le refrain — la vocalise « Gloria »',
    objectif: 'Jouer la grande vocalise en croches (mesures 12 à 15), main droite.',
    nouveau: [
      'Les croches continues de la vocalise',
      'La « marche » : chaque mesure reprend le même dessin, un degré plus bas (mesures 12, 13, 14)',
    ],
    echauffement: ['Main droite : Do4 – Si♭3 – La3 – Sol3 – Fa3, très régulier, en croches, lentement puis un peu plus vite.'],
    etapes: [
      'Mesure 12 seule en mode « Attente », puis mesure 13 : trouvez le même dessin un degré plus bas.',
      'Mesures 12 à 15 en mode « Rythme » à 50 %, puis 60 %.',
    ],
    conseils: ['Chantez « Glo-o-o-ria » en jouant : la vocalise est un chant sur une seule syllabe, elle doit couler sans à-coups.'],
    pieges: ['Des croches inégales, plus rapides dans les passages faciles : gardez une horloge intérieure.'],
    saviezVous: 'Une vocalise, ou mélisme, est un groupe de nombreuses notes chantées sur une seule syllabe. Le « Glo-o-o-o-ria » de ce noël est l’un des mélismes les plus célèbres du répertoire de Noël.',
    passage: { de: 12, a: 15 },
    depart: { mains: 'droite', mode: 'attente', tempoPct: 50 },
    critere: { mode: 'rythme', tempoPct: 60, precision: 0.9, mains: 'droite' },
  },
  {
    titre: 'Le refrain — « in excelsis Deo »',
    objectif: 'Jouer tout le premier Gloria, mesures 12 à 17, main droite.',
    nouveau: ['« in ex-cel-sis » en noires qui montent (Fa – Sol – La – Si♭, mesure 16)', '« De-o » en deux blanches (mesure 17)'],
    echauffement: ['Mesure 16 seule, accords plaqués, en montant : sentez la marche vers le Si♭.'],
    etapes: [
      'Mesures 15 à 17 en mode « Attente ».',
      'Mesures 12 à 17 en mode « Rythme » à 60 %, puis 70 %.',
    ],
    conseils: ['Après la vocalise rapide, « in excelsis Deo » se pose : jouez-le large et chantant.'],
    pieges: ['Écourter les deux blanches de « De-o » : comptez bien deux temps chacune.'],
    saviezVous: '« Gloria in excelsis Deo » (« Gloire à Dieu au plus haut des cieux ») est le chant des anges aux bergers dans l’Évangile de Luc (2, 14). C’est aussi le début du Gloria de la messe, qu’on appelle pour cela l’« hymne angélique ».',
    passage: { de: 12, a: 17 },
    depart: { mains: 'droite', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'droite' },
  },
  {
    titre: 'Le refrain — la main gauche',
    objectif: 'Jouer la basse du premier Gloria (mesures 12 à 17), main gauche seule.',
    nouveau: ['Une basse en noires qui descend, puis remonte avec la mélodie à la mesure 16 (Fa – Sol – La – Si♭)'],
    echauffement: ['Main gauche : gamme de fa majeur descendante puis montante, en noires, une octave.'],
    etapes: [
      'Mesures 12 à 15 en mode « Attente » : repérez les grands écarts de la basse.',
      'Mesures 12 à 17 en mode « Rythme » à 60 %, puis 70 %.',
    ],
    conseils: ['À la mesure 16, les deux mains montent ensemble : écoutez cette montée commune, c’est elle qui donne l’élan à « in excelsis ».'],
    pieges: ['Les sauts d’octave de la basse : déplacez la main d’un bloc, le 5e doigt en tête.'],
    saviezVous: 'Quand la basse et la mélodie montent ensemble, on parle de mouvement parallèle ; quand l’une monte et l’autre descend, de mouvement contraire. Vous retrouverez le mouvement contraire dans l’introduction.',
    passage: { de: 12, a: 17 },
    depart: { mains: 'gauche', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'gauche' },
  },
  {
    titre: 'Le refrain — les deux mains',
    objectif: 'Assembler le premier Gloria, mesures 12 à 17, mains ensemble.',
    nouveau: ['Des croches à la main droite contre des noires à la main gauche : deux croches pour chaque note de basse'],
    echauffement: ['Mesure 12 seule, mains ensemble, en mode « Attente », trois fois.'],
    etapes: [
      'Mesures 12 à 15, mode « Attente », mains ensemble.',
      'Mesures 12 à 17, mode « Rythme » à 55 %, puis 65 %.',
    ],
    conseils: ['La main gauche est votre métronome : chaque note de basse tombe avec la première de deux croches.'],
    pieges: ['La main droite qui se précipite dans la vocalise et laisse la basse derrière.'],
    saviezVous: 'En France, les noëls populaires comme celui-ci se transmettaient d’abord oralement, puis furent rassemblés dans des recueils au XIXᵉ siècle. Le plus ancien recueil connu qui contient « Les Anges dans nos campagnes » sous ce titre date de 1842.',
    passage: { de: 12, a: 17 },
    depart: { mains: 'deux', mode: 'attente', tempoPct: 55 },
    critere: { mode: 'rythme', tempoPct: 65, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Le refrain entier et la liaison',
    objectif: 'Jouer les deux Gloria du refrain et la mesure de liaison (mesures 12 à 24), mains ensemble.',
    nouveau: ['Le second Gloria (mesures 18 à 23) : le même que le premier', 'La liaison (mesure 24) : la main gauche monte et relance le couplet suivant'],
    echauffement: ['Mesure 24 seule, main gauche, puis mains ensemble.'],
    etapes: [
      'Mesures 17 à 24 en mode « Attente » : le passage du premier Gloria au second, puis la liaison.',
      'Mesures 12 à 24 en mode « Rythme » à 60 %, puis 70 %.',
    ],
    conseils: ['Le second Gloria peut être un peu plus fort que le premier : c’est la réponse, l’écho qui grandit.'],
    pieges: ['S’arrêter sur la blanche de la mesure 17 : enchaînez sans couper vers la mesure 18.'],
    saviezVous: 'En Grande-Bretagne, cette même mélodie, appelée « Iris », accompagne aussi un autre cantique de Noël : « Angels from the Realms of Glory » de James Montgomery, paru pour la première fois en 1816 dans un journal de Sheffield, The Iris — d’où le nom de l’air.',
    passage: { de: 12, a: 24 },
    depart: { mains: 'deux', mode: 'rythme', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'deux' },
  },
  // —— Introduction (m1–3)
  {
    titre: 'L’introduction',
    objectif: 'Jouer l’introduction (mesures 1 à 3) : « in excelsis Deo » dans l’aigu, en accords.',
    nouveau: [
      'La fin du refrain annoncée d’avance, une octave plus haut (Fa4 – Sol4 – La4 – Si♭4…)',
      'Le mouvement contraire : la mélodie monte pendant que la basse descend (mesure 1)',
    ],
    echauffement: ['Main droite seule, mesure 1 en accords plaqués, lentement ; puis main gauche seule.'],
    etapes: [
      'Mesures 1 à 3, main droite puis main gauche, en mode « Attente ».',
      'Mesures 1 à 3, mains ensemble, mode « Rythme » à 60 %, puis 70 %.',
    ],
    conseils: ['Une introduction annonce la fête : jouez-la sonore et large, en laissant résonner l’accord final de la mesure 3.'],
    pieges: ['La main droite qui se perd dans l’aigu : repérez le Fa4 de départ avant de commencer.'],
    saviezVous: 'Commencer un cantique par sa dernière phrase est une habitude des organistes d’église : l’assemblée reconnaît l’air et sait sur quelle note elle va chanter.',
    passage: { de: 1, a: 3 },
    depart: { mains: 'deux', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Le premier tour complet',
    objectif: 'Enchaîner introduction, couplet 1, refrain 1 et liaison (mesures 1 à 24).',
    nouveau: ['Passer de l’introduction au couplet sans s’arrêter', 'Garder le même tempo du couplet au refrain'],
    echauffement: ['Mesures 3 et 4 seules (fin de l’introduction, début du couplet), mains ensemble.'],
    etapes: ['Mesures 1 à 24, deux mains, mode « Rythme » à 65 %, puis 75 %.'],
    conseils: ['Vous jouez maintenant un quart du morceau… et presque tout ce qu’il contient.'],
    pieges: ['Ralentir à chaque début de refrain : la vocalise doit garder le tempo du couplet.'],
    saviezVous: 'Les paroles anglaises de James Chadwick ont d’abord paru à Londres en 1860, dans un recueil intitulé The Holy Family Hymns, puis en 1862 dans un grand livre de prières catholique, The Crown of Jesus — c’est de là qu’elles se sont répandues dans tout le monde anglophone.',
    passage: { de: 1, a: 24 },
    depart: { mains: 'deux', mode: 'rythme', tempoPct: 65 },
    critere: { mode: 'rythme', tempoPct: 75, precision: 0.9, mains: 'deux' },
  },
  // —— Les tours 2, 3 et 4
  {
    titre: 'Deuxième tour : couplet 2 et refrain 2',
    objectif: 'Jouer le deuxième tour (mesures 25 à 45), en repérant ce qui change.',
    nouveau: ['Le même couplet et le même refrain, avec de petites différences, surtout à la main gauche'],
    echauffement: ['Comparez sur la partition les mesures 25–32 et 4–11 : entourez mentalement ce qui change.'],
    etapes: [
      'Mesures 25 à 32, mode « Attente », mains ensemble.',
      'Mesures 25 à 45, mode « Rythme » à 65 %, puis 75 %.',
    ],
    conseils: ['Lisez la partition, ne jouez pas de mémoire : ce sont justement les petites différences qui piègent.'],
    pieges: ['Jouer le premier tour « par cœur » à la place du deuxième.'],
    saviezVous: 'Votre fichier vient d’un enregistrement transcrit par la rubrique Audio → MIDI : quelques notes peuvent différer légèrement de ce que joue le pianiste. Si une note vous paraît fausse, fiez-vous à votre oreille et à l’enregistrement.',
    passage: { de: 25, a: 45 },
    depart: { mains: 'deux', mode: 'attente', tempoPct: 65 },
    critere: { mode: 'rythme', tempoPct: 75, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Troisième tour : couplet 3 et refrain 3',
    objectif: 'Jouer le troisième tour (mesures 46 à 66).',
    nouveau: ['Quelques notes de mélodie qui changent dans le couplet (mesures 47–48)', 'À la mesure 50, la basse descend sur Ré : une couleur plus sombre sous la même mélodie'],
    echauffement: ['Mesures 49 à 51 seules, main gauche, puis mains ensemble.'],
    etapes: [
      'Mesures 46 à 53, mode « Attente », mains ensemble.',
      'Mesures 46 à 66, mode « Rythme » à 65 %, puis 75 %.',
    ],
    conseils: ['Écoutez la mesure 50 : changer la basse sous une mélodie identique, c’est un procédé d’arrangeur pour renouveler un couplet.'],
    pieges: ['Rejouer Fa à la basse de la mesure 50 par habitude.'],
    saviezVous: 'Une même mélodie peut s’harmoniser de plusieurs façons : sous les trois La du couplet, une basse Fa donne l’accord de fa majeur, une basse Ré celui de ré mineur — même mélodie, autre couleur.',
    passage: { de: 46, a: 66 },
    depart: { mains: 'deux', mode: 'attente', tempoPct: 65 },
    critere: { mode: 'rythme', tempoPct: 75, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Quatrième tour : couplet 4 et refrain 4',
    objectif: 'Jouer le dernier tour (mesures 67 à 86).',
    nouveau: ['Le dernier couplet, avec ses propres petites variantes de mélodie (mesures 67–69)', 'Le dernier refrain, celui qui mène à la fin'],
    echauffement: ['Mesures 67 à 69, main droite seule, en lisant attentivement.'],
    etapes: [
      'Mesures 67 à 74, mode « Attente », mains ensemble.',
      'Mesures 67 à 86, mode « Rythme » à 65 %, puis 75 %.',
    ],
    conseils: ['C’est le tour le plus fort du morceau : préparez un beau crescendo dans les deux derniers Gloria.'],
    pieges: ['La fatigue : à ce stade du morceau, détendez les épaules pendant les blanches.'],
    saviezVous: 'On chante souvent ce noël à la messe de minuit, au moment du Gloria — qui revient justement à Noël après avoir été omis pendant le temps de l’Avent dans la liturgie catholique.',
    passage: { de: 67, a: 86 },
    depart: { mains: 'deux', mode: 'attente', tempoPct: 65 },
    critere: { mode: 'rythme', tempoPct: 75, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'La fin',
    objectif: 'Jouer le dernier Gloria et la conclusion (mesures 81 à 89).',
    nouveau: ['Le dernier « De-o », puis l’accord final de fa, avec un La4 tout en haut et un Fa très grave en bas'],
    echauffement: ['Accord final seul : Fa grave à la main gauche, Fa–La aigus à la main droite. Laissez-le sonner quatre temps.'],
    etapes: [
      'Mesures 85 à 89, mode « Attente ».',
      'Mesures 81 à 89, mode « Rythme » à 65 %, puis 75 %.',
    ],
    conseils: ['Ralentissez un peu sur les deux dernières mesures, et gardez la pédale jusqu’à la fin de l’accord final.'],
    pieges: ['Lâcher le dernier accord trop tôt : la fin d’un noël doit résonner.'],
    saviezVous: 'Sur un clavier de 61 touches comme votre Pa700, le Fa très grave de la fin n’existe pas : l’application le remonte d’une octave. Pour l’entendre à sa vraie hauteur, utilisez la fonction Octave (transposition) de votre clavier.',
    passage: { de: 81, a: 89 },
    depart: { mains: 'deux', mode: 'attente', tempoPct: 65 },
    critere: { mode: 'rythme', tempoPct: 75, precision: 0.9, mains: 'deux' },
  },
  // —— Grandes sections, puis tout
  {
    titre: 'La première moitié',
    objectif: 'Enchaîner l’introduction et les deux premiers tours (mesures 1 à 45).',
    nouveau: ['Tenir la longueur : 45 mesures sans s’arrêter'],
    echauffement: ['Vocalise des mesures 12 à 15, mains ensemble, au tempo du niveau.'],
    etapes: ['Mesures 1 à 45, deux mains, mode « Rythme » à 75 %, puis 80 %.'],
    conseils: ['Si vous trébuchez, ne revenez pas en arrière : continuez au temps suivant, comme en concert.'],
    pieges: ['Ralentir sans s’en rendre compte au deuxième couplet.'],
    saviezVous: 'Le texte français ancien chante les bergers qui accourent à la crèche : « Bergers, pour qui cette fête ? Quel est l’objet de tous ces chants ? » — un dialogue, comme dans beaucoup de noëls populaires.',
    passage: { de: 1, a: 45 },
    depart: { mains: 'deux', mode: 'rythme', tempoPct: 75 },
    critere: { mode: 'rythme', tempoPct: 80, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'La seconde moitié',
    objectif: 'Enchaîner les deux derniers tours et la fin (mesures 46 à 89).',
    nouveau: ['Garder la concentration jusqu’à l’accord final'],
    echauffement: ['Mesures 49 à 51 (la basse Ré), puis 67 à 69, mains ensemble.'],
    etapes: ['Mesures 46 à 89, deux mains, mode « Rythme » à 75 %, puis 80 %.'],
    conseils: ['Pensez à la grande ligne : chaque tour un peu plus intense que le précédent.'],
    pieges: ['Les variantes des couplets 3 et 4 : relisez-les, elles sont faciles à oublier.'],
    saviezVous: 'Votre première version des « Anges » était en sol majeur ; celle-ci est en fa majeur, un ton plus bas. Transposer un chant d’un ton permet de l’adapter à la voix de ceux qui le chantent.',
    passage: { de: 46, a: 89 },
    depart: { mains: 'deux', mode: 'rythme', tempoPct: 75 },
    critere: { mode: 'rythme', tempoPct: 80, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Presque prêt : 90 %',
    objectif: 'Jouer tout le morceau à 90 % du tempo, avec les nuances.',
    nouveau: ['Les nuances : introduction forte, couplets plus doux, refrains qui s’ouvrent, dernier tour le plus fort'],
    echauffement: ['Gamme de fa majeur, puis la vocalise des mesures 12 à 15 au tempo.'],
    etapes: ['Mesures 1 à 89, deux mains, mode « Rythme » à 85 %, puis 90 %.'],
    conseils: ['Sur votre Pa700, essayez aussi un son d’orgue ou de chœur pour les refrains.'],
    pieges: ['Les croches de la vocalise qui se précipitent au tempo rapide : gardez-les égales.'],
    saviezVous: 'Ce noël se chante en français en France, en Belgique, en Suisse et au Québec, et, traduit ou adapté, dans tout le monde anglophone : peu de cantiques ont voyagé aussi loin.',
    passage: { de: 1, a: 89 },
    depart: { mains: 'deux', mode: 'rythme', tempoPct: 85 },
    critere: { mode: 'rythme', tempoPct: 90, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Concert',
    objectif: 'Jouer la grande version des « Anges » en entier, au vrai tempo (♩ = 104), avec la joie de Noël.',
    nouveau: ['Le morceau complet au tempo', 'L’interprétation : faire chanter les couplets, faire éclater les Gloria'],
    echauffement: ['Gamme de fa majeur, puis le premier refrain seul, au tempo.'],
    etapes: [
      'Mesures 1 à 89, deux mains, mode « Rythme » à 95 %, puis 100 %.',
      'Enregistrez-vous et comparez avec l’enregistrement d’origine.',
    ],
    conseils: ['Jouez-le pour quelqu’un : c’est un morceau fait pour être partagé.'],
    pieges: ['Penser « notes » au lieu de « chant » : imaginez les paroles en jouant.'],
    saviezVous: 'Vous jouez maintenant ce noël dans ses deux versions, en sol et en fa : la même mélodie, deux arrangements, deux couleurs. C’est exactement ce que font les musiciens d’église, d’une année à l’autre.',
    passage: { de: 1, a: 89 },
    depart: { mains: 'deux', mode: 'rythme', tempoPct: 95 },
    critere: { mode: 'rythme', tempoPct: 100, precision: 0.9, mains: 'deux' },
  },
];

export const ANGES_FA: Chantier = {
  id: 'anges-fa-grande-version',
  titre: 'Les Anges dans nos campagnes — la grande version',
  sousTitre: 'Noël traditionnel français — arrangement pour piano en fa majeur (votre transcription Audio → MIDI)',
  presentation: [
    'La version que vous avez transcrite vous-même avec la rubrique Audio → MIDI, à partir d’un enregistrement pour piano d’« Angels We Have Heard on High » : le noël « Les Anges dans nos campagnes », en fa majeur.',
    'Elle compte environ 89 mesures à 4 temps (♩ = 104) : une introduction, puis quatre tours « couplet + refrain » presque identiques, reliés par une petite montée de la main gauche, et une fin. Le couplet chante en accords, le refrain déroule la grande vocalise « Gloria ».',
  ],
  grille: {
    accords: ['Introduction · m1–3', 'Tour 1 · m4–24', 'Tour 2 · m25–45', 'Tour 3 · m46–66', 'Tour 4 · m67–86', 'Fin · m87–89'],
    explication: 'Un « tour » = un couplet (8 mesures), un refrain avec deux Gloria (12 mesures) et une mesure de liaison. On apprend à fond le premier tour, main par main ; les trois autres ne demandent plus qu’à repérer leurs différences.',
  },
  plan: [
    { mesures: '1–3', contenu: 'Introduction — « in excelsis Deo » à l’aigu, en accords, basse en mouvement contraire' },
    { mesures: '4–11', contenu: 'Couplet 1 — la mélodie en haut des accords, basse et arpège à la main gauche' },
    { mesures: '12–17', contenu: 'Refrain 1, premier Gloria — la vocalise en marche descendante, puis « in excelsis Deo »' },
    { mesures: '18–24', contenu: 'Second Gloria, puis la liaison (la main gauche relance le couplet)' },
    { mesures: '25–45', contenu: 'Tour 2 — même couplet, même refrain, petites variantes' },
    { mesures: '46–66', contenu: 'Tour 3 — variantes de mélodie (m47–48) et basse sur Ré (m50)' },
    { mesures: '67–86', contenu: 'Tour 4 — variantes de mélodie (m67–69), le refrain le plus fort' },
    { mesures: '87–89', contenu: 'Fin — accord de fa, La aigu et Fa très grave' },
  ],
  clavier: { de: 36, a: 96 },
  fichier: {
    // fichier transcrit d'un enregistrement : la pédale allonge les notes, on les arrête à la note suivante de la même main
    import: { grille: 'dc', combler: 1, couper: true },
    explication: 'Importez le fichier « Angels_We_Have_Heard_On_High_-_Christmas_piano_instrumental_with_lyrics.mid » créé par la rubrique Audio → MIDI (environ 89 mesures, en fa majeur). Ses notes restent uniquement dans votre navigateur.',
    verifier,
  },
  ecouter: [
    { titre: 'Angels We Have Heard on High — piano', recherche: 'Angels We Have Heard On High Christmas piano instrumental with lyrics' },
    { titre: 'Les Anges dans nos campagnes — chœur', recherche: 'Les Anges dans nos campagnes chorale' },
    { titre: 'Angels We Have Heard on High — chœur', recherche: 'Angels We Have Heard on High choir' },
  ],
  niveaux: NIVEAUX.map((x, i) => ({ ...x, numero: i })),
};
