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
    id: 'un-choral-schumann',
    titre: 'Un choral',
    compositeur: 'Robert Schumann',
    epoque: '1848 — Album pour la jeunesse, op. 68 n° 4',
    niveau: 2,
    chiffrage: '4/4',
    tempo: 60,
    presentation: 'Schumann harmonise un vieux choral (« Freue dich, o meine Seele ») pour ses filles : la mélodie avance en blanches, tranquillement, pendant que la main gauche fait entendre une vraie ligne de basse. Idéal pour travailler le legato et le chant.',
    source: 'Mutopia Project (n° 782), d’après l’édition Peters (domaine public) — mélodie et basse vérifiées mesure par mesure.',
    adaptation: 'Mélodie et basse seules (les voix intérieures sont omises) ; la dernière basse est jouée à l’octave grave, comme aux mesures 8 et 16 ; les points d’orgue ne sont pas notés.',
    mainDroite:
      'Sol3:b La3 | Si3:b La3 | Sol3:b Fa♯3 | Mi3:b Ré3 | Sol3:b La3 | Si3:b Do4 | Si3:b La3 | Sol3:r | '
      + 'Sol3:b La3 | Si3:b La3 | Sol3:b Fa♯3 | Mi3:b Ré3 | Sol3:b La3 | Si3:b Do4 | Si3:b La3 | Sol3:r | '
      + 'Si3:b Do4 | Ré4:b Do4 | Si3:b La3 | Si3:r | Ré4:b Ré4 | Mi4:b Ré4 | Do4:b Si3 | La3:r | '
      + 'Si3:n Do4 Ré4:b | Do4:b Si3 | Sol3:b La3 | Si3:b Sol3 | Si3:n Do4 Ré4:b | Do4:b Si3 | La3:b La3 | Sol3:r',
    mainGauche:
      'Sol1:b Fa♯1 | Sol1:b Fa♯1 | Mi1:b Ré1 | La0:b Ré1 | Mi1:b Ré1 | Sol1:b Mi1 | Ré1:b Ré1 | Sol0:r | '
      + 'Sol1:b Fa♯1 | Sol1:b Fa♯1 | Mi1:b Ré1 | La0:b Ré1 | Mi1:b Ré1 | Sol1:b Mi1 | Ré1:b Ré1 | Sol0:r | '
      + 'Sol1:b La1 | Si1:b La1 | Sol1:b Do2:n Ré2 | Sol1:r | Sol1:b Si1 | Do2:b Si1 | La1:b Sol1 | Ré1:r | '
      + 'Sol1:n La1 Si1:b | Do2:b Sol1 | Do2:b La1 | Sol1:b Do1 | Sol1:n La1 Si1:b | La1:b Sol1 | Do2:b Ré2 | Sol0:r',
    accompagnement: 'Main gauche : la basse de Schumann (les voix intérieures de l’accord sont omises).',
    rechercheYoutube: 'Schumann Album for the Young op 68 no 4 Choral',
  },
  {
    id: 'gens-et-pays-lointains',
    titre: 'Gens et pays lointains',
    compositeur: 'Robert Schumann',
    epoque: '1838 — Scènes d’enfants, op. 15 n° 1',
    niveau: 2,
    chiffrage: '2/4',
    tempo: 66,
    presentation: 'La première des Scènes d’enfants : une mélodie qui rêve, avec un grand saut vers l’aigu et une croche pointée à chaque réponse. Huit mesures pour apprendre à chanter au piano.',
    source: 'Mutopia Project (n° 354), d’après « Leichte Stücke », 1900 (domaine public) — mélodie et basse vérifiées mesure par mesure.',
    adaptation: 'Les 8 premières mesures ; les triolets du milieu sont omis.',
    mainDroite:
      'Si3:n Sol4 | Fa♯4:c. Mi4:dc Ré4:n | Si3:n Sol4 | Fa♯4:c. Mi4:dc Ré4:n | '
      + 'Si3:n Sol4 | Mi4:c. Ré4:dc Do4:n | La3:n Ré4 | Si3:b',
    mainGauche:
      'Sol2:n Do♯2 | Ré2:n Fa♯2 | Sol2:n Do♯2 | Ré2:n Fa♯2 | '
      + 'Sol2:n Si1 | Do2:n Mi2 | Ré2:n Ré2 | Sol1:n Sol2',
    accompagnement: 'Accompagnement simplifié (Claude) : les notes de basse de Schumann, en noires ; les triolets qui remplissent l’harmonie sont omis.',
    rechercheYoutube: 'Schumann Von fremden Ländern und Menschen Kinderszenen',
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
    id: 'menuet-en-fa-mozart',
    titre: 'Menuet en fa',
    compositeur: 'Wolfgang Amadeus Mozart',
    epoque: '1762 — K. 2, écrit à 6 ans',
    niveau: 3,
    chiffrage: '3/4',
    tempo: 104,
    presentation: 'L’un des tout premiers morceaux de Mozart, noté par son père quand il avait six ans : deux croches qui montent, deux noires répétées, et la phrase recommence un ton plus bas. Les Si♭ (le morceau est en fa majeur) sont écrits sur chaque note.',
    source: 'Mutopia Project (n° 1770), d’après l’édition Breitkopf & Härtel (domaine public) — mélodie vérifiée note à note sur le fichier LilyPond.',
    adaptation: 'Les reprises ne sont pas répétées ; le triolet de la mesure 7 devient deux croches (do–sol).',
    mainDroite:
      'Fa4:c La4 Do4:n Do4 | Ré4:c Fa4 Si♭3:n Si♭3 | La3:c Do4 Fa3:n Mi3 | Mi3:b Fa3:n | '
      + 'Do3:c Mi3 Sol3:n Sol3 | Do3:c Fa3 La3:n La3 | Do3:c Sol3 Si♭3:n La3 | La3:b Sol3:n | '
      + 'Do4:c Mi♭4 La3:n La3 | Si♭3:c Ré4 Sol3:n Sol3 | La3:c Do4 Fa♯3:n Fa♯3 | Fa♯3:b Sol3:n | '
      + 'Si♭3:c Ré4 Sol3:n Sol3 | La3:c Do4 Fa3:n Fa3 | Sol3:c Si♭3 Mi3:n Mi3 | Mi3:b Fa3:n | '
      + 'Fa4:c La4 Do4:n Do4 | Ré4:c Fa4 Si♭3:n Si♭3 | La3:c Do4 Fa3:n Mi3 | Mi3:b Fa3:n | '
      + 'Fa4:c La4 Do4:n Do4 | Ré4:c Fa4 Si♭3:n Si♭3 | La3:c Do4 Fa3:n Mi3 | Mi3:b Fa3:n',
    mainGauche:
      'Fa2:b La2:n | Si♭2:b. | Do3:b Do2:n | Fa2:n Do2 Fa1 | '
      + 'Do2:b. | Do2:b. | Do2:n Mi2 Fa2 | Do2:n Sol1 Do1 | '
      + 'Fa♯2:b. | Sol2:b. | Ré2:b. | Sol1:b. | '
      + 'Mi2:b. | Fa2:b. | Si♭1:n Do2 Do1 | Fa1:n Do2 Fa1 | '
      + 'Fa2:b La2:n | Si♭2:b. | Do3:b Do2:n | Fa2:n Do2 Fa1 | '
      + 'Fa2:b La2:n | Si♭2:b. | Do3:b Do2:n | Fa2:n Do2 Fa1',
    accompagnement: 'Accompagnement simplifié (Claude), d’après les basses de Mozart : une basse par temps ou par mesure.',
    rechercheYoutube: 'Mozart Minuet in F K. 2 piano',
  },
  {
    id: 'sonatine-clementi',
    titre: 'Sonatine en do (début)',
    compositeur: 'Muzio Clementi',
    epoque: '1797 — Sonatine op. 36 n° 1, 1er mouvement',
    niveau: 3,
    chiffrage: '4/4',
    tempo: 112,
    presentation: 'La sonatine que tous les élèves pianistes rencontrent : un accord de do qu’on égrène, des gammes qui montent jusqu’au do aigu, et la première partie qui conclut en sol majeur (avec des Fa♯).',
    source: 'Mutopia Project (n° 804), d’après le « Sonatina Album » Schirmer, 1893 (domaine public) — main droite vérifiée mesure par mesure.',
    adaptation: 'Les 15 premières mesures (exposition) ; écrit en 4/4 au lieu de la mesure à 2/2 de l’original.',
    mainDroite:
      'Do4:n Mi4:c Do4 Sol3:n Sol3 | Do4:n Mi4:c Do4 Sol3:n Sol4 | Fa4:c Mi4 Ré4 Do4 Si3 Do4 Si3 Do4 | Ré4:c Do4 Si3 La3 Sol3:n -:n | '
      + 'Do4:n Mi4:c Do4 Sol3:n Sol3 | Mi4:n Sol4:c Mi4 Do4:n Mi4:c Do4 | Ré4:c Si3 Do4 La3 Si3 Sol3 La3 Fa♯3 | Sol3:c La3 Si3 Do4 Ré4 Mi4 Fa♯4 Sol4 | '
      + 'La3:n La4 La4 La4 | Si3:c Do4 Ré4 Mi4 Fa♯4 Sol4 La4 Si4 | Do4:n Do5 Do5 Do5 | Ré4:c Sol4 Si4 Ré5 Do5 Si4 La4 Sol4 | '
      + 'Fa♯4:c Mi4 Sol4 Fa♯4 La4 Sol4 Fa♯4 Mi4 | Mi4:c Ré4 Do4 Si3 Ré4 Do4 Si3 La3 | Sol3:b -:b',
    mainGauche:
      'Do2:n -:n -:b | Do2:n -:n -:b | Do2:n -:n Do2:n -:n | Sol1:n -:n Sol2:c Fa2 Mi2 Ré2 | '
      + 'Do2:n -:n -:b | Do3:n -:n -:n Fa♯2:n | Sol2:n Do2 Ré2 Ré1 | Sol1:n -:n -:b | '
      + 'Fa♯2:c Ré3 La2 Ré3 Fa♯2 Ré3 La2 Ré3 | Sol2:n -:n -:b | La2:c Ré3 Do3 Ré3 La2 Ré3 Do3 Ré3 | Si2:n -:n -:b | '
      + 'Do3:n -:n Do2:n -:n | Ré2:n -:n Ré1:n -:n | Sol1:c Si1 Ré2 Sol2 Ré1:n -:n',
    accompagnement: 'Main gauche : la voix grave de Clementi (les notes d’accord au-dessus d’elle sont omises).',
    rechercheYoutube: 'Clementi Sonatina op 36 no 1 first movement',
  },
  {
    id: 'menuet-haendel',
    titre: 'Menuet en ré',
    compositeur: 'Georg Friedrich Haendel',
    epoque: 'XVIIIe siècle — Pièces d’Aylesford, Menuet II',
    niveau: 3,
    chiffrage: '3/4',
    tempo: 104,
    presentation: 'Un petit menuet de Haendel (le compositeur de votre Passacaille) : la main droite tourne autour du Fa♯, la main gauche marche note par note puis double ses basses à l’octave. Le morceau est en ré majeur : Fa♯ et Do♯ sont écrits sur chaque note.',
    source: 'Mutopia Project (n° 158), d’après l’édition Schott, 1930 (domaine public) — mélodie et basse vérifiées mesure par mesure.',
    adaptation: 'Les reprises ne sont pas répétées ; les notes d’accord de la main droite sont omises.',
    mainDroite:
      'Fa♯4:n Sol4 Fa♯4 | Fa♯4:c Mi4 Fa♯4 Do♯4 Ré4 Do♯4 | Ré4:c Mi4 Fa♯4:n Mi4 | Fa♯4:n Mi4:c Fa♯4 Ré4 Mi4 | '
      + 'Fa♯4:n Sol4 Fa♯4 | Mi4:n Fa♯4:c Do♯4 Ré4:n | Mi4:n Fa♯4 Mi4 | Ré4:b. | '
      + 'Fa♯4:c Sol4 La4:n La4 | La4:n Si4:c La4 Sol4 Fa♯4 | Mi4:c Fa♯4 Sol4:n Sol4 | Sol4:n La4:c Sol4 Fa♯4 Mi4 | '
      + 'Fa♯4:n Sol4:c Fa♯4 Mi4 Ré4 | Mi4:n Fa♯4:c Mi4 Ré4 Do♯4 | Si3:n La4 Sol♯4 | La4:n Sol♯4:c Fa♯4 Mi4 Ré4 | '
      + 'Do♯4:n Do♯4:c Ré4 Mi4:n | La3:b. | La3:n Sol4 Fa♯4 | Mi4:n Fa♯4:c Do♯4 Ré4 Do♯4 | '
      + 'Ré4:c Mi4 Fa♯4:n Mi4 | Fa♯4:n Mi4:c Fa♯4 Ré4 Mi4 | Fa♯4:n Sol4 Fa♯4 | Mi4:n Fa♯4:c Do♯4 Ré4:n | '
      + 'Mi4:n Fa♯4 Mi4:c Ré4 | Ré4:b.',
    mainGauche:
      'Ré2:n Mi2 Fa♯2 | Sol2:n La2 Si2 | Sol2:n La2 La1 | Ré2:n La1 Ré1 | '
      + 'Ré1+Ré2:n Mi1+Mi2 Fa♯1+Fa♯2 | Sol1+Sol2:n La1+La2 Si1+Si2 | Sol1+Sol2:n La1+La2 La1 | Ré1+Ré2:n La1 Ré1 | '
      + 'Ré2:n Fa♯2 La2 | Ré3:b. | Mi2:n Mi3 Ré3 | Do♯3:n Si2 La2 | '
      + 'Ré3:n Ré2 Ré3 | Do♯3:n Si2 La2 | Ré3:n Si2 Mi3 | La2:b. | '
      + 'La1:n La2 Sol2 | Fa♯2:n Fa♯2:c Sol2 La2:n | Ré2:n Mi2 Fa♯2 | Sol2:n La2 Si2 | '
      + 'Sol2:n La2 La1 | Ré2:n La2 Si2 | Ré1+Ré2:n Mi1+Mi2 Fa♯1+Fa♯2 | Sol1+Sol2:n La1+La2 Si1+Si2 | '
      + 'Sol1+Sol2:n La1+La2 La0+La1 | Ré1+Ré2:b.',
    accompagnement: 'Main gauche de Haendel.',
    rechercheYoutube: 'Handel Aylesford Pieces Menuet II D major',
  },
  {
    id: 'gai-laboureur',
    melodieMainGauche: true,
    titre: 'Le gai laboureur',
    compositeur: 'Robert Schumann',
    epoque: '1848 — Album pour la jeunesse, op. 68 n° 10',
    niveau: 3,
    chiffrage: '4/4',
    tempo: 104,
    levee: 0.5,
    presentation: 'Le paysan rentre des champs en chantant… à la main gauche ! C’est la mélodie qui est en clé de fa, pendant que la main droite répond par de petits accords à contretemps. Parfait pour faire chanter la main gauche.',
    source: 'Mutopia Project (n° 659), d’après l’édition Peters (domaine public) — mélodie (main gauche) vérifiée mesure par mesure.',
    adaptation: 'Les 10 premières mesures ; la contre-mélodie de la main droite (mesures 9-10) est omise et la dernière note est tenue pour conclure.',
    mainDroite:
      '-:c | -:c Do3+Fa3+La3:c Do3+Fa3+La3 -:c -:c Fa3+La3+Do4:c Fa3+La3+Do4 -:c | '
      + '-:c Fa3+Si♭3+Ré4:c Fa3+Si♭3+Ré4 -:c -:c Fa3+La3+Do4:c Fa3+La3+Do4 -:c | '
      + '-:c Si♭2+Do3+Mi3:c Si♭2+Do3+Mi3 -:c -:c Do3+Fa3+La3:c Do3+Fa3+La3 -:c | '
      + '-:c Do3+Sol3:c -:c Fa3+Sol3+Si♭3:c -:c Mi3+Sol3+Do4:c Mi3+Sol3+Do4:n | '
      + '-:c Si♭2+Do3+Mi3:c Si♭2+Do3+Mi3 -:c -:c Si♭2+Do3+Mi3:c Si♭2+Do3+Mi3 -:c | '
      + '-:c Si♭2+Do3+Mi3:c Si♭2+Do3+Mi3 -:c -:c Do3+Mi3+Sol3:c Do3+Mi3+Sol3 -:c | '
      + '-:c Do3+Fa3+La3:c Do3+Fa3+La3 -:c -:c Fa3+La3+Do4:c Fa3+La3+Do4 -:c | '
      + '-:c Fa3+Si♭3+Ré4:c Fa3+Si♭3+Ré4 -:c -:c Fa3+La3+Do4:c Fa3+La3+Do4 -:c | '
      + '-:c Si♭2+Do3+Mi3:c Si♭2+Do3+Mi3 -:c -:c Do3+Fa3+La3:c Do3+Fa3+La3 -:c | '
      + '-:c Si♭2+Do3+Mi3:c Si♭2+Do3+Mi3 -:c Do3+Fa3+La3:b',
    mainGauche:
      'Do2:c | Fa2:n. La2:c Do3:n. Fa2:c | Si♭2:c Ré3 Fa3 Ré3 Do3:n. La2:c | Si♭2:c Sol2 Do2 Si♭2 La2 Fa2 Do2 La2 | '
      + 'Mi2:n Ré2 Do2 -:c Do2:c | Sol2:n. Fa2:c Mi2:n. Do2:c | Sol2:c Fa2 Mi2 Ré2 Mi2:n. Do2:c | '
      + 'Fa2:n. La2:c Do3:n. Fa2:c | Si♭2:c Ré3 Fa3 Ré3 Do3:n. La2:c | Si♭2:c Sol2 Do2 Si♭2 La2 Fa2 Do2 La2 | Sol2:n Mi2 Fa2:b',
    accompagnement: 'Mélodie de Schumann à la main gauche ; accords de la main droite simplifiés (Claude), sur les harmonies de Schumann.',
    rechercheYoutube: 'Schumann The Happy Farmer op 68 no 10 piano',
  },
  {
    id: 'chanson-du-chasseur',
    titre: 'Chanson du chasseur',
    compositeur: 'Robert Schumann',
    epoque: '1848 — Album pour la jeunesse, op. 68 n° 7',
    niveau: 3,
    chiffrage: '6/8',
    tempo: 132,
    levee: 0.5,
    presentation: 'Les cors de chasse sonnent : les deux mains jouent la même chose à une octave d’écart, en 6/8 bien rebondi (noire–croche, noire–croche), puis un arpège file vers l’aigu.',
    source: 'Mutopia Project (n° 691), d’après l’édition Peters (domaine public) — les deux mains vérifiées mesure par mesure.',
    adaptation: 'La première phrase (8 mesures), qui s’arrête sur l’accord de do ; la dernière note est allongée pour compléter la mesure.',
    mainDroite:
      'Do3:c | Fa3:n Do3:c Fa3:n Do3:c | Fa3:n.~ Fa3:n Do3:c | Fa3:c La3 Do4 Fa4 Do4 Ré4 | Do4:c La3 Fa3 Mi3+Sol3:n Do3:c | '
      + 'Fa3:n Do3:c Fa3:n Do3:c | Fa3:n.~ Fa3:n Fa3:c | La3:c Do4 Fa4 La4 Fa4 Sol4 | Fa4:c Ré4 Si3+Mi4 Do4:n.',
    mainGauche:
      'Do2:c | Fa2:n Do2:c Fa2:n Do2:c | Fa2:n.~ Fa2:n Do2:c | Fa2:c La2 Do3 Fa3 Do3 Ré3 | Do3:c La2 Fa2 Do3:n Do2:c | '
      + 'Fa2:n Do2:c Fa2:n Do2:c | Fa2:n.~ Fa2:n Fa2:c | La2:c Do3 Fa3 La3 Fa3 Sol3 | Fa3:c Ré3 Sol2 Do3+Mi3:n.',
    accompagnement: 'Main gauche de Schumann (la dernière mesure est simplifiée).',
    rechercheYoutube: 'Schumann Hunting Song op 68 no 7 piano',
  },
  {
    id: 'gymnopedie-1',
    titre: 'Gymnopédie n° 1 (début)',
    compositeur: 'Erik Satie',
    epoque: '1888',
    niveau: 3,
    chiffrage: '3/4',
    tempo: 66,
    presentation: '« Lent et douloureux » : la main gauche se balance entre une basse et un accord, et la mélodie arrive, très calme, puis se pose sur un long Fa♯ tenu pendant quatre mesures. Le morceau est en ré majeur : Fa♯ et Do♯ sont écrits sur chaque note.',
    source: 'Mutopia Project (n° 37), d’après l’édition Dover (domaine public) — mélodie, basses et accords vérifiés mesure par mesure.',
    adaptation: 'Les 12 premières mesures (la première phrase).',
    mainDroite:
      '-:b. | -:b. | -:b. | -:b. | -:n Fa♯4 La4 | Sol4:n Fa♯4 Do♯4 | Si3:n Do♯4 Ré4 | La3:b. | '
      + 'Fa♯3:b.~ | Fa♯3:b.~ | Fa♯3:b.~ | Fa♯3:b.',
    mainGauche:
      'Sol1:n Si2+Ré3+Fa♯3:b | Ré1:n La2+Do♯3+Fa♯3:b | Sol1:n Si2+Ré3+Fa♯3:b | Ré1:n La2+Do♯3+Fa♯3:b | '
      + 'Sol1:n Si2+Ré3+Fa♯3:b | Ré1:n La2+Do♯3+Fa♯3:b | Sol1:n Si2+Ré3+Fa♯3:b | Ré1:n La2+Do♯3+Fa♯3:b | '
      + 'Sol1:n Si2+Ré3+Fa♯3:b | Ré1:n La2+Do♯3+Fa♯3:b | Sol1:n Si2+Ré3+Fa♯3:b | Ré1:n La2+Do♯3+Fa♯3:b',
    accompagnement: 'Main gauche de Satie (la basse est écrite en noire : dans l’original, elle est tenue toute la mesure, à la pédale).',
    rechercheYoutube: 'Satie Gymnopédie No. 1 piano',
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
  {
    id: 'prelude-en-do-bach',
    titre: 'Prélude en do (début)',
    compositeur: 'Jean-Sébastien Bach',
    epoque: '1722 — Le Clavier bien tempéré, livre I, BWV 846',
    niveau: 4,
    chiffrage: '4/4',
    tempo: 66,
    presentation: 'Le prélude le plus célèbre de Bach : un seul dessin d’arpège, répété deux fois par mesure, qui fait entendre une suite d’accords. Les doubles croches passent de la main gauche à la main droite sans s’arrêter.',
    source: 'Mutopia Project (n° 5), domaine public — main droite et basses vérifiées mesure par mesure.',
    adaptation: 'Les 8 premières mesures, puis l’accord final du prélude (mesure 35) ; la basse tenue de chaque demi-mesure est écrite en double croche.',
    mainDroite:
      '-:c Sol3:dc Do4 Mi4 Sol3 Do4 Mi4 -:c Sol3:dc Do4 Mi4 Sol3 Do4 Mi4 | '
      + '-:c La3:dc Ré4 Fa4 La3 Ré4 Fa4 -:c La3:dc Ré4 Fa4 La3 Ré4 Fa4 | '
      + '-:c Sol3:dc Ré4 Fa4 Sol3 Ré4 Fa4 -:c Sol3:dc Ré4 Fa4 Sol3 Ré4 Fa4 | '
      + '-:c Sol3:dc Do4 Mi4 Sol3 Do4 Mi4 -:c Sol3:dc Do4 Mi4 Sol3 Do4 Mi4 | '
      + '-:c La3:dc Mi4 La4 La3 Mi4 La4 -:c La3:dc Mi4 La4 La3 Mi4 La4 | '
      + '-:c Fa♯3:dc La3 Ré4 Fa♯3 La3 Ré4 -:c Fa♯3:dc La3 Ré4 Fa♯3 La3 Ré4 | '
      + '-:c Sol3:dc Ré4 Sol4 Sol3 Ré4 Sol4 -:c Sol3:dc Ré4 Sol4 Sol3 Ré4 Sol4 | '
      + '-:c Mi3:dc Sol3 Do4 Mi3 Sol3 Do4 -:c Mi3:dc Sol3 Do4 Mi3 Sol3 Do4 | '
      + 'Mi3+Sol3+Do4:r',
    mainGauche:
      'Do3:dc Mi3:c.~ Mi3:n Do3:dc Mi3:c.~ Mi3:n | Do3:dc Ré3:c.~ Ré3:n Do3:dc Ré3:c.~ Ré3:n | '
      + 'Si2:dc Ré3:c.~ Ré3:n Si2:dc Ré3:c.~ Ré3:n | Do3:dc Mi3:c.~ Mi3:n Do3:dc Mi3:c.~ Mi3:n | '
      + 'Do3:dc Mi3:c.~ Mi3:n Do3:dc Mi3:c.~ Mi3:n | Do3:dc Ré3:c.~ Ré3:n Do3:dc Ré3:c.~ Ré3:n | '
      + 'Si2:dc Ré3:c.~ Ré3:n Si2:dc Ré3:c.~ Ré3:n | Si2:dc Do3:c.~ Do3:n Si2:dc Do3:c.~ Do3:n | '
      + 'Do1+Do2:r',
    accompagnement: 'Main gauche de Bach (la basse, tenue dans l’original, est écrite plus courte).',
    rechercheYoutube: 'Bach Prelude in C major BWV 846 piano',
  },
  {
    id: 'arabesque-burgmuller',
    titre: 'L’Arabesque (début)',
    compositeur: 'Friedrich Burgmüller',
    epoque: '1851 — 25 Études faciles et progressives, op. 100 n° 2',
    niveau: 4,
    chiffrage: '2/4',
    tempo: 100,
    presentation: 'L’étude préférée des jeunes pianistes : de petites fusées de doubles croches qui montent de plus en plus haut, sur des accords piqués de la main gauche, puis une réponse espiègle en croches. Le morceau est en la mineur.',
    source: 'Mutopia Project (n° 203), d’après la Collection Litolff (domaine public) — les deux mains vérifiées mesure par mesure.',
    adaptation: 'Les 10 premières mesures ; la dernière mesure s’arrête sur l’accord de do au lieu de repartir vers la reprise.',
    mainDroite:
      '-:b | -:b | La3:dc Si3 Do4 Si3 La3:c -:c | La3:dc Si3 Do4 Ré4 Mi4:c -:c | Ré4:dc Mi4 Fa4 Sol4 La4:c -:c | '
      + 'La4:dc Si4 Do5 Ré5 Mi5:c -:c | -:c Mi4 Mi4 Fa4 | Ré4:c -:c Ré4:n~ | Ré4:c Sol4 Ré4 Mi4 | Do4:c -:c -:n',
    mainGauche:
      'La2+Do3+Mi3:n La2+Do3+Mi3 | La2+Do3+Mi3:n La2+Do3+Mi3 | La2+Do3+Mi3:n La2+Do3+Mi3 | La2+Do3+Mi3:n La2+Do3+Mi3 | La2+Ré3+Fa3:n La2+Ré3+Fa3 | '
      + 'La2+Do3+Mi3:n La2+Do3+Mi3 | Sol2+Do3+Mi3:n Sol2+Do3+Mi3 | Sol2+Si2+Fa3:n Sol2+Si2+Fa3 | Sol2+Si2+Fa3:n Sol2+Si2+Fa3 | Do3+Mi3:c -:c -:n',
    accompagnement: 'Main gauche de Burgmüller.',
    rechercheYoutube: 'Burgmuller Arabesque op 100 no 2 piano',
  },
];

export function morceauParId(id: string): Morceau | undefined {
  return RESERVE.find((m) => m.id === id);
}
