import type { Morceau } from './types';

/**
 * La réserve de morceaux. Règles (voir docs/superpowers/specs/2026-12-06-morceaux-etape1-design.md) :
 * œuvres libres de droits uniquement, partitions écrites par Claude, mélodie vérifiée contre une source publique,
 * accompagnement simplifié signalé. Les tests vérifient que chaque mesure est complète.
 */
export const RESERVE: Morceau[] = [
  {
    id: 'au-clair-de-la-lune',
    titre: 'Au clair de la lune',
    compositeur: 'Traditionnel',
    epoque: 'XVIIIe siècle',
    niveau: 1,
    chiffrage: '4/4',
    tempo: 90,
    presentation: 'Le plus populaire des airs français : cinq notes à peine, en noires et en blanches, et une petite descente au milieu.',
    source: 'J.-B. Weckerlin, Chansons et rondes enfantines, Garnier, 1870 (Wikisource) — mélodie vérifiée note à note.',
    adaptation: 'Transposé de sol majeur en do majeur.',
    mainDroite:
      'Do3:n Do3 Do3 Ré3 | Mi3:b Ré3 | Do3:n Mi3 Ré3 Ré3 | Do3:n -:n -:b | '
      + 'Ré3:n Ré3 Ré3 Ré3 | La2:b La2 | Ré3:n Do3 Si2 La2 | Sol2:b -:n - | '
      + 'Do3:n Do3 Do3 Ré3 | Mi3:b Ré3 | Do3:n Mi3 Ré3 Ré3 | Do3:b -:n -',
    mainGauche:
      'Do2:r | Do2:b Sol1 | Do2:b Sol1 | Do2:r | '
      + 'Sol1:r | Ré2:r | Sol1:b Ré2 | Sol1:r | '
      + 'Do2:r | Do2:b Sol1 | Do2:b Sol1 | Do2:b -:b',
    accompagnement: 'Accompagnement simplifié (Claude) : une ou deux basses par mesure.',
    rechercheYoutube: 'Au clair de la lune piano',
  },
  {
    id: 'ah-vous-dirai-je-maman',
    titre: 'Ah ! vous dirai-je, maman',
    compositeur: 'Traditionnel',
    epoque: 'air publié en 1761',
    niveau: 1,
    chiffrage: '4/4',
    tempo: 96,
    presentation: 'L’air que Mozart a varié douze fois (et que les anglophones chantent sur « Twinkle, twinkle, little star »). Une sixte pour commencer, puis une descente note par note.',
    source: 'Mélodie traditionnelle (Recueil d’airs choisis, fin XVIIIe s.), telle que l’expose Mozart dans ses Variations K. 265 — vérifiée contre la version traditionnelle.',
    mainDroite:
      'Do3:n Do3 Sol3 Sol3 | La3:n La3 Sol3:b | Fa3:n Fa3 Mi3 Mi3 | Ré3:n Ré3 Do3:b | '
      + 'Sol3:n Sol3 Fa3 Fa3 | Mi3:n Mi3 Ré3:b | Sol3:n Sol3 Fa3 Fa3 | Mi3:n Mi3 Ré3:b | '
      + 'Do3:n Do3 Sol3 Sol3 | La3:n La3 Sol3:b | Fa3:n Fa3 Mi3 Mi3 | Ré3:n Ré3 Do3:b',
    mainGauche:
      'Do2:r | Fa1:b Do2 | Fa1:b Do2 | Sol1:b Do2 | '
      + 'Do2:b Sol1 | Do2:b Sol1 | Do2:b Sol1 | Do2:b Sol1 | '
      + 'Do2:r | Fa1:b Do2 | Fa1:b Do2 | Sol1:b Do2',
    accompagnement: 'Accompagnement simplifié (Claude) : une basse par demi-mesure.',
    rechercheYoutube: 'Ah vous dirai-je maman piano',
  },
  {
    id: 'frere-jacques',
    titre: 'Frère Jacques',
    compositeur: 'Traditionnel',
    epoque: 'XVIIIe siècle',
    niveau: 2,
    chiffrage: '4/4',
    tempo: 100,
    presentation: 'Le célèbre canon : chaque phrase est jouée deux fois. Les premières croches arrivent dans « Sonnez les matines ».',
    source: 'Mélodie traditionnelle (canon français du XVIIIe s.) — vérifiée contre la version traditionnelle.',
    mainDroite:
      'Do3:n Ré3 Mi3 Do3 | Do3:n Ré3 Mi3 Do3 | Mi3:n Fa3 Sol3:b | Mi3:n Fa3 Sol3:b | '
      + 'Sol3:c La3 Sol3 Fa3 Mi3:n Do3 | Sol3:c La3 Sol3 Fa3 Mi3:n Do3 | Do3:n Sol2 Do3:b | Do3:n Sol2 Do3:b',
    mainGauche:
      'Do2:b Sol1 | Do2:b Sol1 | Do2:b Sol1 | Do2:b Sol1 | '
      + 'Do2:b Sol1 | Do2:b Sol1 | Do2:b Sol1 | Do2:r',
    accompagnement: 'Accompagnement simplifié (Claude) : tout le canon repose sur l’accord de do.',
    rechercheYoutube: 'Frère Jacques piano',
  },
  {
    id: 'ode-a-la-joie',
    titre: 'Ode à la joie',
    compositeur: 'Ludwig van Beethoven',
    epoque: '1824 — Symphonie n° 9, finale',
    niveau: 2,
    chiffrage: '4/4',
    tempo: 100,
    presentation: 'Le thème le plus célèbre de Beethoven, devenu l’hymne européen. Il avance presque toujours par notes voisines ; attention à la noire pointée suivie d’une croche.',
    source: 'Thème du finale de la Symphonie n° 9 (1824) — vérifié contre la version de référence du thème.',
    adaptation: 'Thème seul, transposé de ré majeur en do majeur.',
    mainDroite:
      'Mi3:n Mi3 Fa3 Sol3 | Sol3:n Fa3 Mi3 Ré3 | Do3:n Do3 Ré3 Mi3 | Mi3:n. Ré3:c Ré3:b | '
      + 'Mi3:n Mi3 Fa3 Sol3 | Sol3:n Fa3 Mi3 Ré3 | Do3:n Do3 Ré3 Mi3 | Ré3:n. Do3:c Do3:b | '
      + 'Ré3:n Ré3 Mi3 Do3 | Ré3:n Mi3:c Fa3 Mi3:n Do3 | Ré3:n Mi3:c Fa3 Mi3:n Ré3 | Do3:n Ré3 Sol2:b | '
      + 'Mi3:n Mi3 Fa3 Sol3 | Sol3:n Fa3 Mi3 Ré3 | Do3:n Do3 Ré3 Mi3 | Ré3:n. Do3:c Do3:b',
    mainGauche:
      'Do2:r | Sol1:r | Do2:r | Sol1:r | '
      + 'Do2:r | Sol1:r | Do2:r | Sol1:b Do2 | '
      + 'Sol1:r | Sol1:b Do2 | Sol1:r | Do2:b Sol1 | '
      + 'Do2:r | Sol1:r | Do2:r | Sol1:b Do2',
    accompagnement: 'Accompagnement simplifié (Claude) : les basses do et sol.',
    rechercheYoutube: 'Ode à la joie piano Beethoven',
  },
  {
    id: 'menuet-en-sol',
    titre: 'Menuet en sol',
    compositeur: 'Christian Petzold (longtemps attribué à J.-S. Bach)',
    epoque: 'vers 1725 — Petit livre d’Anna Magdalena Bach',
    niveau: 3,
    chiffrage: '3/4',
    tempo: 110,
    presentation: 'Le menuet que tous les pianistes ont joué. Une danse à trois temps, avec un Fa♯ à chaque fois (le morceau est en sol majeur) et une vraie main gauche.',
    source: 'Mutopia Project, d’après l’édition Bach-Gesellschaft (domaine public) — mélodie et basse vérifiées mesure par mesure.',
    adaptation: 'Première partie (16 mesures) ; l’appoggiature de la mesure 8 est omise ; les Fa♯ sont écrits sur chaque note, sans armure.',
    mainDroite:
      'Ré4:n Sol3:c La3 Si3 Do4 | Ré4:n Sol3 Sol3 | Mi4:n Do4:c Ré4 Mi4 Fa♯4 | Sol4:n Sol3 Sol3 | '
      + 'Do4:n Ré4:c Do4 Si3 La3 | Si3:n Do4:c Si3 La3 Sol3 | Fa♯3:n Sol3:c La3 Si3 Sol3 | La3:b. | '
      + 'Ré4:n Sol3:c La3 Si3 Do4 | Ré4:n Sol3 Sol3 | Mi4:n Do4:c Ré4 Mi4 Fa♯4 | Sol4:n Sol3 Sol3 | '
      + 'Do4:n Ré4:c Do4 Si3 La3 | Si3:n Do4:c Si3 La3 Sol3 | La3:n Si3:c La3 Sol3 Fa♯3 | Sol3:b.',
    mainGauche:
      'Sol2:b La2:n | Si2:b. | Do3:b. | Si2:b. | '
      + 'La2:b. | Sol2:b. | Ré3:n Si2 Sol2 | Ré3:n Ré2:c Do3 Si2 La2 | '
      + 'Si2:b La2:n | Sol2:n Si2 Sol2 | Do3:b. | Si2:n Do3:c Si2 La2 Sol2 | '
      + 'La2:b Fa♯2:n | Sol2:b Si2:n | Do3:n Ré3 Ré2 | Sol2:b Sol1:n',
    accompagnement: 'Main gauche de Petzold (la mesure 1 est allégée : l’accord devient une seule note).',
    rechercheYoutube: 'Menuet en sol Petzold Bach BWV Anh 114 piano',
  },
  {
    id: 'lettre-a-elise',
    titre: 'Lettre à Élise (thème)',
    compositeur: 'Ludwig van Beethoven',
    epoque: '1810 — Bagatelle WoO 59',
    niveau: 4,
    chiffrage: '3/8',
    tempo: 72,
    levee: 0.5,
    presentation: 'Le début du morceau de piano le plus célèbre : le balancement Mi–Ré♯, puis des arpèges qui passent d’une main à l’autre. Doubles croches et silences demandent un rythme précis.',
    source: 'Mutopia Project, d’après l’édition Breitkopf & Härtel (domaine public) — mélodie et basse vérifiées mesure par mesure.',
    adaptation: 'Les 8 premières mesures ; la dernière note est tenue pour conclure.',
    mainDroite:
      'Mi4:dc Ré♯4 | Mi4:dc Ré♯4 Mi4 Si3 Ré4 Do4 | La3:c -:dc Do3 Mi3 La3 | Si3:c -:dc Mi3 Sol♯3 Si3 | '
      + 'Do4:c -:dc Mi3 Mi4 Ré♯4 | Mi4:dc Ré♯4 Mi4 Si3 Ré4 Do4 | La3:c -:dc Do3 Mi3 La3 | '
      + 'Si3:c -:dc Mi3 Do4 Si3 | La3:n.',
    mainGauche:
      '-:c | -:n. | La1:dc Mi2 La2 -:dc -:c | Mi1:dc Mi2 Sol♯2 -:dc -:c | '
      + 'La1:dc Mi2 La2 -:dc -:c | -:n. | La1:dc Mi2 La2 -:dc -:c | '
      + 'Mi1:dc Mi2 Sol♯2 -:dc -:c | La1:dc Mi2 La2 -:dc -:c',
    accompagnement: 'Main gauche de Beethoven.',
    rechercheYoutube: 'Lettre à Élise Beethoven piano',
  },
];

export function morceauParId(id: string): Morceau | undefined {
  return RESERVE.find((m) => m.id === id);
}
