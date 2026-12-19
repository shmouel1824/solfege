import type { CarteHistoire } from './types';
import { wp } from './compositeurs-1';

/** Troisième série de cartes (décembre 2026). */
export const HISTOIRE_3: CarteHistoire[] = [
  {
    id: 'raga', titre: 'Le râga : l’âme de la musique indienne', periode: 'Antiquité – aujourd’hui', epoque: 'antiquite',
    paragraphes: [
      'La musique classique de l’Inde repose sur le râga. Ce n’est ni une gamme ni une mélodie, mais un cadre : des notes choisies, une façon de monter et de descendre, des petites phrases typiques et des notes importantes. Chaque râga a son humeur, et beaucoup sont associés à un moment de la journée ou à une saison.',
      'Le rythme, lui, est organisé par le tâla : un cycle de temps qui revient sans cesse, comme le tîntâl de 16 temps. Le joueur de tabla (deux petits tambours) et le soliste s’éloignent, jouent avec le cycle… et se retrouvent ensemble sur le premier temps, le sam, souvent sous les applaudissements.',
      'Un concert commence souvent par l’âlâp : une longue introduction lente, sans pulsation, où le musicien dévoile le râga note après note, sur le bourdon continu du tânpûrâ. Puis le rythme s’installe et s’accélère jusqu’à une fin brillante.',
      'Il existe deux grandes traditions : la musique hindoustanie, au nord (sitar, sarod, tabla), et la musique carnatique, au sud (vînâ, mridangam). Elles se transmettent oralement, de maître à disciple, pendant des années. Les premiers textes théoriques indiens sur la musique remontent à l’Antiquité.',
    ],
    aRetenir: [
      'Le râga : un cadre mélodique avec son humeur, souvent lié à un moment de la journée.',
      'Le tâla : un cycle rythmique ; tout le monde se retrouve sur le premier temps, le sam.',
      'Le bourdon du tânpûrâ et la transmission de maître à disciple.',
    ],
    ecouter: [
      { titre: 'Ravi Shankar — un âlâp au sitar', recherche: 'Ravi Shankar alap sitar' },
      { titre: 'Zakir Hussain — solo de tabla', recherche: 'Zakir Hussain tabla solo' },
      { titre: 'Musique carnatique — vînâ', recherche: 'Carnatic veena raga' },
    ],
    compositeurs: ['ravi-shankar'],
    quiz: [
      { question: 'Comment s’appelle le premier temps du cycle rythmique, où les musiciens se retrouvent ?', choix: ['Le sam', 'Le râga', 'Le sitar'], bonne: 0, explication: 'Le sam : souvent un moment de joie partagée avec le public.' },
      { question: 'Qu’est-ce que l’âlâp ?', choix: ['Un tambour', 'Une introduction lente et sans pulsation', 'Une danse'], bonne: 1, explication: 'Le musicien y présente le râga, note après note.' },
    ],
    sources: [wp('Râga'), wp('Tâla'), wp('Musique_hindoustanie')],
  },
  {
    id: 'quatuor', titre: 'Le quatuor à cordes : une conversation à quatre', periode: '1760 – aujourd’hui', epoque: 'classique',
    paragraphes: [
      'Deux violons, un alto, un violoncelle : le quatuor à cordes est la formation reine de la musique de chambre, celle que l’on joue dans une salle (une « chambre ») plutôt que dans une église ou un théâtre. Pas de chef d’orchestre : les quatre musiciens s’écoutent et respirent ensemble.',
      'Joseph Haydn en fait un genre majeur. En 1781, il annonce que ses quatuors op. 33 sont écrits « d’une manière toute nouvelle et particulière » : chaque instrument participe à la discussion, au lieu d’accompagner le premier violon. Il en écrira près de 70.',
      'Mozart, admiratif, lui dédie six quatuors en 1785. Haydn confie alors au père de Mozart que son fils est le plus grand compositeur qu’il connaisse. Beethoven, lui, pousse le genre très loin dans ses derniers quatuors, si audacieux qu’on les a longtemps crus injouables.',
      'Goethe a résumé le quatuor d’une image : on y entend quatre personnes raisonnables qui conversent entre elles. Au XXᵉ siècle, Bartók et Chostakovitch ont fait du quatuor le lieu de leurs pensées les plus intimes.',
    ],
    aRetenir: [
      'Deux violons, un alto, un violoncelle, et pas de chef.',
      'Haydn, « père du quatuor » ; Mozart, Beethoven, puis Bartók et Chostakovitch.',
      'Une conversation où chaque instrument a la parole.',
    ],
    ecouter: [
      { titre: 'Haydn — Quatuor « L’Empereur », 2e mouvement', recherche: 'Haydn Emperor Quartet Poco adagio' },
      { titre: 'Mozart — Quatuor « Les Dissonances »', recherche: 'Mozart Dissonance Quartet K 465' },
      { titre: 'Schubert — Quatuor « La Jeune Fille et la Mort »', recherche: 'Schubert Death and the Maiden quartet' },
    ],
    compositeurs: ['haydn', 'mozart', 'beethoven', 'schubert', 'bartok'],
    quiz: [
      { question: 'Quels instruments forment un quatuor à cordes ?', choix: ['Deux violons, un alto, un violoncelle', 'Quatre violons', 'Violon, flûte, piano, violoncelle'], bonne: 0, explication: 'La formation classique depuis Haydn.' },
      { question: 'À qui Mozart a-t-il dédié six quatuors en 1785 ?', choix: ['À son père', 'À Haydn', 'À l’empereur'], bonne: 1, explication: 'Pour remercier son modèle et ami.' },
    ],
    sources: [wp('Quatuor_à_cordes'), wp('Quatuors_op._33_de_Haydn')],
  },
  {
    id: 'lied-melodie', titre: 'Le lied et la mélodie : un poème, une voix, un piano', periode: '1800 – 1920', epoque: 'romantique',
    paragraphes: [
      'Le lied (au pluriel, lieder) est un chant allemand pour voix et piano, écrit sur un poème. Le piano n’est pas un simple accompagnement : il peint le décor, le galop d’un cheval, le rouet qui tourne ou la neige qui tombe.',
      'Franz Schubert en est le maître : il en écrit plus de 600. À 17 ans, il compose Marguerite au rouet, et à 18 ans Le Roi des aulnes, sur des poèmes de Goethe. Ses amis organisent des soirées, les « schubertiades », pour les chanter.',
      'Les compositeurs écrivent aussi des cycles : une suite de lieder qui raconte une histoire, comme Le Voyage d’hiver de Schubert (24 lieder) ou L’Amour du poète de Robert Schumann, composé en 1840, l’année de son mariage avec Clara. Brahms, Clara Schumann et plus tard Mahler continuent la tradition.',
      'En France, on parle de mélodie : Gabriel Fauré, Henri Duparc, Claude Debussy mettent en musique Verlaine, Baudelaire ou Hugo, avec un art très délicat des mots et des couleurs.',
    ],
    aRetenir: [
      'Le lied : un poème chanté, avec un piano qui raconte autant que la voix.',
      'Schubert, plus de 600 lieder ; les cycles comme Le Voyage d’hiver.',
      'En France : la mélodie, de Fauré à Debussy.',
    ],
    ecouter: [
      { titre: 'Schubert — Le Roi des aulnes (Erlkönig)', recherche: 'Schubert Erlkönig' },
      { titre: 'Schumann — Im wunderschönen Monat Mai', recherche: 'Schumann Im wunderschönen Monat Mai' },
      { titre: 'Fauré — Après un rêve', recherche: 'Fauré Après un rêve' },
    ],
    compositeurs: ['schubert', 'robert-schumann', 'clara-schumann', 'brahms'],
    quiz: [
      { question: 'À quel âge Schubert a-t-il composé Le Roi des aulnes ?', choix: ['À 18 ans', 'À 40 ans', 'À 8 ans'], bonne: 0, explication: 'En 1815, sur un poème de Goethe.' },
      { question: 'Comment appelle-t-on le lied en France ?', choix: ['La chanson', 'La mélodie', 'L’aria'], bonne: 1, explication: 'Fauré, Duparc et Debussy en sont des maîtres.' },
    ],
    sources: [wp('Lied'), wp('Mélodie_française'), wp('Franz_Schubert')],
  },
  {
    id: 'ballet', titre: 'Le ballet : de Louis XIV au Sacre du printemps', periode: '1650 – 1930', epoque: 'romantique',
    paragraphes: [
      'À la cour de France, la danse est un art royal. En 1653, le jeune Louis XIV danse le rôle du Soleil levant dans le Ballet royal de la Nuit : c’est l’une des origines de son surnom de Roi-Soleil. Il fonde en 1661 une Académie royale de danse, et Lully écrit la musique de ses fêtes. Plus tard, Rameau mêle chant et danse dans ses opéras-ballets.',
      'Au XIXᵉ siècle, le ballet romantique invente les pointes et les héroïnes immatérielles : La Sylphide (1832), puis Giselle (1841), sur une musique d’Adolphe Adam. En Russie, Tchaïkovski compose Le Lac des cygnes (1877), La Belle au bois dormant et Casse-Noisette (1892), où il fait entendre un instrument tout neuf, le célesta, pour la Fée Dragée.',
      'En 1909, Serge de Diaghilev présente à Paris ses Ballets russes. Il commande des musiques nouvelles : L’Oiseau de feu et Petrouchka de Stravinsky, Daphnis et Chloé de Ravel, Parade de Satie. En 1913, Le Sacre du printemps provoque un scandale resté célèbre.',
      'Le Boléro de Ravel (1928) lui-même est d’abord un ballet, écrit pour la danseuse Ida Rubinstein : une danse sur une table, dans une auberge espagnole, qui ne cesse de grandir.',
    ],
    aRetenir: [
      'Louis XIV, danseur et Roi-Soleil ; Lully à la cour.',
      'Le ballet romantique : pointes, Giselle, puis Tchaïkovski.',
      'Les Ballets russes de Diaghilev : Stravinsky, Ravel, le scandale du Sacre.',
    ],
    ecouter: [
      { titre: 'Tchaïkovski — Danse de la Fée Dragée (Casse-Noisette)', recherche: 'Tchaikovsky Dance of the Sugar Plum Fairy' },
      { titre: 'Tchaïkovski — Le Lac des cygnes, scène', recherche: 'Tchaikovsky Swan Lake scene' },
      { titre: 'Stravinsky — L’Oiseau de feu, finale', recherche: 'Stravinsky Firebird finale' },
    ],
    compositeurs: ['rameau', 'tchaikovski', 'stravinsky', 'ravel', 'satie'],
    quiz: [
      { question: 'Quel rôle Louis XIV danse-t-il en 1653 ?', choix: ['Le Soleil', 'La Lune', 'Un berger'], bonne: 0, explication: 'Dans le Ballet royal de la Nuit.' },
      { question: 'Quel instrument nouveau Tchaïkovski utilise-t-il pour la Fée Dragée ?', choix: ['Le célesta', 'Le saxophone', 'Le synthétiseur'], bonne: 0, explication: 'Un petit clavier aux sonorités de clochettes, inventé à Paris peu avant.' },
    ],
    sources: [wp('Ballet'), wp('Ballets_russes'), wp('Ballet_royal_de_la_Nuit')],
  },
  {
    id: 'hip-hop', titre: 'Le hip-hop : de deux platines à la planète', periode: '1973 – aujourd’hui', epoque: 'contemporain',
    paragraphes: [
      'Le 11 août 1973, dans la salle commune d’un immeuble du Bronx, à New York, un jeune DJ d’origine jamaïcaine, Clive Campbell, dit DJ Kool Herc, anime la fête de sa sœur. Il a remarqué que le public dansait surtout pendant les « breaks », ces passages où il ne reste que la batterie.',
      'Son idée : prendre deux exemplaires du même disque sur deux platines et passer de l’un à l’autre pour prolonger le break. Les danseurs (les « b-boys ») inventent le breakdance, et un maître de cérémonie, le MC, parle en rythme au micro pour chauffer la salle : le rap est né. Avec le graffiti, ce sont les éléments de la culture hip-hop.',
      'D’autres DJ inventent le scratch, en frottant le disque d’avant en arrière. En 1979, Rapper’s Delight du Sugarhill Gang devient le premier grand succès de rap. Dans les années 1980, l’échantillonneur (sampler) permet de construire des morceaux avec des extraits d’autres disques.',
      'Le hip-hop gagne le monde entier. En France, l’émission H.I.P. H.O.P. de Sidney, en 1984, le fait découvrir à la télévision ; IAM, NTM ou MC Solaar s’imposent dans les années 1990. En 2018, le rappeur Kendrick Lamar reçoit le prix Pulitzer de musique.',
    ],
    aRetenir: [
      'Le Bronx, 1973 : DJ Kool Herc et ses deux platines.',
      'Quatre éléments : le DJ, le MC (rap), la danse, le graffiti.',
      'Le scratch, le sampler, puis une diffusion mondiale.',
    ],
    ecouter: [
      { titre: 'The Sugarhill Gang — Rapper’s Delight (1979)', recherche: 'Sugarhill Gang Rapper\'s Delight' },
      { titre: 'Grandmaster Flash — The Message (1982)', recherche: 'Grandmaster Flash The Message' },
      { titre: 'MC Solaar — Bouge de là (1990)', recherche: 'MC Solaar Bouge de là' },
    ],
    compositeurs: [],
    quiz: [
      { question: 'Dans quel quartier de New York le hip-hop est-il né ?', choix: ['Le Bronx', 'Manhattan', 'Brooklyn'], bonne: 0, explication: 'Au 1520 Sedgwick Avenue, le 11 août 1973.' },
      { question: 'Qu’est-ce que le « break » que DJ Kool Herc prolongeait ?', choix: ['Le refrain chanté', 'Le passage où il ne reste que la batterie', 'La fin du disque'], bonne: 1, explication: 'Le moment préféré des danseurs.' },
    ],
    sources: [wp('Hip-hop'), wp('DJ_Kool_Herc'), { titre: 'NPR — 50 years ago, teenagers partied in the Bronx and gave rise to hip-hop', url: 'https://www.npr.org/2023/07/11/1186407223/50-years-ago-teenagers-partied-in-the-bronx-and-gave-rise-to-hip-hop' }],
  },
  {
    id: 'griots', titre: 'Les griots : la mémoire chantée de l’Afrique de l’Ouest', periode: 'XIIIᵉ siècle – aujourd’hui', epoque: 'moyen-age',
    paragraphes: [
      'En Afrique de l’Ouest, dans le monde mandingue (Mali, Guinée, Sénégal, Gambie…), les griots — les « djéli » — sont les gardiens de la mémoire. Musiciens, poètes et historiens, ils transmettent de génération en génération les généalogies des familles et les grands récits, en particulier l’épopée de Soundiata Keïta, fondateur de l’empire du Mali au XIIIᵉ siècle.',
      'On est griot de naissance, dans de grandes familles comme les Kouyaté ou les Diabaté. Selon la tradition, le premier griot de Soundiata, Balla Fasséké, était un Kouyaté.',
      'Leurs instruments sont célèbres : la kora, une harpe-luth à 21 cordes tendues sur une grande calebasse ; le balafon, un xylophone de lames de bois sous lesquelles résonnent des calebasses ; le n’goni, petit luth ancêtre possible du banjo. Le Sosso-Bala, un balafon sacré conservé en Guinée et que la tradition fait remonter au XIIIᵉ siècle, a été proclamé chef-d’œuvre du patrimoine oral de l’humanité par l’UNESCO en 2001.',
      'Au XXᵉ siècle, ces musiques voyagent : Mory Kanté, Salif Keïta, Toumani Diabaté à la kora… En 1994, le guitariste malien Ali Farka Touré enregistre Talking Timbuktu avec l’Américain Ry Cooder : l’album remporte un Grammy et fait entendre la parenté entre la musique du fleuve Niger et le blues.',
    ],
    aRetenir: [
      'Le griot : musicien, poète et historien, de père en fils.',
      'L’épopée de Soundiata et l’empire du Mali.',
      'La kora (21 cordes), le balafon, le n’goni.',
    ],
    ecouter: [
      { titre: 'Toumani Diabaté — kora seule', recherche: 'Toumani Diabate kora' },
      { titre: 'Ali Farka Touré & Ry Cooder — Diaraby', recherche: 'Ali Farka Toure Ry Cooder Diaraby' },
      { titre: 'Balafon mandingue', recherche: 'balafon mandingue traditionnel' },
    ],
    compositeurs: [],
    quiz: [
      { question: 'Combien de cordes compte traditionnellement la kora ?', choix: ['6', '21', '88'], bonne: 1, explication: 'Tendues sur une grande calebasse couverte de peau.' },
      { question: 'Quel grand récit les griots chantent-ils depuis le XIIIᵉ siècle ?', choix: ['L’Odyssée', 'L’épopée de Soundiata', 'La Chanson de Roland'], bonne: 1, explication: 'L’histoire du fondateur de l’empire du Mali.' },
    ],
    sources: [wp('Griot'), wp('Kora_(instrument)'), { titre: 'UNESCO — L’espace culturel du Sosso-Bala', url: 'https://ich.unesco.org/fr/RL?RL=00009' }],
  },
];
