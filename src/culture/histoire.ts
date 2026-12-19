import type { CarteHistoire, EpoqueId } from './types';
import { wp } from './compositeurs-1';

export const EPOQUES: { id: EpoqueId; nom: string; periode: string }[] = [
  { id: 'antiquite', nom: 'Antiquité', periode: 'jusqu’au Vᵉ s.' },
  { id: 'moyen-age', nom: 'Moyen Âge', periode: 'Vᵉ – XIVᵉ s.' },
  { id: 'renaissance', nom: 'Renaissance', periode: '1400 – 1600' },
  { id: 'baroque', nom: 'Baroque', periode: '1600 – 1750' },
  { id: 'classique', nom: 'Classicisme', periode: '1750 – 1820' },
  { id: 'romantique', nom: 'Romantisme', periode: '1820 – 1900' },
  { id: 'moderne', nom: 'Première moitié du XXᵉ s.', periode: '1900 – 1950' },
  { id: 'contemporain', nom: 'De 1950 à nos jours', periode: '1950 – …' },
];

/** Cartes à lire en 5 minutes, dans l'ordre chronologique. */
export const HISTOIRE: CarteHistoire[] = [
  {
    id: 'origines', titre: 'Aux origines : la musique de l’Antiquité', periode: 'Préhistoire – Vᵉ siècle', epoque: 'antiquite',
    paragraphes: [
      'La musique est plus ancienne que l’écriture. Les plus anciens instruments connus sont des flûtes taillées dans des os d’oiseaux ou dans de l’ivoire de mammouth, retrouvées dans des grottes du sud de l’Allemagne et datées d’environ 40 000 ans.',
      'En Mésopotamie, en Égypte, en Chine, la musique accompagne les rites, les fêtes, le travail et la guerre. On a retrouvé des lyres dans les tombes royales d’Ur (Irak actuel) vieilles de plus de 4 500 ans.',
      'La Bible parle de musique dès ses premières pages : Youval y est présenté comme « l’ancêtre de tous ceux qui jouent de la harpe et de la flûte ». David apaise le roi Saül avec sa harpe ; au Temple de Jérusalem, les Lévites chantent les Psaumes avec trompettes, cymbales et lyres. Le shofar, la corne de bélier, résonne encore aujourd’hui.',
      'Les Grecs, enfin, réfléchissent à la musique comme à une science. On attribue à Pythagore la découverte que les intervalles qui « sonnent bien » correspondent à des rapports simples de longueurs de corde : 1/2 pour l’octave, 2/3 pour la quinte. Le mot « musique » lui-même vient du grec : l’art des Muses.',
    ],
    aRetenir: [
      'Les plus anciens instruments connus sont des flûtes d’environ 40 000 ans.',
      'La musique accompagne dès l’origine la prière, la fête et le travail.',
      'Les Grecs relient intervalles et rapports de nombres : octave = 2/1, quinte = 3/2.',
    ],
    ecouter: [
      { titre: 'Seikilos — la plus ancienne chanson complète connue (Iᵉʳ s.)', recherche: 'Seikilos epitaph song' },
      { titre: 'Le son du shofar', recherche: 'shofar tekiah' },
    ],
    compositeurs: ['josquin', 'rameau'],
    quiz: [
      { question: 'En quoi étaient faites les plus anciennes flûtes connues ?', choix: ['En bambou', 'En os d’oiseau et en ivoire', 'En bronze'], bonne: 1, explication: 'Retrouvées dans des grottes du Jura souabe, en Allemagne.' },
      { question: 'Quel rapport de longueurs de corde donne l’octave ?', choix: ['1/2', '2/3', '3/4'], bonne: 0, explication: 'Une corde deux fois plus courte sonne une octave plus haut.' },
    ],
    sources: [wp('Hohle_Fels'), wp('Épitaphe_de_Seikilos'), wp('Musique_de_la_Grèce_antique')],
  },
  {
    id: 'moyen-age', titre: 'Le Moyen Âge : du chant grégorien à « ut, ré, mi »', periode: 'Vᵉ – XIVᵉ siècle', epoque: 'moyen-age',
    paragraphes: [
      'Dans les monastères, on chante la prière : c’est le chant grégorien, une mélodie à une seule voix, sans accompagnement, sur des textes latins. Pendant des siècles, on l’apprend par cœur, de maître à élève.',
      'Pour aider la mémoire, on ajoute au-dessus des mots de petits signes, les neumes, qui montrent si la voix monte ou descend. Puis on trace des lignes horizontales pour fixer la hauteur : c’est l’ancêtre de notre portée.',
      'Vers 1030, un moine italien, Guido d’Arezzo, invente une méthode pour apprendre vite les chants. Il utilise un hymne à saint Jean, « Ut queant laxis », dont chaque vers commence une note plus haut : UT, RÉ, MI, FA, SOL, LA. Le nom de nos notes vient de là ! Le « si » sera ajouté plus tard, et « ut » deviendra « do » au XVIIᵉ siècle.',
      'Hors des églises, troubadours (au sud) et trouvères (au nord) chantent l’amour courtois en langue du peuple. Peu à peu, on superpose plusieurs voix : c’est la naissance de la polyphonie, à Notre-Dame de Paris notamment, vers 1200.',
    ],
    aRetenir: [
      'Le chant grégorien : une seule voix, en latin, pour la prière.',
      'Les neumes puis les lignes : les débuts de la portée.',
      'Guido d’Arezzo donne leur nom aux notes grâce à l’hymne « Ut queant laxis ».',
    ],
    ecouter: [
      { titre: 'Ut queant laxis (hymne à saint Jean)', recherche: 'Ut queant laxis hymn' },
      { titre: 'Pérotin — Viderunt omnes (Notre-Dame, vers 1200)', recherche: 'Perotin Viderunt omnes' },
    ],
    compositeurs: ['hildegarde-de-bingen'],
    quiz: [
      { question: 'D’où viennent les noms ut, ré, mi, fa, sol, la ?', choix: ['Des premières syllabes des vers d’un hymne', 'Des noms de six moines', 'De l’alphabet grec'], bonne: 0, explication: 'L’hymne « Ut queant laxis », utilisé par Guido d’Arezzo.' },
      { question: 'Qu’est-ce que la polyphonie ?', choix: ['Plusieurs voix différentes en même temps', 'Un instrument à cordes', 'Un chant très rapide'], bonne: 0, explication: 'Elle se développe notamment à Notre-Dame de Paris vers 1200.' },
    ],
    sources: [wp('Guido_d\'Arezzo'), wp('Ut_queant_laxis'), wp('Chant_grégorien')],
  },
  {
    id: 'renaissance', titre: 'La Renaissance : polyphonie et imprimerie', periode: '1400 – 1600', epoque: 'renaissance',
    paragraphes: [
      'À la Renaissance, la polyphonie s’épanouit : quatre, cinq, six voix qui s’imitent et se répondent. Josquin des Prés, Roland de Lassus, Palestrina en sont les maîtres. Le texte devient plus intelligible, l’harmonie plus douce.',
      'Grande révolution : l’imprimerie. En 1501, à Venise, Ottaviano Petrucci publie le premier grand recueil de musique polyphonique imprimée avec des caractères mobiles. La musique peut désormais voyager partout en Europe et se vendre.',
      'Hors de l’église, on chante des madrigaux (en Italie) et des chansons (en France), souvent sur des poèmes d’amour, et on danse au son du luth et des violes.',
    ],
    aRetenir: [
      'La polyphonie à plusieurs voix atteint un sommet.',
      '1501 : premier grand recueil de musique imprimée (Petrucci, Venise).',
      'Madrigaux et chansons : la musique profane se développe.',
    ],
    ecouter: [
      { titre: 'Palestrina — Missa Papae Marcelli', recherche: 'Palestrina Missa Papae Marcelli Kyrie' },
      { titre: 'Josquin des Prés — Ave Maria', recherche: 'Josquin Ave Maria virgo serena' },
    ],
    compositeurs: [],
    quiz: [
      { question: 'Quelle invention permet à la musique de circuler dans toute l’Europe vers 1500 ?', choix: ['Le phonographe', 'L’imprimerie musicale', 'Le piano'], bonne: 1, explication: 'Petrucci publie à Venise en 1501.' },
      { question: 'Qu’est-ce qu’un madrigal ?', choix: ['Une danse espagnole', 'Une pièce vocale profane à plusieurs voix', 'Un instrument'], bonne: 1, explication: 'Souvent sur un poème d’amour, en italien.' },
    ],
    sources: [wp('Musique_de_la_Renaissance'), wp('Ottaviano_Petrucci')],
  },
  {
    id: 'baroque', titre: 'Le Baroque : l’opéra, le concerto et la basse continue', periode: '1600 – 1750', epoque: 'baroque',
    paragraphes: [
      'Vers 1600, à Florence et à Mantoue, des musiciens veulent retrouver le pouvoir du théâtre antique : une voix seule, accompagnée, qui exprime les passions du texte. L’opéra est né ; L’Orfeo de Monteverdi (1607) en est le premier chef-d’œuvre.',
      'Toute la musique baroque repose sur la « basse continue » : une ligne de basse jouée sans interruption (clavecin, orgue, violoncelle), sur laquelle on improvise des accords. Au-dessus, mélodies et contrepoints se déploient.',
      'C’est l’âge d’or du violon (les luthiers de Crémone, dont Stradivarius), du concerto (Vivaldi), de la fugue (Bach), de l’oratorio (Haendel). Le système des tonalités majeures et mineures — celui que vous apprenez — s’impose à cette époque.',
    ],
    aRetenir: [
      'Naissance de l’opéra vers 1600.',
      'La basse continue soutient toute la musique baroque.',
      'Majeur et mineur deviennent le langage commun.',
    ],
    ecouter: [
      { titre: 'Pachelbel — Canon en ré', recherche: 'Pachelbel Canon in D' },
      { titre: 'Purcell — Didon et Énée, « When I am laid in earth »', recherche: 'Purcell Dido\'s Lament' },
    ],
    compositeurs: ['monteverdi', 'vivaldi', 'bach', 'haendel'],
    quiz: [
      { question: 'Qu’est-ce que la basse continue ?', choix: ['Une ligne de basse ininterrompue avec des accords improvisés', 'Une voix d’homme très grave', 'Un tambour'], bonne: 0, explication: 'Clavecin, orgue ou violoncelle la jouent sous la mélodie.' },
      { question: 'Dans quelle ville travaillaient les grands luthiers comme Stradivarius ?', choix: ['Crémone', 'Vienne', 'Paris'], bonne: 0, explication: 'Crémone, en Lombardie, ville natale de Monteverdi.' },
    ],
    sources: [wp('Musique_baroque'), wp('Basse_continue')],
  },
  {
    id: 'classicisme', titre: 'Le Classicisme : clarté, symphonie et piano', periode: '1750 – 1820', epoque: 'classique',
    paragraphes: [
      'Après la complexité baroque, le goût change : on veut des mélodies claires, chantantes, des phrases bien équilibrées (question, réponse). Vienne devient la capitale de la musique, avec Haydn, Mozart puis Beethoven.',
      'Les grandes formes se fixent : la sonate, la symphonie, le quatuor à cordes. Haydn, qui en écrit plus de cent, est surnommé le « père de la symphonie ».',
      'Le pianoforte, inventé vers 1700 en Italie par Bartolomeo Cristofori, remplace peu à peu le clavecin. Son nom dit tout : il peut jouer piano (doux) et forte (fort), selon la force du doigt.',
      'Les concerts publics payants se multiplient : la musique n’est plus seulement réservée à l’église et aux cours princières.',
    ],
    aRetenir: [
      'Mélodies claires et phrases équilibrées.',
      'Sonate, symphonie, quatuor : les grandes formes.',
      'Le pianoforte (piano + forte) remplace le clavecin.',
    ],
    ecouter: [
      { titre: 'Haydn — Symphonie « La Surprise », 2ᵉ mouvement', recherche: 'Haydn Surprise Symphony 2nd movement' },
      { titre: 'Mozart — Sonate en do K. 545', recherche: 'Mozart Sonata K 545' },
    ],
    compositeurs: ['mozart', 'beethoven', 'haydn'],
    quiz: [
      { question: 'Que signifie le nom « pianoforte » ?', choix: ['Doux-fort', 'Petit-grand', 'Lent-rapide'], bonne: 0, explication: 'Il joue doux ou fort selon la force du toucher.' },
      { question: 'Qui est surnommé le « père de la symphonie » ?', choix: ['Mozart', 'Haydn', 'Bach'], bonne: 1, explication: 'Haydn en a écrit plus de cent.' },
    ],
    sources: [wp('Musique_de_la_période_classique'), wp('Bartolomeo_Cristofori')],
  },
  {
    id: 'romantisme', titre: 'Le Romantisme : l’émotion, le virtuose et le génie', periode: '1820 – 1900', epoque: 'romantique',
    paragraphes: [
      'Au XIXᵉ siècle, la musique veut exprimer le moi : passions, rêves, nature, nostalgie. Le compositeur devient un « génie » inspiré, et non plus un serviteur de cour.',
      'C’est l’âge des virtuoses : Paganini au violon, Liszt au piano, adulés comme des vedettes. Le piano entre dans les salons bourgeois ; on y joue nocturnes, valses et lieder.',
      'L’orchestre grandit : plus de cuivres, de percussions, des symphonies de plus en plus longues. L’opéra triomphe, avec Verdi en Italie et Wagner en Allemagne.',
      'Les « écoles nationales » apparaissent : chaque pays cherche sa voix dans ses chants populaires — la Russie de Tchaïkovski et Moussorgski, la Bohême de Smetana et Dvořák, la Norvège de Grieg.',
    ],
    aRetenir: [
      'La musique exprime les émotions personnelles.',
      'Les virtuoses deviennent des stars.',
      'Les écoles nationales puisent dans le folklore.',
    ],
    ecouter: [
      { titre: 'Grieg — Peer Gynt, « Au matin »', recherche: 'Grieg Morning Mood' },
      { titre: 'Smetana — La Moldau', recherche: 'Smetana Moldau' },
    ],
    compositeurs: ['schubert', 'mendelssohn', 'clara-schumann', 'chopin', 'liszt', 'verdi', 'tchaikovski', 'dvorak', 'rachmaninov', 'brahms'],
    quiz: [
      { question: 'Qu’est-ce qu’une « école nationale » au XIXᵉ siècle ?', choix: ['Un conservatoire d’État', 'Des compositeurs qui puisent dans la musique populaire de leur pays', 'Une école militaire'], bonne: 1, explication: 'Russie, Bohême, Norvège, Espagne…' },
      { question: 'Quel violoniste romantique était adulé comme une star ?', choix: ['Paganini', 'Vivaldi', 'Corelli'], bonne: 0, explication: 'Niccolò Paganini, virtuose légendaire.' },
    ],
    sources: [wp('Musique_romantique')],
  },
  {
    id: 'debut-xxe', titre: 'Le XXᵉ siècle bouscule tout', periode: '1890 – 1950', epoque: 'moderne',
    paragraphes: [
      'Vers 1900, des compositeurs cherchent d’autres chemins. Debussy invente des harmonies flottantes, inspirées par d’autres gammes (pentatonique, gamme par tons). Ravel affine l’orchestre comme une horloge.',
      'En 1913, Le Sacre du printemps de Stravinsky choque le public parisien par ses rythmes violents. À Vienne, Arnold Schoenberg abandonne la tonalité, puis invente la méthode dodécaphonique (les 12 sons de la gamme chromatique, à égalité).',
      'Deux guerres mondiales bouleversent l’Europe. Beaucoup de musiciens, notamment juifs, fuient le nazisme, qui interdit leur musique comme « dégénérée ». Certains sont assassinés ; d’autres trouvent refuge, souvent aux États-Unis.',
      'En même temps naissent les machines qui changent tout : le disque, la radio, le cinéma parlant. Pour la première fois, on peut écouter une musique sans musicien présent.',
    ],
    aRetenir: [
      'Nouvelles gammes, nouvelles harmonies (Debussy).',
      'Fin de la tonalité pour certains (Schoenberg).',
      'Disque, radio et cinéma changent l’écoute.',
    ],
    ecouter: [
      { titre: 'Debussy — Voiles (gamme par tons)', recherche: 'Debussy Voiles prelude' },
      { titre: 'Prokofiev — Pierre et le loup', recherche: 'Prokofiev Peter and the Wolf' },
    ],
    compositeurs: ['debussy', 'satie', 'ravel', 'stravinsky'],
    quiz: [
      { question: 'Combien de sons utilise la méthode dodécaphonique de Schoenberg ?', choix: ['7', '12', '24'], bonne: 1, explication: 'Les 12 sons de la gamme chromatique.' },
      { question: 'Comment les nazis qualifiaient-ils la musique qu’ils interdisaient ?', choix: ['« Dégénérée »', '« Bruyante »', '« Étrangère »'], bonne: 0, explication: 'Une exposition « Musique dégénérée » eut lieu en 1938.' },
    ],
    sources: [wp('Musique_classique_du_XXe_siècle'), wp('Entartete_Musik')],
  },
  {
    id: 'jazz', titre: 'Le jazz : du blues au swing et au bebop', periode: '1900 – aujourd’hui', epoque: 'moderne',
    paragraphes: [
      'Le jazz naît vers 1900 dans le sud des États-Unis, surtout à La Nouvelle-Orléans, de la rencontre entre les musiques afro-américaines (work songs, spirituals, blues) et les fanfares, le ragtime et les danses européennes.',
      'Ses traits : le swing (une façon de balancer les croches, plus longues puis plus courtes), l’improvisation, les « blue notes » (des notes légèrement baissées qui donnent la couleur du blues).',
      'Dans les années 1920, Louis Armstrong invente le grand solo improvisé. Les années 1930 sont celles des grands orchestres de swing (Duke Ellington, Count Basie), sur lesquels toute l’Amérique danse.',
      'Dans les années 1940, Charlie Parker et Dizzy Gillespie inventent le bebop : rapide, complexe, fait pour être écouté plus que dansé. Puis viennent le cool jazz, le jazz modal (Miles Davis, Kind of Blue, 1959), le free jazz…',
    ],
    aRetenir: [
      'Né vers 1900 de la rencontre des traditions afro-américaines et européennes.',
      'Swing, improvisation, blue notes.',
      'New Orleans → swing → bebop → cool, modal, free.',
    ],
    ecouter: [
      { titre: 'Miles Davis — So What (Kind of Blue)', recherche: 'Miles Davis So What' },
      { titre: 'Charlie Parker — Ko-Ko', recherche: 'Charlie Parker Ko-Ko 1945' },
    ],
    compositeurs: ['gershwin', 'ellington', 'armstrong', 'nina-simone', 'scott-joplin', 'miles-davis'],
    quiz: [
      { question: 'Dans quelle ville le jazz est-il né, principalement ?', choix: ['Chicago', 'La Nouvelle-Orléans', 'New York'], bonne: 1, explication: 'Il s’est ensuite répandu vers Chicago et New York.' },
      { question: 'Qu’est-ce qu’une « blue note » ?', choix: ['Une note légèrement baissée qui donne la couleur du blues', 'Une note jouée à la trompette', 'Une fausse note'], bonne: 0, explication: 'Souvent la tierce, la quinte ou la septième.' },
    ],
    sources: [wp('Jazz'), wp('Bebop')],
  },
  {
    id: 'chanson', titre: 'La chanson et l’enregistrement', periode: '1877 – aujourd’hui', epoque: 'moderne',
    paragraphes: [
      'En 1877, Thomas Edison invente le phonographe, qui grave le son sur un cylindre. Quelques années plus tôt, en 1860, le Français Édouard-Léon Scott de Martinville avait déjà enregistré une voix chantant « Au clair de la lune » sur son phonautographe — un tracé qu’on ne savait pas relire. En 2008, des chercheurs l’ont transformé en son : c’est le plus ancien enregistrement de voix humaine connu.',
      'Le disque, puis la radio (années 1920) font de la chanson un art de masse. Une voix peut toucher des millions de personnes. Naissent les grandes vedettes : Piaf, Trenet, Brel, Aznavour en France ; Frank Sinatra, Ella Fitzgerald en Amérique ; Oum Kalthoum dans le monde arabe.',
      'La chanson d’auteur met au premier plan le texte : une histoire, un regard, une poésie. Le microphone change aussi la manière de chanter : on peut murmurer au lieu de projeter sa voix.',
    ],
    aRetenir: [
      '1877 : le phonographe d’Edison.',
      '1860 : « Au clair de la lune », plus ancienne voix enregistrée connue.',
      'Disque + radio = la chanson devient populaire dans le monde entier.',
    ],
    ecouter: [
      { titre: 'Au clair de la lune, 1860 (phonautographe)', recherche: 'Scott de Martinville Au clair de la lune 1860' },
      { titre: 'Charles Trenet — La Mer', recherche: 'Charles Trenet La Mer' },
    ],
    compositeurs: ['piaf', 'brel', 'oum-kalthoum', 'naomi-shemer', 'brassens'],
    morceaux: [{ id: 'au-clair-de-la-lune', note: 'Au clair de la lune — la chanson du plus ancien enregistrement connu' }],
    quiz: [
      { question: 'Quelle chanson est le plus ancien enregistrement de voix humaine connu ?', choix: ['La Marseillaise', 'Au clair de la lune', 'Frère Jacques'], bonne: 1, explication: 'Enregistrée en 1860 par Scott de Martinville, relue en 2008.' },
      { question: 'Qui invente le phonographe en 1877 ?', choix: ['Thomas Edison', 'Graham Bell', 'Les frères Lumière'], bonne: 0, explication: 'Il grave le son sur un cylindre.' },
    ],
    sources: [wp('Phonautographe'), wp('Édouard-Léon_Scott_de_Martinville'), wp('Phonographe')],
  },
  {
    id: 'rock-pop', titre: 'Rock, pop, reggae : la révolution des années 1950-1970', periode: '1950 – 1980', epoque: 'contemporain',
    paragraphes: [
      'Au milieu des années 1950, aux États-Unis, le rock’n’roll mêle rhythm and blues afro-américain et country. Chuck Berry, Little Richard, Elvis Presley font danser une génération : les adolescents deviennent un public à part entière.',
      'La guitare électrique, la basse électrique et la batterie forment le cœur du groupe de rock. Les Beatles et les Rolling Stones, venus d’Angleterre, conquièrent le monde dans les années 1960.',
      'Le studio devient un instrument : on superpose les pistes, on invente des sons. La chanson engagée (Bob Dylan) accompagne les luttes pour les droits civiques et contre la guerre.',
      'De la Jamaïque arrive le reggae, avec son contretemps caractéristique ; de Detroit la soul et la Motown ; puis le funk, le disco, le hip-hop né dans le Bronx dans les années 1970.',
    ],
    aRetenir: [
      'Le rock’n’roll naît du rhythm and blues et de la country.',
      'Guitare, basse, batterie : le groupe de rock.',
      'Le studio devient un instrument.',
    ],
    ecouter: [
      { titre: 'Chuck Berry — Johnny B. Goode', recherche: 'Chuck Berry Johnny B. Goode' },
      { titre: 'Bob Dylan — Blowin’ in the Wind', recherche: 'Bob Dylan Blowin in the Wind' },
    ],
    compositeurs: ['beatles', 'bob-marley'],
    quiz: [
      { question: 'De quels styles le rock’n’roll est-il né ?', choix: ['Rhythm and blues et country', 'Opéra et jazz', 'Valse et tango'], bonne: 0, explication: 'Au milieu des années 1950 aux États-Unis.' },
      { question: 'Dans quel quartier de New York le hip-hop est-il né ?', choix: ['Le Bronx', 'Manhattan', 'Brooklyn'], bonne: 0, explication: 'Dans les années 1970.' },
    ],
    sources: [wp('Rock'), wp('Reggae'), wp('Hip-hop')],
  },
  {
    id: 'cinema', titre: 'La musique de film', periode: '1895 – aujourd’hui', epoque: 'contemporain',
    paragraphes: [
      'Le cinéma muet n’a jamais été silencieux : dans les salles, un pianiste ou un orchestre accompagnait l’image en direct, souvent en improvisant.',
      'Avec le cinéma parlant (1927), la musique est enregistrée avec le film. À Hollywood, des compositeurs venus d’Europe, comme Max Steiner (King Kong, 1933) ou Erich Wolfgang Korngold, inventent le style symphonique du film d’aventure.',
      'Le « leitmotiv », hérité de Wagner, associe un thème à un personnage : on entend le requin des Dents de la mer avant de le voir. John Williams (Star Wars), Ennio Morricone, Nino Rota, Michel Legrand, Hans Zimmer… La musique de film est aujourd’hui l’une des musiques orchestrales les plus écoutées au monde.',
    ],
    aRetenir: [
      'Le muet était accompagné en direct.',
      'Le leitmotiv : un thème pour un personnage.',
      'La musique de film fait vivre l’orchestre symphonique aujourd’hui.',
    ],
    ecouter: [
      { titre: 'John Williams — Les Dents de la mer', recherche: 'John Williams Jaws theme' },
      { titre: 'Nino Rota — Le Parrain', recherche: 'Nino Rota Godfather theme' },
    ],
    compositeurs: ['morricone', 'john-williams'],
    quiz: [
      { question: 'Comment les films muets étaient-ils accompagnés ?', choix: ['Par un musicien ou un orchestre en direct dans la salle', 'Par un disque', 'Ils restaient silencieux'], bonne: 0, explication: 'Souvent un pianiste qui improvisait.' },
      { question: 'Qu’est-ce qu’un leitmotiv ?', choix: ['Un thème associé à un personnage ou une idée', 'Un instrument électronique', 'Le générique de fin'], bonne: 0, explication: 'Un procédé hérité de l’opéra de Wagner.' },
    ],
    sources: [wp('Musique_de_film'), wp('Leitmotiv')],
  },
  {
    id: 'musique-juive-israel', titre: 'Musiques juives et chanson israélienne', periode: 'De l’Antiquité à aujourd’hui', epoque: 'contemporain',
    paragraphes: [
      'Depuis le Temple et les Psaumes, le chant est au cœur de la vie juive. À la synagogue, la Torah est lue chantée, selon les « teamim », des signes de cantillation notés au-dessus et au-dessous du texte — une notation musicale vieille de plus de mille ans.',
      'La diaspora a créé des musiques très différentes : le chant hazzanout des chantres d’Europe de l’Est, les nigounim hassidiques (mélodies souvent sans paroles), le klezmer des musiciens de fête, les romances judéo-espagnoles (ladino), les piyyoutim des communautés d’Afrique du Nord, du Yémen, d’Irak…',
      'Avec le retour en terre d’Israël naît, dès le début du XXᵉ siècle, le « Zemer Ivri », la chanson hébraïque, qui mêle mélodies d’Europe de l’Est et d’Orient. Après 1948, les vagues d’immigration apportent leurs couleurs : la musique dite « mizrahit », d’origine orientale, devient très populaire à partir des années 1970.',
      'Des compositeurs comme Naomi Shemer, Sasha Argov ou Moshe Wilensky ont écrit des chansons que tout Israël connaît, et l’Orchestre philharmonique d’Israël, fondé en 1936 par le violoniste Bronisław Huberman, a sauvé de nombreux musiciens juifs du nazisme.',
    ],
    aRetenir: [
      'Les teamim : une notation musicale de la lecture de la Torah.',
      'Hazzanout, nigounim, klezmer, ladino, piyyoutim : une diaspora, mille musiques.',
      'Zemer Ivri et musique mizrahit : les deux grandes sources de la chanson israélienne.',
    ],
    ecouter: [
      { titre: 'Nigoun hassidique', recherche: 'Chabad niggun' },
      { titre: 'Klezmer — Odessa Bulgar', recherche: 'klezmer Odessa Bulgar' },
    ],
    compositeurs: ['naomi-shemer'],
    quiz: [
      { question: 'Que sont les teamim ?', choix: ['Les signes de cantillation de la lecture de la Torah', 'Des instruments à vent', 'Des danses de mariage'], bonne: 0, explication: 'Ils indiquent la mélodie de chaque mot.' },
      { question: 'Qui a fondé l’orchestre qui deviendra l’Orchestre philharmonique d’Israël ?', choix: ['Bronisław Huberman', 'Leonard Bernstein', 'Arthur Rubinstein'], bonne: 0, explication: 'En 1936, en accueillant des musiciens chassés d’Europe.' },
    ],
    sources: [wp('Musique_juive'), wp('Musique_israélienne'), wp('Orchestre_philharmonique_d\'Israël')],
  },
];
