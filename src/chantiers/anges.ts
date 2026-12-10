import type { Morceau } from '../morceaux/types';
import { parseVoix } from '../morceaux/notation';
import { pitchToMidi } from '../theory/pitch';
import { nombreMesures } from './extraire';
import type { Chantier, NiveauChantier } from './types';

/**
 * Chantier « Les Anges dans nos campagnes » (Gloria in excelsis Deo) — arrangement pour piano en sol majeur
 * (fichier MIDI de l'utilisateur). AUCUNE note de l'arrangement ici : seulement le plan pédagogique.
 *
 * Plan du fichier attendu (37 mesures à 4/4, ♩ = 90) :
 * couplet 1 m1–8 (mélodie seule, basse en octaves brisées) · refrain 1 m9–16 (vocalise « Gloria » m9–12,
 * « in excelsis Deo » en accords m13–14, Sol tenu et petit interlude m15–16) · couplet 2 m17–24 (mélodie en tierces) ·
 * refrain 2 m25–30 · refrain 3 m31–36 · accord final m37.
 */

const NB_MESURES = 37;

function verifier(m: Morceau): string[] {
  const pb: string[] = [];
  const n = nombreMesures(m);
  if (m.chiffrage !== '4/4') pb.push(`la mesure est ${m.chiffrage} (attendu : 4/4)`);
  if (Math.abs(n - NB_MESURES) > 1) pb.push(`le fichier a ${n} mesures (attendu : ${NB_MESURES})`);
  const d1 = parseVoix(m.mainDroite, m.chiffrage, m.levee).find((e) => e.notes.length);
  if (!d1 || Math.max(...d1.notes.map(pitchToMidi)) !== 71) pb.push('la mélodie ne commence pas sur un Si3');
  const g1 = parseVoix(m.mainGauche, m.chiffrage, m.levee).find((e) => e.notes.length);
  if (!g1 || pitchToMidi(g1.notes[0]) % 12 !== 7) pb.push('la main gauche ne commence pas sur un Sol');
  return pb;
}

type N = Omit<NiveauChantier, 'numero'>;

const NIVEAUX: N[] = [
  {
    titre: 'Découverte : écouter, chanter, comprendre',
    objectif: 'Connaître le noël par l’oreille et repérer comment votre arrangement est construit, avant de jouer.',
    nouveau: [
      'La forme : couplet (8 mesures) puis refrain « Gloria » (8 mesures), deux fois, puis un dernier refrain',
      'La tonalité : sol majeur, un seul dièse (Fa♯)',
      'Les deux textures de la main gauche : des « octaves brisées » en croches, puis des basses en noires sous les accords',
    ],
    echauffement: [
      'Gamme de sol majeur, main droite puis main gauche, une octave, lentement : Sol La Si Do Ré Mi Fa♯ Sol.',
      'Posez la main droite sur Sol3 – La3 – Si3 – Do4 – Ré4 (un doigt par touche, le pouce sur Sol) : c’est la « position » de tout le couplet.',
    ],
    etapes: [
      'Écoutez deux versions chantées (liens ci-dessous) et la version piano de votre fichier (bouton « Écouter » de la séance).',
      'Chantez le refrain « Glo-o-o-o-ria » en suivant la partition : repérez la longue vocalise qui descend.',
      'Repérez les trois refrains sur la partition : mesures 9, 25 et 31.',
    ],
    conseils: ['Prenez le temps de chanter : une mélodie qu’on sait chanter se joue deux fois plus facilement.'],
    pieges: ['Vouloir tout jouer tout de suite : ce premier niveau sert à installer le morceau dans l’oreille.'],
    saviezVous: '« Gloria in excelsis Deo » signifie « Gloire à Dieu au plus haut des cieux » : en latin, ce sont les paroles que, selon l’Évangile de Luc, les anges chantent aux bergers. Le noël français qui les reprend est d’origine inconnue ; sa plus ancienne publication connue sous ce titre date de 1842.',
    passage: null,
    depart: { mains: 'droite', mode: 'attente', tempoPct: 60 },
    critere: null,
  },
  // —— Couplet 1 (m1–8)
  {
    titre: 'Le couplet — la mélodie',
    objectif: 'Jouer la mélodie du couplet (mesures 1 à 8), main droite seule.',
    nouveau: ['Une mélodie qui tient dans cinq notes : Sol3, La3, Si3, Do4, Ré4', 'La noire pointée suivie d’une croche (« pa-gnes », « des cieux »)'],
    echauffement: ['En position (pouce sur Sol3) : 1-2-3-4-5 puis 5-4-3-2-1, très lié, trois fois.'],
    etapes: [
      'Mesures 1 à 4, main droite, mode « Attente » : la main ne bouge pas, chaque doigt garde sa touche.',
      'Mesures 5 à 8 : les mêmes petits dessins de deux mesures, dans un autre ordre — repérez-les (la mesure 7 reprend la mesure 1).',
      'Mesures 1 à 8 en mode « Rythme » à 60 %, puis 70 %.',
    ],
    conseils: ['Doigté : Si3 = 3, Ré4 = 5, Do4 = 4, La3 = 2, Sol3 = 1. Comptez « 1-2-3-et » sur la noire pointée.'],
    pieges: ['Raccourcir la noire pointée de la mesure 2 : elle dure un temps et demi, la croche qui suit est courte et légère.'],
    saviezVous: 'Les trois Si3 répétés du début sont une « note de récitation », comme dans le chant d’église : la voix pose le texte sur une même note avant de s’élancer vers le Ré.',
    passage: { de: 1, a: 8 },
    depart: { mains: 'droite', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'droite' },
  },
  {
    titre: 'Le couplet — la main gauche en octaves brisées',
    objectif: 'Jouer l’accompagnement du couplet (mesures 1 à 8), main gauche seule, régulier comme une horloge.',
    nouveau: ['Les « octaves brisées » : Sol – Ré – Sol – Ré en croches (la basse, la quinte, l’octave, la quinte)', 'Le changement d’accord : Fa♯ – Ré – Fa♯ – Ré, puis retour à Sol'],
    echauffement: ['Main gauche sur place : Sol1 – Ré2 – Sol2 – Ré2, doigté 5 – 2 – 1 – 2, dix fois sans s’arrêter, puis la même chose sur Fa♯1.'],
    etapes: [
      'Mesures 1 à 2, mode « Attente » : repérez le passage Sol → Fa♯ (seul le 5ᵉ doigt bouge, d’un demi-ton).',
      'Mesures 1 à 8, mode « Rythme » à 60 %, puis 70 % : toutes les croches égales.',
    ],
    conseils: ['Le 5ᵉ doigt « pose » la basse un peu plus fort ; les autres notes sont légères. La main reste ouverte, sans se crisper.'],
    pieges: ['Accélérer pendant le motif : la main gauche est le métronome du morceau.'],
    saviezVous: 'Ce dessin basse–quinte–octave–quinte est un grand classique de l’accompagnement au piano : il fait sonner tout l’accord avec seulement deux notes différentes, et donne l’impression d’un mouvement continu, comme des cloches qui se balancent.',
    passage: { de: 1, a: 8 },
    depart: { mains: 'gauche', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'gauche' },
  },
  {
    titre: 'Le couplet — les deux mains',
    objectif: 'Réunir mélodie et accompagnement du couplet (mesures 1 à 8).',
    nouveau: ['Une noire à droite pendant deux croches à gauche', 'La croche de la main droite qui tombe entre deux croches de la gauche (mesure 2, 2ᵉ temps)'],
    echauffement: ['Mesure 1 seule, mains ensemble, trois fois : à chaque Si3 de la droite correspondent deux croches de la gauche.'],
    etapes: ['Mesures 1 à 4, deux mains, mode « Attente ».', 'Mesures 1 à 8, mode « Rythme » à 60 %, puis 70 %.'],
    conseils: ['Écoutez la mélodie : elle doit chanter au-dessus des croches, qui restent douces.'],
    pieges: ['Mesure 2 : la croche Do4 tombe en même temps que la 4ᵉ croche de la main gauche (Ré2). Travaillez ce seul temps, lentement.'],
    saviezVous: 'Dans la version chantée, c’est l’orgue ou le piano qui fait ces croches régulières pendant que le chœur chante : votre main gauche joue le rôle de l’accompagnateur, et votre main droite celui du chœur.',
    passage: { de: 1, a: 8 },
    depart: { mains: 'deux', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'deux' },
  },
  // —— Refrain 1 (m9–16)
  {
    titre: 'Gloria ! — la vocalise, main droite',
    objectif: 'Jouer la grande vocalise du « Glo-o-o-o-ria » (mesures 9 à 12), main droite seule.',
    nouveau: [
      'La vocalise (mélisme) : beaucoup de notes sur une seule syllabe',
      'La marche descendante : le même dessin (une blanche + quatre croches qui descendent), répété un ton plus bas à chaque mesure',
      'Le Mi4, la note la plus haute du morceau',
    ],
    echauffement: ['Chantez « Glo-o-o-o-ria » en montrant de la main chaque marche qui descend : Ré, puis Do, puis Si.'],
    etapes: [
      'Mesure 9 seule, mode « Attente » : Ré4 (blanche) puis Mi4 – Ré4 – Do4 – Si3.',
      'Mesures 9 à 11 : la même chose, en descendant d’un ton à chaque mesure.',
      'Mesure 12 : La3 (noire pointée), Ré3 (croche), Ré3 (blanche) — le grand saut vers le bas sur « ri-a ».',
      'Mesures 9 à 12, mode « Rythme » à 60 %, puis 70 %.',
    ],
    conseils: ['Même doigté à chaque marche : blanche avec le 4, puis 5-4-3-2 pour les croches. La main descend d’une touche à chaque mesure.'],
    pieges: ['Mesure 10 : les croches commencent sur Ré4 (pas sur Mi4) — le dessin est décalé d’un ton vers le bas.', 'Tenir la blanche ses deux temps entiers avant de lancer les croches.'],
    saviezVous: 'Répéter un dessin à des hauteurs différentes s’appelle une « marche harmonique » (ou séquence). C’est un procédé très ancien : l’oreille reconnaît le dessin et prend plaisir à le suivre qui descend, comme un écho qui s’éloigne du ciel vers la terre.',
    passage: { de: 9, a: 12 },
    depart: { mains: 'droite', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'droite' },
  },
  {
    titre: 'Gloria ! — la main gauche',
    objectif: 'Jouer l’accompagnement de la vocalise (mesures 9 à 12), main gauche seule.',
    nouveau: ['Les octaves brisées changent d’accord plus souvent : Sol, Mi mineur, La mineur, Ré…', 'De nouvelles notes : Si2, Mi2, La1, La2'],
    echauffement: ['Plaquez les accords de basse, une blanche chacun : Sol – Mi mineur – La mineur – Ré – Sol – Mi mineur – Ré – Ré.'],
    etapes: ['Mesures 9 à 12, mode « Attente ».', 'Puis mode « Rythme » à 60 %, puis 70 %.'],
    conseils: ['Regardez d’abord la note grave de chaque groupe de quatre croches : c’est elle qui dit l’accord.'],
    pieges: ['Mesure 12 : le dernier groupe monte La2 – Fa♯2 au lieu de répéter le même dessin.'],
    saviezVous: 'Pendant que la mélodie descend par marches, la basse change d’accord presque à chaque demi-mesure : c’est ce qui donne au refrain son élan, plus riche que le couplet qui reste sur deux accords.',
    passage: { de: 9, a: 12 },
    depart: { mains: 'gauche', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'gauche' },
  },
  {
    titre: 'Gloria ! — les deux mains',
    objectif: 'Réunir les deux mains dans la vocalise (mesures 9 à 12).',
    nouveau: ['Croches contre croches : les deux mains jouent ensemble, note contre note, sur la 2ᵉ moitié de chaque mesure'],
    echauffement: ['Mesure 9, 3ᵉ et 4ᵉ temps seulement, mains ensemble : quatre croches à droite, quatre à gauche, lentement.'],
    etapes: ['Mesures 9 à 12, deux mains, mode « Attente ».', 'Puis mode « Rythme » à 60 %, puis 70 %.'],
    conseils: ['Pendant la blanche de la droite, écoutez la gauche continuer : la blanche ne doit pas « s’arrêter » le mouvement.'],
    pieges: ['Ralentir à chaque groupe de croches de la droite : gardez la pulsation de la main gauche comme guide.'],
    saviezVous: 'Dans la version anglaise, « Angels We Have Heard on High », le refrain latin est resté le même : partout dans le monde, on chante cette vocalise sur le même « Gloria ».',
    passage: { de: 9, a: 12 },
    depart: { mains: 'deux', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'deux' },
  },
  {
    titre: '« In excelsis Deo » — les accords',
    objectif: 'Jouer la fin du refrain en accords (mesures 13 à 16), main droite seule.',
    nouveau: ['Des accords de trois notes à la main droite', 'Le Sol3 tenu pendant six temps et demi (mesures 15–16)'],
    echauffement: ['Plaquez lentement les accords des mesures 13–14 : Fa♯-La, Ré-Sol-Si, Mi-Sol-Do, Ré-Sol-Si, Do-Fa♯-La.'],
    etapes: ['Mesures 13 à 14, mode « Attente » : posez les trois doigts en même temps.', 'Mesures 13 à 16, mode « Rythme » à 60 %, puis 70 % — comptez bien la note tenue.'],
    conseils: ['Doigtés : Ré-Sol-Si = 1-3-5, Mi-Sol-Do = 1-2-5, Do-Fa♯-La = 1-3-5. La note du dessus (la mélodie) un peu plus fort.'],
    pieges: ['Mesure 13 : le premier temps est une note seule (Mi3), les accords commencent au 2ᵉ temps.', 'Lâcher le Sol3 trop tôt : il dure jusqu’au milieu de la mesure 16.'],
    saviezVous: 'Les deux derniers accords (mesure 14) forment une « cadence parfaite » : un accord de sol posé sur la basse Ré, puis l’accord de ré avec Do (Ré7), et enfin le retour sur sol. C’est la manière la plus affirmée de dire « fin de phrase » en musique tonale.',
    passage: { de: 13, a: 16 },
    depart: { mains: 'droite', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'droite' },
  },
  {
    titre: '« In excelsis Deo » — les deux mains',
    objectif: 'Jouer la fin du refrain avec la basse et le petit interlude (mesures 13 à 16).',
    nouveau: ['Une basse qui descend en noires : Sol, Fa♯, Mi, Do, Ré', 'Le saut d’octave de la basse (Ré2 – Ré1)', 'L’interlude : la main gauche reprend ses croches pendant que la droite tient le Sol'],
    echauffement: ['Main gauche seule, mesures 13–14 : Sol2 – Fa♯2 – Mi2 – Do2 – Ré2 – Ré1 (blanche) – Ré2.'],
    etapes: ['Mesures 13 à 14, deux mains, mode « Attente ».', 'Mesures 13 à 16, mode « Rythme » à 60 %, puis 70 %.'],
    conseils: ['Le Ré1 grave de la mesure 14 : préparez-le en avance, le bras descend pendant l’accord précédent.'],
    pieges: ['Mesures 15–16 : la main gauche joue La2 et Si2 dans ses croches (pas Sol2 comme dans le couplet).'],
    saviezVous: 'Le Ré grave tenu sous l’accord de sol, c’est ce qu’on appelle « l’accord de quarte et sixte de cadence » : la basse annonce déjà la dominante, et l’oreille attend la résolution vers sol.',
    passage: { de: 13, a: 16 },
    depart: { mains: 'deux', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Couplet et refrain enchaînés',
    objectif: 'Jouer le premier couplet et le premier refrain d’un trait (mesures 1 à 16).',
    nouveau: ['Le passage du couplet au refrain (mesures 8–9) : de la position de cinq notes à la vocalise qui monte jusqu’au Mi4'],
    echauffement: ['Mesures 8 et 9 seules, deux mains, trois fois.'],
    etapes: ['Mesures 1 à 16, deux mains, mode « Rythme » à 70 %, puis 80 %.'],
    conseils: ['Pensez en deux grandes phrases : le couplet raconte, le refrain s’envole.'],
    pieges: ['Mesure 8 : la mélodie s’arrête sur Si3 et laisse un temps de silence — gardez-le, c’est la respiration avant le Gloria.'],
    saviezVous: 'Couplet calme, refrain éclatant : cette alternance est celle de très nombreux noëls populaires. Le refrain, identique à chaque fois, est la partie que tout le monde reprend en chœur.',
    passage: { de: 1, a: 16 },
    depart: { mains: 'deux', mode: 'rythme', tempoPct: 70 },
    critere: { mode: 'rythme', tempoPct: 80, precision: 0.9, mains: 'deux' },
  },
  // —— Couplet 2 (m17–24)
  {
    titre: 'Deuxième couplet — la mélodie en tierces',
    objectif: 'Jouer le deuxième couplet (mesures 17 à 24), où la mélodie est souvent doublée par une deuxième voix, main droite seule.',
    nouveau: ['Des notes doubles : la mélodie et une voix en dessous (Sol-Si, Fa♯-Si, Si-Ré)', 'Mélodie un peu variée : « Si – Si/La – Si » devient « Si – Si – Si »'],
    echauffement: ['Tierces en position : Sol-Si, La-Do, Si-Ré, puis retour, doigtés 1-3, 2-4, 3-5.'],
    etapes: ['Mesures 17 à 20, mode « Attente » : vérifiez les deux notes de chaque accord.', 'Mesures 17 à 24, mode « Rythme » à 60 %, puis 70 %.'],
    conseils: ['Faites ressortir la note du dessus (la mélodie) : le 3ᵉ ou le 5ᵉ doigt appuie un peu plus que le pouce.'],
    pieges: ['Mesure 19 : Fa♯-Si (une quarte) au milieu de deux Sol-Si — seul le pouce bouge.'],
    saviezVous: 'Doubler une mélodie à la tierce inférieure est l’harmonisation la plus naturelle à l’oreille : c’est souvent ce que fait spontanément une deuxième voix qui chante avec la première.',
    passage: { de: 17, a: 24 },
    depart: { mains: 'droite', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'droite' },
  },
  {
    titre: 'Deuxième couplet — les deux mains',
    objectif: 'Jouer le deuxième couplet complet (mesures 17 à 24).',
    nouveau: ['Notes doubles à droite et octaves brisées à gauche ensemble'],
    echauffement: ['Mesure 19, mains ensemble, trois fois.'],
    etapes: ['Mesures 17 à 24, deux mains, mode « Attente », puis « Rythme » à 60 % et 70 %.'],
    conseils: ['La main gauche est la même qu’au premier couplet : laissez-la jouer « toute seule » et concentrez-vous sur la droite.'],
    pieges: ['Durcir le son avec les notes doubles : gardez le poignet souple.'],
    saviezVous: 'Votre arrangement suit le principe du chant à plusieurs couplets : la même musique revient, mais elle s’enrichit pour éviter la monotonie. Ici, la deuxième voix entre au deuxième couplet.',
    passage: { de: 17, a: 24 },
    depart: { mains: 'deux', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'deux' },
  },
  // —— Refrains 2 et 3 (m25–37)
  {
    titre: 'Deuxième refrain',
    objectif: 'Jouer le deuxième refrain (mesures 25 à 30), deux mains.',
    nouveau: ['Le refrain sans son interlude : il enchaîne directement sur le troisième refrain', 'Mesure 29 : le premier temps est Sol3 (et non Mi3 comme à la mesure 13)'],
    echauffement: ['Mesures 29–30, main droite seule : les accords, lentement.'],
    etapes: ['Main droite seule, mesures 25 à 30, mode « Attente ».', 'Deux mains, mode « Attente », puis « Rythme » à 60 % et 70 %.'],
    conseils: ['Vous connaissez déjà ce refrain : cherchez les petites différences avec le premier (mesures 26, 29 et 30 de la main gauche).'],
    pieges: ['Mesure 30 : la main gauche alterne Ré2 et Ré1 en noires, sans croches.'],
    saviezVous: 'Dans beaucoup de recueils, le refrain est chanté deux fois de suite après chaque couplet. Votre arrangement termine justement par deux refrains enchaînés, pour une fin en apothéose.',
    passage: { de: 25, a: 30 },
    depart: { mains: 'droite', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Dernier refrain et accord final',
    objectif: 'Jouer le dernier refrain jusqu’au grand accord final (mesures 31 à 37).',
    nouveau: ['La croche Do3 à la fin de la mesure 36, qui mène à l’accord final', 'L’accord final des deux mains : Si-Ré-Sol à droite, Sol-Ré-Sol à gauche, une ronde'],
    echauffement: ['Plaquez l’accord final des deux mains et écoutez-le résonner jusqu’au bout.'],
    etapes: ['Mesures 35 à 37, deux mains, mode « Attente ».', 'Mesures 31 à 37, mode « Rythme » à 60 %, puis 70 %.'],
    conseils: ['Un léger ralenti sur les deux dernières mesures, puis laissez sonner l’accord final.'],
    pieges: ['Mesure 36 : l’accord Ré-Fa♯-La dure un temps et demi, puis vient la croche Do3.'],
    saviezVous: 'Finir sur l’accord de sol avec le Sol à la basse et à l’aigu, c’est terminer sur la note de « repos » absolu de la tonalité : la tonique.',
    passage: { de: 31, a: 37 },
    depart: { mains: 'deux', mode: 'attente', tempoPct: 60 },
    critere: { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Les trois refrains',
    objectif: 'Enchaîner le deuxième et le troisième refrain jusqu’à la fin (mesures 25 à 37).',
    nouveau: ['Deux refrains enchaînés : endurance et concentration'],
    echauffement: ['Mesures 30–31 (le passage d’un refrain à l’autre), deux mains, trois fois.'],
    etapes: ['Mesures 25 à 37, deux mains, mode « Rythme » à 70 %, puis 80 %.'],
    conseils: ['Faites un crescendo : le deuxième refrain mezzo forte, le dernier forte.'],
    pieges: ['La fatigue de la main droite dans les accords : relâchez la main à chaque blanche.'],
    saviezVous: 'Dans les églises, ce refrain est souvent chanté de plus en plus fort à chaque reprise, jusqu’à ce que toute l’assemblée chante avec le chœur.',
    passage: { de: 25, a: 37 },
    depart: { mains: 'deux', mode: 'rythme', tempoPct: 70 },
    critere: { mode: 'rythme', tempoPct: 80, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Deuxième moitié du morceau',
    objectif: 'Jouer du deuxième couplet jusqu’à la fin (mesures 17 à 37).',
    nouveau: ['Vingt et une mesures d’un seul tenant'],
    echauffement: ['Mesures 24–25 (couplet → refrain), deux mains, trois fois.'],
    etapes: ['Mesures 17 à 37, deux mains, mode « Rythme » à 70 %, puis 80 %.'],
    conseils: ['Respirez à chaque fin de phrase (mesures 20, 24, 30) comme le ferait un chanteur.'],
    pieges: ['Se précipiter dans les refrains : la vocalise doit rester souple et chantante.'],
    saviezVous: 'Le texte de ce noël a connu beaucoup de versions : selon les recueils, on trouve plus ou moins de couplets et des paroles un peu différentes. La musique, elle, est restée remarquablement stable.',
    passage: { de: 17, a: 37 },
    depart: { mains: 'deux', mode: 'rythme', tempoPct: 70 },
    critere: { mode: 'rythme', tempoPct: 80, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Tout le morceau, version allégée',
    objectif: 'Parcourir le morceau entier (mesures 1 à 37) avec la mélodie seule et la basse seule.',
    nouveau: ['La vue d’ensemble : la forme entière dans les doigts'],
    echauffement: ['Gamme de sol majeur, deux mains, une octave.'],
    etapes: ['Mesures 1 à 37, mélodie et basse, mode « Rythme » à 70 %, puis 80 %.'],
    conseils: ['Cette version sert à fixer la mémoire du chemin : couplet, refrain, couplet, refrain, refrain.'],
    pieges: ['Oublier le Sol tenu de la mesure 15 et sa respiration.'],
    saviezVous: 'Travailler une version simplifiée du morceau entier, avant la vraie partition, c’est une technique de professionnel : on apprend la « carte » avant de soigner chaque détail.',
    passage: { de: 1, a: 37 },
    alleger: { droite: 'melodie', gauche: 'basse' },
    depart: { mains: 'deux', mode: 'rythme', tempoPct: 70 },
    critere: { mode: 'rythme', tempoPct: 80, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Tout le morceau, vraie partition',
    objectif: 'Jouer le morceau entier (mesures 1 à 37), deux mains, à 80 %.',
    nouveau: ['Les 37 mesures avec toutes leurs notes'],
    echauffement: ['Les passages délicats : mesures 8–9, 14–15 et 36–37.'],
    etapes: ['Mesures 1 à 37, deux mains, mode « Rythme » à 75 %, puis 80 %.'],
    conseils: ['Si une section résiste, revenez à son niveau pour la consolider, puis réessayez le tout.'],
    pieges: ['Jouer tout au même volume : couplets doux, refrains éclatants.'],
    saviezVous: 'Ce noël a aussi inspiré d’autres chants : en anglais, « Angels from the Realms of Glory » et « Angels We Have Heard on High » en sont des adaptations ou des cousins.',
    passage: { de: 1, a: 37 },
    depart: { mains: 'deux', mode: 'rythme', tempoPct: 75 },
    critere: { mode: 'rythme', tempoPct: 80, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Presque prêt : 90 %',
    objectif: 'Jouer tout le morceau à 90 % du tempo, avec les nuances.',
    nouveau: ['Les nuances : couplet 1 piano, refrain 1 mezzo forte, couplet 2 mezzo piano, refrains 2 et 3 forte'],
    echauffement: ['Mesure 9 seule, mains ensemble, au tempo.'],
    etapes: ['Mesures 1 à 37, deux mains, mode « Rythme » à 85 %, puis 90 %.'],
    conseils: ['Sur votre Pa700, essayez aussi un son d’orgue d’église ou de chœur : le noël retrouve sa couleur d’origine.'],
    pieges: ['Les croches de la vocalise qui se précipitent au tempo rapide : gardez-les égales.'],
    saviezVous: 'La plus ancienne publication connue de ce noël sous son titre actuel date de 1842 ; des recherches récentes en ont toutefois retrouvé une version antérieure, avec un autre premier vers.',
    passage: { de: 1, a: 37 },
    depart: { mains: 'deux', mode: 'rythme', tempoPct: 85 },
    critere: { mode: 'rythme', tempoPct: 90, precision: 0.9, mains: 'deux' },
  },
  {
    titre: 'Concert',
    objectif: 'Jouer « Les Anges dans nos campagnes » en entier, au vrai tempo, avec la joie d’un jour de fête.',
    nouveau: ['Le morceau complet au tempo (♩ = 90)', 'L’interprétation : chanter au piano, faire éclater les Gloria'],
    echauffement: ['Gamme de sol majeur, puis le premier refrain seul, au tempo.'],
    etapes: [
      'Mesures 1 à 37, deux mains, mode « Rythme » à 95 %, puis 100 %.',
      'Enregistrez-vous (votre Pa700 sait enregistrer) et réécoutez : la mélodie chante-t-elle au-dessus de tout ?',
    ],
    conseils: ['Jouez-le pour quelqu’un : c’est un morceau fait pour être partagé.'],
    pieges: ['Penser « notes » au lieu de « chant » : imaginez les paroles en jouant.'],
    saviezVous: 'Ce noël se chante depuis près de deux siècles en France, au Québec, en Belgique et, traduit, dans tout le monde anglophone. En le jouant, vous rejoignez une très longue chaîne de musiciens.',
    passage: { de: 1, a: 37 },
    depart: { mains: 'deux', mode: 'rythme', tempoPct: 95 },
    critere: { mode: 'rythme', tempoPct: 100, precision: 0.9, mains: 'deux' },
  },
];

export const ANGES: Chantier = {
  id: 'anges-gloria',
  titre: 'Les Anges dans nos campagnes',
  sousTitre: 'Noël traditionnel français — « Gloria in excelsis Deo » · arrangement pour piano en sol majeur (votre fichier MIDI)',
  presentation: [
    '« Les Anges dans nos campagnes » est un noël traditionnel français, d’auteur inconnu, connu dans le monde entier pour son refrain latin « Gloria in excelsis Deo » et sa longue vocalise qui descend par marches.',
    'Votre arrangement pour piano est en sol majeur, à 4 temps (♩ = 90). Il compte 37 mesures : un couplet et un refrain, un deuxième couplet harmonisé en tierces, puis deux refrains enchaînés et un accord final.',
  ],
  grille: {
    accords: ['Couplet 1 · m1–8', 'Refrain 1 · m9–16', 'Couplet 2 · m17–24', 'Refrain 2 · m25–30', 'Refrain 3 · m31–37'],
    explication: 'Les cinq parties du morceau. Couplets et refrains s’apprennent d’abord main par main, puis à deux mains, avant d’être enchaînés.',
  },
  plan: [
    { mesures: '1–8', contenu: 'Couplet 1 — mélodie seule en position de cinq notes, main gauche en octaves brisées' },
    { mesures: '9–12', contenu: 'Refrain 1 — la vocalise « Glo-o-o-o-ria » en marche descendante' },
    { mesures: '13–16', contenu: '« In excelsis Deo » en accords, cadence parfaite, Sol tenu et petit interlude' },
    { mesures: '17–24', contenu: 'Couplet 2 — la mélodie doublée par une deuxième voix (tierces)' },
    { mesures: '25–30', contenu: 'Refrain 2 — enchaîné directement sur le refrain 3' },
    { mesures: '31–37', contenu: 'Refrain 3 et accord final' },
  ],
  clavier: { de: 36, a: 96 },
  fichier: {
    import: { grille: 'dc', combler: 1 },
    explication: 'Importez le fichier « gloria-in-excelsis-deo-christmas.mid » (37 mesures). Ses notes restent uniquement dans votre navigateur.',
    verifier,
  },
  ecouter: [
    { titre: 'Les Anges dans nos campagnes — chœur', recherche: 'Les Anges dans nos campagnes chorale' },
    { titre: 'Angels We Have Heard on High — chœur (version anglaise)', recherche: 'Angels We Have Heard on High choir' },
    { titre: 'Les Anges dans nos campagnes — piano', recherche: 'Les Anges dans nos campagnes piano' },
  ],
  niveaux: NIVEAUX.map((x, i) => ({ ...x, numero: i })),
};
