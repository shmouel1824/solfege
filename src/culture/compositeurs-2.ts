import type { Compositeur } from './types';
import { wp } from './compositeurs-1';

/** Du XXᵉ siècle à nos jours, tous les styles. */
export const COMPOSITEURS_2: Compositeur[] = [
  {
    id: 'debussy', nom: 'Claude Debussy', dates: '1862 – 1918', naissance: 1862, pays: 'France',
    famille: 'classique', epoque: 'moderne',
    accroche: 'Il a libéré l’harmonie et ouvert la porte à la musique du XXᵉ siècle.',
    vie: [
      'Entré au Conservatoire de Paris à 10 ans, il remporte le prix de Rome en 1884. Mais il s’ennuie dans les règles qu’on lui enseigne et cherche d’autres couleurs.',
      'Le Prélude à l’après-midi d’un faune (1894) ouvre une ère nouvelle. Suivent l’opéra Pelléas et Mélisande (1902), La Mer, et des pièces pour piano devenues célèbres comme Clair de lune.',
    ],
    combat: 'Imposer une musique faite de couleurs et de suggestions, loin de l’héritage allemand. Il refusait l’étiquette d’« impressionniste ». Atteint d’un cancer, il meurt en mars 1918, pendant que Paris est bombardé.',
    anecdotes: [
      { titre: 'Le choc du gamelan', statut: 'atteste', texte: 'À l’Exposition universelle de Paris, en 1889, il découvre un orchestre javanais de gamelan. Ces sonorités et ces gammes différentes le marquent durablement : on en entend l’écho dans plusieurs de ses œuvres pour piano.' },
      { titre: 'Monsieur Croche', statut: 'atteste', texte: 'Critique musical redoutable, il invente un double imaginaire, « Monsieur Croche antidilettante », pour dire ce qu’il pense des concerts de son temps.' },
    ],
    ecouter: [
      { titre: 'Clair de lune', recherche: 'Debussy Clair de lune' },
      { titre: 'Prélude à l’après-midi d’un faune', recherche: 'Debussy Prélude à l\'après-midi d\'un faune' },
      { titre: 'La Cathédrale engloutie', recherche: 'Debussy La Cathédrale engloutie' },
    ],
    quiz: [
      { question: 'Quelle musique Debussy découvre-t-il à l’Exposition universelle de 1889 ?', choix: ['Le jazz', 'Le gamelan de Java', 'Le flamenco'], bonne: 1, explication: 'Un orchestre javanais de gongs et de métallophones.' },
      { question: 'Quelle étiquette Debussy refusait-il ?', choix: ['Romantique', 'Impressionniste', 'Français'], bonne: 1, explication: 'Il n’aimait pas qu’on rapproche sa musique de la peinture impressionniste.' },
    ],
    sources: [wp('Claude_Debussy')],
  },
  {
    id: 'satie', nom: 'Erik Satie', dates: '1866 – 1925', naissance: 1866, pays: 'France',
    famille: 'classique', epoque: 'moderne',
    accroche: 'Le plus excentrique des compositeurs, inventeur de la « musique d’ameublement ».',
    vie: [
      'Né à Honfleur, élève jugé médiocre au Conservatoire, il devient pianiste de cabaret à Montmartre (au Chat Noir). En 1888, il écrit les trois Gymnopédies, d’une simplicité désarmante.',
      'En 1898, il s’installe dans une petite chambre d’Arcueil où il ne laisse entrer personne. Chaque jour, il marche jusqu’à Paris et rentre à pied la nuit.',
      'À près de 40 ans, il reprend des études de contrepoint. Il compose le ballet Parade (1917) avec Cocteau et Picasso, et devient le parrain d’une génération de jeunes musiciens.',
    ],
    combat: 'La pauvreté et l’incompréhension : on le prend longtemps pour un amateur ou un farceur. Ses titres (Morceaux en forme de poire, Embryons desséchés) n’aident pas à le prendre au sérieux… ce qui l’amusait.',
    anecdotes: [
      { titre: 'Le « Velvet Gentleman »', statut: 'atteste', texte: 'En 1895, il achète sept costumes de velours identiques et n’en porte plus d’autres pendant des années, d’où son surnom de « gentilhomme de velours ».' },
      { titre: 'La chambre d’Arcueil', statut: 'atteste', texte: 'À sa mort, ses amis entrent enfin dans sa chambre. Ils y trouvent deux pianos posés l’un sur l’autre, des parapluies en quantité, des lettres jamais ouvertes… et des partitions qu’on croyait perdues.' },
      { titre: 'Vexations, 840 fois', statut: 'atteste', texte: 'Sur une courte pièce, Vexations, une indication semble demander de la jouer 840 fois de suite. En 1963, John Cage l’a fait jouer à New York par une équipe de pianistes : plus de 18 heures. Ce que Satie voulait vraiment dire reste discuté.' },
    ],
    ecouter: [
      { titre: 'Gymnopédie n° 1', recherche: 'Satie Gymnopédie 1' },
      { titre: 'Gnossienne n° 1', recherche: 'Satie Gnossienne 1' },
      { titre: 'Je te veux', recherche: 'Satie Je te veux piano' },
    ],
    quiz: [
      { question: 'Qu’a-t-on trouvé dans la chambre de Satie après sa mort ?', choix: ['Deux pianos l’un sur l’autre et des parapluies', 'Une bibliothèque de 10 000 livres', 'Rien du tout'], bonne: 0, explication: 'Et des partitions qu’on croyait perdues.' },
      { question: 'Avec qui Satie a-t-il créé le ballet Parade ?', choix: ['Cocteau et Picasso', 'Debussy et Monet', 'Ravel et Matisse'], bonne: 0, explication: 'Parade (1917), argument de Cocteau, décors de Picasso, Ballets russes.' },
    ],
    sources: [wp('Erik_Satie'), { titre: 'Gresham College — « Erik Satie: Poet, Playwright and Composer »', url: 'https://gresham.ac.uk/node/12123' }],
  },
  {
    id: 'ravel', nom: 'Maurice Ravel', dates: '1875 – 1937', naissance: 1875, pays: 'France (Pays basque)',
    famille: 'classique', epoque: 'moderne',
    accroche: 'L’horloger de l’orchestre, auteur du Boléro.',
    vie: [
      'Né à Ciboure, au Pays basque, d’une mère basque et d’un père ingénieur suisse, il grandit à Paris. Compositeur d’une précision extrême, il écrit pour le piano (Pavane pour une infante défunte, Gaspard de la nuit) et pour l’orchestre (Daphnis et Chloé, La Valse).',
      'En 1922, il orchestre les Tableaux d’une exposition de Moussorgski ; c’est cette version que l’on joue le plus souvent.',
      'En 1928, il écrit le Boléro, qui devient l’une des œuvres les plus jouées au monde.',
    ],
    combat: 'Pendant la Première Guerre mondiale, refusé dans l’aviation, il s’engage comme conducteur de camion. À la fin de sa vie, une maladie du cerveau l’empêche d’écrire la musique qu’il entend encore dans sa tête.',
    anecdotes: [
      { titre: 'L’« affaire Ravel »', statut: 'atteste', texte: 'Il tente cinq fois le prix de Rome sans l’obtenir. En 1905, alors qu’il est déjà célèbre, il est éliminé dès les épreuves préliminaires : le scandale est tel que le directeur du Conservatoire doit démissionner.' },
      { titre: 'Un concerto pour la main gauche', statut: 'atteste', texte: 'Le pianiste Paul Wittgenstein a perdu le bras droit à la guerre. Ravel lui écrit un concerto pour la main gauche seule (1930), qui sonne comme s’il y avait deux mains.' },
      { titre: 'Il refuse la Légion d’honneur', statut: 'atteste', texte: 'En 1920, il refuse d’être décoré de la Légion d’honneur.' },
    ],
    ecouter: [
      { titre: 'Boléro', recherche: 'Ravel Boléro' },
      { titre: 'Pavane pour une infante défunte', recherche: 'Ravel Pavane pour une infante défunte' },
      { titre: 'Concerto pour la main gauche', recherche: 'Ravel Concerto pour la main gauche' },
    ],
    quiz: [
      { question: 'Pour qui Ravel a-t-il écrit un concerto pour la main gauche ?', choix: ['Un pianiste qui avait perdu le bras droit à la guerre', 'Un pianiste gaucher', 'Un enfant'], bonne: 0, explication: 'Paul Wittgenstein.' },
      { question: 'Combien de fois Ravel a-t-il tenté le prix de Rome sans l’obtenir ?', choix: ['Une', 'Trois', 'Cinq'], bonne: 2, explication: 'Son élimination en 1905 fit scandale.' },
    ],
    sources: [wp('Maurice_Ravel')],
  },
  {
    id: 'stravinsky', nom: 'Igor Stravinsky', dates: '1882 – 1971', naissance: 1882, pays: 'Russie, puis France et États-Unis',
    famille: 'classique', epoque: 'moderne',
    accroche: 'L’homme du Sacre du printemps, qui a changé de style — et de pays — plusieurs fois.',
    vie: [
      'Étudiant en droit à Saint-Pétersbourg, il prend des leçons privées avec Rimski-Korsakov. Pour les Ballets russes de Diaghilev, il écrit L’Oiseau de feu (1910), Petrouchka (1911) et Le Sacre du printemps (1913).',
      'Exilé après la révolution de 1917, il vit en Suisse, en France, puis s’installe aux États-Unis en 1939 ; il devient citoyen américain en 1945.',
      'Il revient en URSS en 1962, à 80 ans, pour la première fois depuis un demi-siècle. Il est enterré à Venise.',
    ],
    combat: 'L’exil et la remise en question permanente : style russe, puis néoclassique, puis sériel à plus de 70 ans.',
    anecdotes: [
      { titre: 'Le scandale du Sacre', statut: 'atteste', texte: 'Le 29 mai 1913, au théâtre des Champs-Élysées, la première du Sacre du printemps tourne au chahut : rires, sifflets, disputes dans la salle. Les récits ont sans doute grossi la « bagarre », mais le tumulte est bien attesté.' },
      { titre: 'Arrêté pour l’hymne américain ?', statut: 'legende', texte: 'En 1944, à Boston, il dirige son propre arrangement de l’hymne américain. La police lui signale une loi interdisant de « modifier » l’hymne, et il le retire du programme. Mais il n’a jamais été arrêté : la célèbre « photo d’identité judiciaire » est en réalité une photo de demande de visa.' },
    ],
    ecouter: [
      { titre: 'Le Sacre du printemps', recherche: 'Stravinsky Rite of Spring' },
      { titre: 'L’Oiseau de feu — Final', recherche: 'Stravinsky Firebird Finale' },
      { titre: 'Petrouchka', recherche: 'Stravinsky Petrushka' },
    ],
    quiz: [
      { question: 'Quelle œuvre provoque un chahut à sa création en 1913 ?', choix: ['Le Boléro', 'Le Sacre du printemps', 'La Mer'], bonne: 1, explication: 'Au théâtre des Champs-Élysées, le 29 mai 1913.' },
      { question: 'Stravinsky a-t-il été arrêté à Boston pour son arrangement de l’hymne américain ?', choix: ['Oui, une nuit en prison', 'Non, il a reçu un avertissement', 'Oui, avec une amende'], bonne: 1, explication: 'La « photo d’arrestation » est une photo de visa.' },
    ],
    sources: [wp('Igor_Stravinsky'), { titre: 'BBC Music Magazine — « Stravinsky’s Star-Spangled Banner »', url: 'https://www.classical-music.com/features/articles/stravinskys-star-spangled-banner/' }],
  },
  {
    id: 'gershwin', nom: 'George Gershwin', dates: '1898 – 1937', naissance: 1898, pays: 'États-Unis',
    famille: 'jazz', epoque: 'moderne',
    accroche: 'Le fils d’immigrés juifs de Brooklyn qui a marié le jazz et la salle de concert.',
    vie: [
      'Né à Brooklyn de parents juifs venus de Russie, il quitte l’école à 15 ans pour devenir « song plugger » : pianiste chargé de faire connaître les chansons d’un éditeur à Tin Pan Alley, le quartier des éditeurs new-yorkais.',
      'En 1919, sa chanson « Swanee », chantée par Al Jolson, est un immense succès. En 1924, sa Rhapsody in Blue fait entrer le jazz au concert.',
      'Avec son frère Ira (paroles), il écrit des dizaines de chansons et l’opéra Porgy and Bess (1935), dont est tiré « Summertime ».',
    ],
    combat: 'Être pris au sérieux par le monde classique, qui le jugeait trop « populaire ». Il meurt à 38 ans d’une tumeur au cerveau.',
    anecdotes: [
      { titre: 'Une rhapsodie annoncée dans le journal', statut: 'atteste', texte: 'Selon le récit d’Ira, George apprend dans un journal que le chef Paul Whiteman annonce une nouvelle œuvre de Gershwin pour un concert… dans cinq semaines. Il l’écrit en partie dans le train : ce sera la Rhapsody in Blue.' },
      { titre: 'La réponse de Ravel', statut: 'discute', texte: 'Gershwin aurait demandé des leçons à Ravel, qui aurait refusé : « Pourquoi devenir un Ravel de second ordre quand vous êtes un Gershwin de premier ordre ? » La rencontre a eu lieu, mais la phrase existe en plusieurs versions.' },
    ],
    ecouter: [
      { titre: 'Rhapsody in Blue', recherche: 'Gershwin Rhapsody in Blue' },
      { titre: 'Summertime (Porgy and Bess)', recherche: 'Gershwin Summertime Porgy and Bess' },
      { titre: 'Un Américain à Paris', recherche: 'Gershwin An American in Paris' },
    ],
    quiz: [
      { question: 'De quel opéra de Gershwin vient « Summertime » ?', choix: ['Porgy and Bess', 'West Side Story', 'Carmen'], bonne: 0, explication: 'Porgy and Bess, 1935.' },
      { question: 'Qu’est-ce qu’un « song plugger » ?', choix: ['Un pianiste qui fait connaître les chansons d’un éditeur', 'Un technicien de radio', 'Un critique de jazz'], bonne: 0, explication: 'Gershwin l’a été dès 15 ans à Tin Pan Alley.' },
    ],
    sources: [wp('George_Gershwin')],
  },
  {
    id: 'ellington', nom: 'Duke Ellington', dates: '1899 – 1974', naissance: 1899, pays: 'États-Unis',
    famille: 'jazz', epoque: 'moderne',
    accroche: 'Le plus grand compositeur du jazz, qui écrivait pour chacun de ses musiciens.',
    vie: [
      'Né à Washington, il reçoit enfant le surnom de « Duke » pour son élégance. Pianiste, il forme un orchestre qui joue de 1927 à 1931 au Cotton Club de Harlem, avec des retransmissions à la radio.',
      'Pendant près de cinquante ans, il dirige son orchestre et écrit plus d’un millier d’œuvres, souvent avec son complice Billy Strayhorn, auteur de « Take the A Train ».',
      'Il reçoit la médaille présidentielle de la Liberté en 1969.',
    ],
    combat: 'Le racisme : au Cotton Club, les musiciens noirs jouaient devant un public exclusivement blanc. Ellington répond par la dignité et par une musique qui raconte l’histoire afro-américaine (Black, Brown and Beige).',
    anecdotes: [
      { titre: 'Le Pulitzer refusé', statut: 'atteste', texte: 'En 1965, le jury de musique du prix Pulitzer propose de lui décerner une distinction spéciale ; le conseil refuse et aucun prix de musique n’est donné cette année-là. Ellington, 66 ans, répond avec humour que le destin ne veut pas qu’il soit célèbre trop jeune. Un Pulitzer spécial lui est attribué à titre posthume en 1999.' },
      { titre: 'Écrire pour des personnes', statut: 'atteste', texte: 'Il ne composait pas pour « une trompette » mais pour un trompettiste précis, en pensant à son son à lui. Quand un musicien quittait l’orchestre, ses morceaux changeaient.' },
    ],
    ecouter: [
      { titre: 'Take the A Train', recherche: 'Duke Ellington Take the A Train' },
      { titre: 'In a Sentimental Mood', recherche: 'Duke Ellington In a Sentimental Mood' },
      { titre: 'Mood Indigo', recherche: 'Duke Ellington Mood Indigo' },
    ],
    quiz: [
      { question: 'Qui a composé « Take the A Train », l’indicatif de l’orchestre d’Ellington ?', choix: ['Duke Ellington', 'Billy Strayhorn', 'Louis Armstrong'], bonne: 1, explication: 'Billy Strayhorn, son fidèle collaborateur.' },
      { question: 'Qu’a fait le conseil du Pulitzer en 1965 ?', choix: ['Il a refusé la distinction proposée pour Ellington', 'Il l’a récompensé', 'Il a créé un prix du jazz'], bonne: 0, explication: 'Une distinction posthume lui a été remise en 1999.' },
    ],
    sources: [wp('Duke_Ellington'), { titre: 'Pulitzer.org — Duke Ellington', url: 'https://www.pulitzer.org/winners/duke-ellington' }],
  },
  {
    id: 'armstrong', nom: 'Louis Armstrong', dates: '1901 – 1971', naissance: 1901, pays: 'États-Unis',
    famille: 'jazz', epoque: 'moderne',
    accroche: 'Du foyer pour enfants de La Nouvelle-Orléans au sommet du monde : la trompette et la voix du jazz.',
    vie: [
      'Il grandit dans une grande pauvreté à La Nouvelle-Orléans. Après avoir tiré en l’air avec un pistolet un soir de Nouvel An, enfant, il est placé dans un foyer pour enfants noirs : c’est là qu’il apprend le cornet.',
      'Son mentor, King Oliver, le fait venir à Chicago en 1922. Avec ses Hot Five et Hot Seven (1925-1928), il invente le solo de jazz moderne et popularise le chant « scat », sur des syllabes sans paroles.',
      'Surnommé « Satchmo », il devient une vedette mondiale de la trompette et du chant.',
    ],
    combat: 'La ségrégation. En 1957, lors de la crise de Little Rock, il critique publiquement le président Eisenhower et annule une tournée officielle en URSS — un geste rare pour une star de l’époque.',
    anecdotes: [
      { titre: 'Il détrône les Beatles', statut: 'atteste', texte: 'Le 9 mai 1964, en pleine Beatlemania, sa version de « Hello, Dolly! » atteint la 1ʳᵉ place du classement américain, mettant fin à 14 semaines de règne des Beatles. À 62 ans, il devient l’artiste le plus âgé à y parvenir.' },
      { titre: 'Le scat, par accident ?', statut: 'discute', texte: 'Armstrong racontait que, pendant l’enregistrement de « Heebie Jeebies » (1926), la feuille des paroles serait tombée et qu’il aurait improvisé des syllabes. Une belle histoire, mais le scat existait déjà avant lui.' },
    ],
    ecouter: [
      { titre: 'What a Wonderful World', recherche: 'Louis Armstrong What a Wonderful World' },
      { titre: 'West End Blues (1928)', recherche: 'Louis Armstrong West End Blues' },
      { titre: 'Hello, Dolly!', recherche: 'Louis Armstrong Hello Dolly' },
    ],
    quiz: [
      { question: 'Où Louis Armstrong a-t-il appris le cornet ?', choix: ['Au conservatoire', 'Dans un foyer pour enfants', 'Dans l’armée'], bonne: 1, explication: 'Au Colored Waif’s Home de La Nouvelle-Orléans.' },
      { question: 'Quelle chanson d’Armstrong a mis fin à la série de n° 1 des Beatles en 1964 ?', choix: ['What a Wonderful World', 'Hello, Dolly!', 'Mack the Knife'], bonne: 1, explication: 'Le 9 mai 1964.' },
    ],
    sources: [wp('Louis_Armstrong'), { titre: 'Billboard — Chart Rewind 1964 (via Yahoo)', url: 'https://www.yahoo.com/entertainment/chart-rewind-1964-louis-armstrong-130000032.html' }],
  },
  {
    id: 'nina-simone', nom: 'Nina Simone', dates: '1933 – 2003', naissance: 1933, pays: 'États-Unis, puis France',
    famille: 'jazz', epoque: 'contemporain',
    accroche: 'Elle rêvait d’être pianiste classique ; elle est devenue la voix du combat pour les droits civiques.',
    vie: [
      'Née Eunice Waymon en Caroline du Nord, elle joue du piano à l’église dès 3 ans. Son rêve : devenir la première grande pianiste classique noire des États-Unis.',
      'Refusée en 1951 par le prestigieux Curtis Institute de Philadelphie, elle joue dans un bar d’Atlantic City. Pour que sa mère, pasteure, ne sache pas qu’elle joue « la musique du diable », elle prend le nom de scène de Nina Simone.',
      'Elle mêle jazz, blues, gospel et Bach dans un style unique. Elle passe la fin de sa vie en France, où elle meurt.',
    ],
    combat: 'Les droits civiques des Afro-Américains. En 1963, après l’assassinat du militant Medgar Evers et l’attentat contre une église de Birmingham qui tue quatre fillettes, elle écrit en colère « Mississippi Goddam ».',
    anecdotes: [
      { titre: 'Le diplôme, enfin', statut: 'atteste', texte: 'Deux jours avant sa mort, en 2003, le Curtis Institute — qui l’avait refusée un demi-siècle plus tôt — lui décerne un diplôme honorifique.' },
      { titre: 'Pourquoi a-t-elle été refusée ?', statut: 'discute', texte: 'Nina Simone était convaincue que son refus de 1951 tenait au racisme. L’institut a toujours parlé du niveau très élevé de la sélection. Les deux versions coexistent.' },
    ],
    ecouter: [
      { titre: 'Feeling Good', recherche: 'Nina Simone Feeling Good' },
      { titre: 'My Baby Just Cares for Me', recherche: 'Nina Simone My Baby Just Cares for Me' },
      { titre: 'Mississippi Goddam', recherche: 'Nina Simone Mississippi Goddam' },
    ],
    quiz: [
      { question: 'Quel était le premier rêve de Nina Simone ?', choix: ['Être chanteuse de jazz', 'Être pianiste classique', 'Être actrice'], bonne: 1, explication: 'Elle voulait être la première grande pianiste classique noire américaine.' },
      { question: 'Pourquoi a-t-elle pris un nom de scène ?', choix: ['Pour que sa mère ne sache pas qu’elle jouait dans un bar', 'Pour un contrat de disque', 'Par superstition'], bonne: 0, explication: 'Sa mère était pasteure méthodiste.' },
    ],
    sources: [wp('Nina_Simone')],
  },
  {
    id: 'piaf', nom: 'Édith Piaf', dates: '1915 – 1963', naissance: 1915, pays: 'France',
    famille: 'chanson', epoque: 'moderne',
    accroche: 'La « Môme » chantait dans la rue ; elle est devenue la voix de la France.',
    vie: [
      'Née Édith Gassion à Paris, elle passe une partie de son enfance chez sa grand-mère en Normandie, puis suit son père, acrobate, sur les routes. Adolescente, elle chante dans les rues.',
      'En 1935, un patron de cabaret, Louis Leplée, la remarque et la baptise « la Môme Piaf » (piaf : moineau). Elle devient une immense vedette.',
      'Elle écrit elle-même les paroles de « La Vie en rose » (1945). « Non, je ne regrette rien » (1960) est l’une de ses dernières grandes chansons.',
    ],
    combat: 'Une vie de drames : la pauvreté, la maladie, et la mort de son grand amour, le boxeur Marcel Cerdan, dans un accident d’avion en 1949. Elle meurt à 47 ans ; des dizaines de milliers de personnes suivent son enterrement à Paris.',
    anecdotes: [
      { titre: 'Née sous un réverbère ?', statut: 'legende', texte: 'La plaque du 72, rue de Belleville raconte qu’elle est née sur ces marches. Son acte de naissance indique en réalité l’hôpital Tenon, tout proche.' },
      { titre: 'Le « moineau »', statut: 'atteste', texte: 'Louis Leplée trouve qu’elle ressemble à un petit moineau, menue et vive : « piaf » en argot. Le surnom devient son nom.' },
    ],
    ecouter: [
      { titre: 'La Vie en rose', recherche: 'Edith Piaf La Vie en rose' },
      { titre: 'Hymne à l’amour', recherche: 'Edith Piaf Hymne à l\'amour' },
      { titre: 'Non, je ne regrette rien', recherche: 'Edith Piaf Non je ne regrette rien' },
    ],
    quiz: [
      { question: 'Que veut dire « piaf » ?', choix: ['Moineau', 'Petite fleur', 'Chanteuse'], bonne: 0, explication: 'En argot parisien, un piaf est un moineau.' },
      { question: 'Édith Piaf est-elle vraiment née sur un trottoir de Belleville ?', choix: ['Oui', 'Non, à l’hôpital Tenon', 'On ne sait rien de sa naissance'], bonne: 1, explication: 'C’est ce qu’indique son acte de naissance.' },
    ],
    sources: [wp('Édith_Piaf')],
  },
  {
    id: 'brel', nom: 'Jacques Brel', dates: '1929 – 1978', naissance: 1929, pays: 'Belgique',
    famille: 'chanson', epoque: 'contemporain',
    accroche: 'Le Belge qui chantait comme on se bat, puis a tout quitté pour le ciel et la mer.',
    vie: [
      'Né à Bruxelles, il travaille d’abord dans la cartonnerie familiale. En 1953, il part tenter sa chance à Paris, où il chante dans les cabarets.',
      'Il devient l’un des plus grands auteurs-compositeurs-interprètes de langue française : « Ne me quitte pas » (1959), « Amsterdam », « Le Plat Pays », « Quand on n’a que l’amour ».',
      'En 1966-1967, au sommet de sa gloire, il arrête la scène. Pilote et marin, il finit par s’installer aux îles Marquises, en Polynésie française.',
    ],
    combat: 'Rester libre : il quitte la scène pour ne pas se répéter. Malade d’un cancer du poumon, il enregistre encore un dernier album en 1977.',
    anecdotes: [
      { titre: 'L’avion des Marquises', statut: 'atteste', texte: 'À Hiva Oa, il utilise son petit avion, le « Jojo », pour rendre service aux habitants des îles, transportant notamment courrier et malades. Il est enterré à Atuona, près du peintre Paul Gauguin.' },
      { titre: '« Amsterdam », jamais en studio', statut: 'atteste', texte: 'L’une de ses chansons les plus célèbres n’a jamais été enregistrée en studio : la version connue est celle d’un concert à l’Olympia (1964).' },
    ],
    ecouter: [
      { titre: 'Ne me quitte pas', recherche: 'Jacques Brel Ne me quitte pas' },
      { titre: 'Amsterdam (Olympia 1964)', recherche: 'Jacques Brel Amsterdam Olympia 1964' },
      { titre: 'Le Plat Pays', recherche: 'Jacques Brel Le Plat Pays' },
    ],
    quiz: [
      { question: 'Où Jacques Brel a-t-il passé la fin de sa vie ?', choix: ['En Provence', 'Aux îles Marquises', 'À Bruxelles'], bonne: 1, explication: 'À Hiva Oa, en Polynésie française.' },
      { question: 'Pourquoi Brel arrête-t-il la scène en 1967 ?', choix: ['Pour ne pas se répéter', 'À cause d’un accident', 'Faute de public'], bonne: 0, explication: 'Il arrête au sommet de sa gloire.' },
    ],
    sources: [wp('Jacques_Brel')],
  },
  {
    id: 'beatles', nom: 'Les Beatles (Lennon & McCartney)', dates: '1960 – 1970', naissance: 1940, pays: 'Angleterre (Liverpool)',
    famille: 'pop', epoque: 'contemporain',
    accroche: 'Quatre garçons de Liverpool qui ont changé la musique populaire en dix ans.',
    vie: [
      'Le 6 juillet 1957, John Lennon, 16 ans, rencontre Paul McCartney, 15 ans, à une fête paroissiale de Liverpool. George Harrison les rejoint, puis Ringo Starr en 1962.',
      'Après des années à jouer des nuits entières dans les clubs de Hambourg, ils explosent en 1963. Leur passage à la télévision américaine (Ed Sullivan Show, février 1964) est vu par plus de 70 millions de téléspectateurs.',
      'En 1966, ils arrêtent les tournées pour se consacrer au studio : Sgt. Pepper (1967), l’« Album blanc », Abbey Road. Le groupe se sépare en 1970.',
    ],
    combat: 'Exister en tant que musiciens malgré l’hystérie : sur scène, les cris du public couvraient tellement la musique qu’ils ne s’entendaient plus jouer — l’une des raisons de l’arrêt des concerts.',
    anecdotes: [
      { titre: '« Yesterday », née d’un rêve', statut: 'atteste', texte: 'Paul McCartney raconte s’être réveillé avec la mélodie complète en tête. Persuadé de l’avoir entendue quelque part, il la fait écouter à tout le monde pendant des semaines. Faute de paroles, il la chante d’abord sur « Scrambled eggs » (« œufs brouillés »).' },
      { titre: 'Refusés par Decca', statut: 'atteste', texte: 'Le 1ᵉʳ janvier 1962, ils passent une audition chez Decca, qui les refuse. La phrase prêtée à un responsable, « les groupes à guitares, c’est fini », est restée célèbre — sa formulation exacte est incertaine.' },
      { titre: 'Le concert sur le toit', statut: 'atteste', texte: 'Le 30 janvier 1969, ils donnent un concert surprise sur le toit de leur maison de disques à Londres, jusqu’à l’arrivée de la police. C’est leur dernière apparition publique ensemble.' },
    ],
    ecouter: [
      { titre: 'Yesterday', recherche: 'The Beatles Yesterday' },
      { titre: 'Let It Be', recherche: 'The Beatles Let It Be' },
      { titre: 'Here Comes the Sun', recherche: 'The Beatles Here Comes the Sun' },
    ],
    quiz: [
      { question: 'Comment McCartney a-t-il trouvé la mélodie de « Yesterday » ?', choix: ['Dans un rêve', 'En écoutant Bach', 'Dans un vieux carnet'], bonne: 0, explication: 'Il l’a d’abord chantée sur « Scrambled eggs ».' },
      { question: 'Pourquoi les Beatles ont-ils arrêté les tournées en 1966 ?', choix: ['Ils ne s’entendaient plus jouer à cause des cris', 'Ils s’étaient séparés', 'Ils étaient malades'], bonne: 0, explication: 'Ils se consacrent ensuite au studio.' },
    ],
    sources: [wp('The_Beatles'), wp('Yesterday_(chanson)')],
  },
  {
    id: 'bob-marley', nom: 'Bob Marley', dates: '1945 – 1981', naissance: 1945, pays: 'Jamaïque',
    famille: 'monde', epoque: 'contemporain',
    accroche: 'Du ghetto de Trench Town à la scène du monde entier : la voix du reggae.',
    vie: [
      'Né à Nine Mile, en Jamaïque, d’une mère jamaïcaine noire et d’un père blanc, il grandit à Trench Town, quartier pauvre de Kingston. Il fonde les Wailers avec Peter Tosh et Bunny Wailer.',
      'Rastafari convaincu, il fait du reggae une musique mondiale, avec des chansons d’espoir, d’amour et de révolte : « One Love », « No Woman, No Cry », « Redemption Song ».',
    ],
    combat: 'La paix dans une Jamaïque déchirée par la violence politique. En 1980, il est invité à chanter pour l’indépendance du Zimbabwe. Il meurt d’un cancer à 36 ans.',
    anecdotes: [
      { titre: 'Blessé, il chante quand même', statut: 'atteste', texte: 'Le 3 décembre 1976, des hommes armés tirent dans sa maison ; il est blessé. Deux jours plus tard, il monte quand même sur scène pour le concert « Smile Jamaica ».' },
      { titre: 'Les mains des deux rivaux', statut: 'atteste', texte: 'Au « One Love Peace Concert » de 1978, il fait monter sur scène les deux chefs politiques rivaux, Michael Manley et Edward Seaga, et leur fait se serrer la main devant la foule.' },
    ],
    ecouter: [
      { titre: 'Redemption Song', recherche: 'Bob Marley Redemption Song' },
      { titre: 'One Love', recherche: 'Bob Marley One Love' },
      { titre: 'No Woman, No Cry (live)', recherche: 'Bob Marley No Woman No Cry live' },
    ],
    quiz: [
      { question: 'Qu’a fait Bob Marley deux jours après avoir été blessé par balle en 1976 ?', choix: ['Il a quitté la Jamaïque', 'Il a chanté au concert Smile Jamaica', 'Il a enregistré un album'], bonne: 1, explication: 'Il a tenu à monter sur scène.' },
      { question: 'Pour l’indépendance de quel pays Marley a-t-il chanté en 1980 ?', choix: ['Le Zimbabwe', 'Le Kenya', 'L’Éthiopie'], bonne: 0, explication: 'Il était invité aux célébrations de l’indépendance du Zimbabwe.' },
    ],
    sources: [wp('Bob_Marley')],
  },
  {
    id: 'oum-kalthoum', nom: 'Oum Kalthoum', dates: 'vers 1898/1904 – 1975', naissance: 1904, pays: 'Égypte',
    famille: 'monde', epoque: 'moderne',
    accroche: '« L’Astre de l’Orient » : pendant près de quarante ans, le monde arabe s’arrêtait pour l’écouter.',
    vie: [
      'Fille d’un imam de village du delta du Nil, elle apprend à chanter en écoutant son père enseigner à son frère. Enfant, elle se produit habillée en garçon avec la troupe familiale.',
      'Installée au Caire, elle devient la plus grande chanteuse du monde arabe. À partir des années 1930, ses concerts du premier jeudi du mois sont retransmis à la radio : des chansons qui peuvent durer plus d’une heure, chaque phrase reprise et variée selon l’émotion du public.',
      'En 1964, « Enta Omri », sa première collaboration avec le compositeur Mohammed Abdel Wahab, devient un monument.',
    ],
    combat: 'S’imposer comme femme et artiste, de la campagne égyptienne au sommet. Après la guerre de 1967, elle donne des concerts dans de nombreux pays au profit de l’Égypte.',
    anecdotes: [
      { titre: 'Une date de naissance incertaine', statut: 'discute', texte: 'Les naissances n’étaient pas systématiquement enregistrées dans l’Égypte rurale de l’époque : selon les sources, elle est née fin 1898 ou en 1904. Même les encyclopédies ne s’accordent pas.' },
      { titre: 'Des funérailles immenses', statut: 'atteste', texte: 'À sa mort, en février 1975, des millions de personnes envahissent les rues du Caire pour ses funérailles, l’une des plus grandes foules de l’histoire égyptienne.' },
    ],
    ecouter: [
      { titre: 'Enta Omri', recherche: 'Oum Kalthoum Enta Omri' },
      { titre: 'Alf Leila wa Leila', recherche: 'Oum Kalthoum Alf Leila wa Leila' },
      { titre: 'El Atlal', recherche: 'Oum Kalthoum El Atlal' },
    ],
    quiz: [
      { question: 'Quand les concerts d’Oum Kalthoum étaient-ils retransmis à la radio ?', choix: ['Chaque premier jeudi du mois', 'Chaque vendredi midi', 'Une fois par an'], bonne: 0, explication: 'Une soirée que tout le monde arabe attendait.' },
      { question: 'Pourquoi ne connaît-on pas sa date de naissance exacte ?', choix: ['Elle l’a cachée', 'Les naissances n’étaient pas toujours enregistrées à la campagne', 'Ses papiers ont brûlé'], bonne: 1, explication: 'Selon les sources : 1898 ou 1904.' },
    ],
    sources: [wp('Oum_Kalthoum'), { titre: 'Encyclopædia Britannica — Umm Kulthūm', url: 'https://explore.britannica.com/explore/100women/profiles/umm-kulthum' }],
  },
  {
    id: 'naomi-shemer', nom: 'Naomi Shemer', dates: '1930 – 2004', naissance: 1930, pays: 'Israël',
    famille: 'chanson', epoque: 'contemporain',
    accroche: 'La « première dame de la chanson israélienne », auteure de « Yerushalayim shel zahav ».',
    vie: [
      'Née au kibboutz Kinneret, au bord du lac de Tibériade, elle étudie le piano puis la musique à Jérusalem. Elle écrit des chansons pour les troupes de l’armée, le théâtre et la radio.',
      'En 1967, la radio lui commande une chanson sur Jérusalem pour le Festival de la chanson israélienne. « Yerushalayim shel zahav » (Jérusalem d’or), chantée par Shuli Natan, est créée le 15 mai 1967. Trois semaines plus tard éclate la guerre des Six Jours ; elle ajoute une strophe, et la chanson devient un hymne.',
      'Elle écrit aussi « Al kol ele », « Lu yehi » (1973), et des centaines d’autres chansons. Elle reçoit le prix Israël en 1983 et repose à Kinneret.',
    ],
    combat: 'Mettre en mots et en musique l’histoire et les espoirs d’un pays jeune, souvent dans la guerre ; « Lu yehi » est écrite pendant la guerre de Kippour.',
    anecdotes: [
      { titre: 'L’aveu posthume', statut: 'atteste', texte: 'Des années durant, elle a nié que la mélodie de « Yerushalayim shel zahav » ressemblait à une berceuse basque, « Pello Joxepe ». En 2005, après sa mort, le journal Haaretz publie une lettre qu’elle avait écrite au compositeur Gil Aldema : elle y reconnaît avoir entendu la berceuse et s’en être inspirée sans le vouloir, et le charge de le dire après sa mort. Le chanteur basque Paco Ibáñez, qui l’avait chantée en Israël en 1962, a répondu qu’il en était plutôt heureux.' },
      { titre: '« Lu yehi » et « Let It Be »', statut: 'atteste', texte: 'Elle a elle-même expliqué que « Lu yehi » (« Qu’il en soit ainsi ») est née de la chanson des Beatles « Let It Be », dont elle a gardé l’idée de prière.' },
    ],
    ecouter: [
      { titre: 'Yerushalayim shel zahav', recherche: 'Yerushalayim shel zahav Shuli Natan' },
      { titre: 'Al kol ele', recherche: 'Naomi Shemer Al kol ele' },
      { titre: 'Lu yehi', recherche: 'Naomi Shemer Lu yehi' },
    ],
    quiz: [
      { question: 'Qui a chanté pour la première fois « Yerushalayim shel zahav » en 1967 ?', choix: ['Ofra Haza', 'Shuli Natan', 'Naomi Shemer elle-même'], bonne: 1, explication: 'Au Festival de la chanson israélienne, le 15 mai 1967.' },
      { question: 'De quelle chanson s’est-elle inspirée sans le vouloir pour la mélodie ?', choix: ['Une berceuse basque', 'Un chant hassidique', 'Une chanson de Brel'], bonne: 0, explication: '« Pello Joxepe », qu’elle avait entendue chantée par Paco Ibáñez.' },
    ],
    sources: [wp('Naomi_Shemer'), { titre: 'Ynetnews — lettre de Naomi Shemer à Gil Aldema (2005)', url: 'https://www.ynetnews.com/articles/0,7340,L-3081572,00.html' }, { titre: 'Wikipedia (en) — Jerusalem of Gold', url: 'https://en.wikipedia.org/wiki/Jerusalem_of_Gold' }],
  },
  {
    id: 'morricone', nom: 'Ennio Morricone', dates: '1928 – 2020', naissance: 1928, pays: 'Italie',
    famille: 'film', epoque: 'contemporain',
    accroche: 'Plus de 500 musiques de films, et un sifflement que le monde entier reconnaît.',
    vie: [
      'Fils d’un trompettiste romain, il étudie la trompette et la composition au conservatoire Sainte-Cécile. Il commence comme arrangeur pour la radio et la chanson.',
      'Son ancien camarade d’école primaire, Sergio Leone, lui confie la musique de ses westerns : Pour une poignée de dollars, Le Bon, la Brute et le Truand, Il était une fois dans l’Ouest. Il invente des sons nouveaux : sifflements, guitare électrique, cris, voix de soprano.',
      'Il écrit aussi pour Mission, Cinema Paradiso, Les Incorruptibles…',
    ],
    combat: 'Faire reconnaître la musique de film comme un art à part entière. Il a toujours refusé de s’installer à Hollywood et est resté à Rome. Après cinq nominations, il reçoit un Oscar d’honneur en 2007, puis un Oscar pour Les Huit Salopards en 2016, à 87 ans.',
    anecdotes: [
      { titre: 'La musique avant le tournage', statut: 'atteste', texte: 'Pour certains films de Leone, la musique était composée avant le tournage et diffusée sur le plateau, pour que les acteurs jouent au rythme de la musique.' },
      { titre: 'Sa propre nécrologie', statut: 'atteste', texte: 'À sa mort, en juillet 2020, son avocat lit un texte que Morricone avait écrit lui-même et qui commence par : « Moi, Ennio Morricone, je suis mort. » Il y fait ses adieux à ses proches et demande des funérailles privées pour « ne pas déranger ».' },
    ],
    ecouter: [
      { titre: 'Le Bon, la Brute et le Truand — thème', recherche: 'Morricone The Good the Bad and the Ugly theme' },
      { titre: 'Mission — Gabriel’s Oboe', recherche: 'Morricone Gabriel\'s Oboe' },
      { titre: 'Cinema Paradiso — thème', recherche: 'Morricone Cinema Paradiso theme' },
    ],
    quiz: [
      { question: 'Comment Morricone connaissait-il Sergio Leone ?', choix: ['Ils avaient été camarades d’école primaire', 'Ils s’étaient rencontrés à Hollywood', 'Leone était son professeur'], bonne: 0, explication: 'Ils avaient été dans la même classe enfants.' },
      { question: 'À quel âge Morricone reçoit-il son Oscar pour Les Huit Salopards ?', choix: ['47 ans', '67 ans', '87 ans'], bonne: 2, explication: 'En 2016.' },
    ],
    sources: [wp('Ennio_Morricone'), { titre: 'AGI — « Il necrologio di Morricone scritto da se medesimo »', url: 'https://www.agi.it/spettacolo/musica/news/2020-07-06/morricone-necrologio-9078947/' }],
  },
];
