import type { Compositeur } from './types';
import { wp } from './compositeurs-1';

/** Troisième série (décembre 2026) : de la Renaissance au cinéma, en passant par le ragtime, la chanson et l'Inde. */
export const COMPOSITEURS_3: Compositeur[] = [
  {
    id: 'josquin', nom: 'Josquin des Prez', dates: 'vers 1450 – 1521', naissance: 1450, pays: 'Comté de Hainaut (France / Belgique actuelles)',
    famille: 'classique', epoque: 'renaissance',
    accroche: 'La première « star » de l’histoire de la musique, que l’on appelait simplement par son prénom.',
    vie: [
      'Né dans le Hainaut, il fait carrière en Italie, comme beaucoup de musiciens du Nord : à Milan chez les Sforza, puis à Rome, dans la chapelle du pape, et enfin à Ferrare auprès du duc Hercule d’Este.',
      'Il écrit des messes, des motets et des chansons à plusieurs voix, comme le motet Ave Maria… virgo serena ou la chanson Mille regretz. Ses voix se répondent en imitation, avec une clarté et une émotion nouvelles.',
      'En 1502, l’imprimeur vénitien Ottaviano Petrucci publie un recueil de messes consacré à lui seul : c’est le premier livre de musique imprimée dédié à un seul compositeur. Il meurt en 1521 à Condé-sur-l’Escaut.',
    ],
    combat: 'Se faire une place dans les cours italiennes, très rivales, où l’on se disputait les meilleurs chanteurs. On le disait doué… et exigeant : un rapport de 1502 au duc de Ferrare le trouve meilleur compositeur qu’Heinrich Isaac, mais plus difficile à vivre et plus cher.',
    anecdotes: [
      { titre: 'Le maître des notes', statut: 'atteste', texte: 'Martin Luther l’admirait : selon ses Propos de table, Josquin est « le maître des notes ; elles doivent faire ce qu’il veut, tandis que les autres compositeurs doivent faire ce que veulent les notes ».' },
      { titre: 'Une messe avec un nom dedans', statut: 'atteste', texte: 'Pour la Missa Hercules Dux Ferrariae, il transforme les voyelles du nom du duc (Her-cu-les Dux Fer-ra-ri-ae) en notes de solmisation (ré, ut, ré, ut, ré, fa, mi, ré). Le nom du duc devient le thème de toute la messe !' },
      { titre: 'Une signature sur un mur', statut: 'discute', texte: 'Lors d’une restauration de la chapelle Sixtine, on a découvert le nom « Josquin » gravé dans le mur de la tribune des chanteurs. Il pourrait s’agir de sa propre main, du temps où il chantait pour le pape.' },
    ],
    ecouter: [
      { titre: 'Ave Maria… virgo serena', recherche: 'Josquin Ave Maria virgo serena' },
      { titre: 'Mille regretz', recherche: 'Josquin Mille regretz' },
      { titre: 'El Grillo (Le Grillon)', recherche: 'Josquin El Grillo' },
    ],
    quiz: [
      { question: 'Qu’a-t-on imprimé pour la première fois en 1502, à Venise ?', choix: ['Un livre de messes d’un seul compositeur, Josquin', 'La première partition pour piano', 'Le premier opéra'], bonne: 0, explication: 'Les Misse Josquin d’Ottaviano Petrucci.' },
      { question: 'D’où vient le thème de la Missa Hercules Dux Ferrariae ?', choix: ['D’un chant populaire', 'Des voyelles du nom du duc de Ferrare', 'D’une mélodie grégorienne'], bonne: 1, explication: 'Chaque voyelle donne une syllabe de solmisation, donc une note.' },
    ],
    sources: [wp('Josquin_des_Prez'), { titre: 'Richard Sherr (Smith College) — Introduction à Josquin', url: 'https://sophia.smith.edu/~rsherr/josintro.htm' }],
  },
  {
    id: 'rameau', nom: 'Jean-Philippe Rameau', dates: '1683 – 1764', naissance: 1683, pays: 'France',
    famille: 'classique', epoque: 'baroque',
    accroche: 'Le savant de l’harmonie, devenu à 50 ans le plus grand compositeur d’opéra français.',
    vie: [
      'Né à Dijon, il est longtemps organiste en province, à Clermont-Ferrand, Dijon ou Lyon. Il compose des pièces pour clavecin restées célèbres, comme La Poule, Le Rappel des oiseaux ou Les Sauvages.',
      'En 1722, il publie à Paris son Traité de l’harmonie : il y explique comment les accords se construisent et s’enchaînent. Ce livre fait de lui le grand théoricien de son temps.',
      'Il n’écrit son premier opéra, Hippolyte et Aricie, qu’en 1733, à 50 ans. Suivent Les Indes galantes (1735) et Castor et Pollux (1737). Il devient compositeur de la chambre du roi Louis XV.',
    ],
    combat: 'Être sans cesse au cœur des querelles. À ses débuts, les partisans de Lully (les « lullistes ») attaquent sa musique, jugée trop savante et bruyante. Vingt ans plus tard, lors de la Querelle des Bouffons (1752), Rousseau et les amateurs d’opéra italien le traitent au contraire de vieux classique.',
    anecdotes: [
      { titre: 'Les Sauvages', statut: 'atteste', texte: 'En 1725, deux chefs amérindiens venus de Louisiane dansent au Théâtre-Italien de Paris. Rameau en tire une pièce pour clavecin, Les Sauvages, qu’il reprendra dans la dernière partie des Indes galantes.' },
      { titre: 'Le chant faux du curé', statut: 'legende', texte: 'On raconte que sur son lit de mort, Rameau aurait reproché au prêtre qui chantait près de lui… de chanter faux. L’histoire est jolie, mais rien ne prouve qu’elle soit vraie.' },
    ],
    ecouter: [
      { titre: 'Les Sauvages (clavecin)', recherche: 'Rameau Les Sauvages clavecin' },
      { titre: 'Le Rappel des oiseaux', recherche: 'Rameau Le Rappel des oiseaux' },
      { titre: 'Les Indes galantes — Danse du Grand Calumet de la paix', recherche: 'Rameau Indes galantes forêts paisibles' },
    ],
    quiz: [
      { question: 'Quel livre Rameau publie-t-il en 1722 ?', choix: ['Un traité de l’harmonie', 'Une méthode de violon', 'Un recueil de chansons'], bonne: 0, explication: 'Le Traité de l’harmonie réduite à ses principes naturels.' },
      { question: 'À quel âge Rameau écrit-il son premier opéra ?', choix: ['À 20 ans', 'À 35 ans', 'À 50 ans'], bonne: 2, explication: 'Hippolyte et Aricie, en 1733.' },
    ],
    sources: [wp('Jean-Philippe_Rameau'), wp('Querelle_des_Bouffons')],
  },
  {
    id: 'haydn', nom: 'Joseph Haydn', dates: '1732 – 1809', naissance: 1732, pays: 'Autriche',
    famille: 'classique', epoque: 'classique',
    accroche: '« Papa Haydn », le père de la symphonie et du quatuor à cordes.',
    vie: [
      'Fils d’un charron, il devient enfant de chœur à la cathédrale Saint-Étienne de Vienne. Renvoyé quand sa voix mue, il vit de leçons et apprend seul la composition, en étudiant les traités.',
      'En 1761, il entre au service des princes Esterházy, pour près de trente ans. Loin de Vienne, avec son propre orchestre, il peut tout essayer : « j’étais obligé de devenir original », dira-t-il. Il écrit 104 symphonies et près de 70 quatuors.',
      'Libre à la mort du prince, il triomphe à Londres en 1791 et 1794. Il y compose ses dernières symphonies, puis, de retour à Vienne, l’oratorio La Création (1798).',
    ],
    combat: 'Toute une vie de serviteur : à la cour Esterházy, il porte la livrée et dépend du prince pour chaque congé. Il ne connaît la liberté et la gloire qu’à près de 60 ans. Son mariage fut, de son propre aveu, malheureux.',
    anecdotes: [
      { titre: 'La symphonie des Adieux', statut: 'atteste', texte: 'En 1772, le prince prolonge le séjour d’été et les musiciens ne peuvent pas rentrer voir leur famille. Dans le finale de sa Symphonie n° 45, Haydn fait sortir les musiciens un par un, en soufflant leur bougie. Le prince comprend… et donne congé dès le lendemain.' },
      { titre: 'La Surprise', statut: 'atteste', texte: 'Dans le mouvement lent de sa Symphonie n° 94, une mélodie très douce est soudain interrompue par un accord fortissimo, avec timbales. D’où son surnom : « La Surprise ».' },
      { titre: 'Le crâne volé', statut: 'atteste', texte: 'Quelques jours après sa mort, deux admirateurs passionnés de phrénologie font voler son crâne pour l’étudier. Il ne rejoint le reste de son corps, à Eisenstadt, qu’en 1954 : 145 ans plus tard.' },
    ],
    ecouter: [
      { titre: 'Symphonie n° 94 « La Surprise » — 2e mouvement', recherche: 'Haydn Symphony 94 Surprise Andante' },
      { titre: 'Quatuor « L’Empereur », op. 76 n° 3 — 2e mouvement', recherche: 'Haydn Emperor Quartet op 76 no 3 Poco adagio' },
      { titre: 'Concerto pour trompette — finale', recherche: 'Haydn Trumpet Concerto finale' },
    ],
    quiz: [
      { question: 'Comment les musiciens quittent-ils la scène dans la Symphonie des Adieux ?', choix: ['Tous ensemble, en saluant', 'Un par un, en soufflant leur bougie', 'En courant'], bonne: 1, explication: 'Un message au prince : il est temps de rentrer à la maison.' },
      { question: 'Pour quelle famille princière Haydn a-t-il travaillé près de trente ans ?', choix: ['Les Habsbourg', 'Les Esterházy', 'Les Médicis'], bonne: 1, explication: 'De 1761 à 1790, à Eisenstadt et à Esterháza.' },
    ],
    sources: [wp('Joseph_Haydn'), wp('Symphonie_n°_45_de_Haydn'), { titre: 'Wikipedia (en) — Haydn’s skull', url: 'https://en.wikipedia.org/wiki/Haydn%27s_skull' }],
  },
  {
    id: 'robert-schumann', nom: 'Robert Schumann', dates: '1810 – 1856', naissance: 1810, pays: 'Allemagne',
    famille: 'classique', epoque: 'romantique',
    accroche: 'Le poète du piano, qui écrivait de la musique comme on tient un journal intime.',
    vie: [
      'Fils d’un libraire de Zwickau, il étudie le droit pour rassurer sa mère, mais ne pense qu’à la musique. À Leipzig, il prend des leçons de piano avec Friedrich Wieck… dont la fille, Clara, deviendra sa femme.',
      'Une blessure à la main l’empêche de devenir pianiste. Il se tourne vers la composition et la critique : en 1834, il fonde une revue musicale où il défend les jeunes talents. Il compose les Scènes d’enfants (1838), puis, en 1840, l’année de son mariage, plus de 130 lieder.',
      'En 1848, il écrit l’Album pour la jeunesse pour ses filles. Mais sa santé mentale se dégrade : en 1854, il se jette dans le Rhin. Il meurt deux ans plus tard dans une clinique près de Bonn.',
    ],
    combat: 'Épouser Clara malgré son père, qui s’y oppose de toutes ses forces : il faut un procès pour que le mariage ait lieu, en 1840. Puis lutter, toute sa vie, contre des crises de dépression et une maladie dont on discute encore la nature.',
    anecdotes: [
      { titre: 'Florestan et Eusebius', statut: 'atteste', texte: 'Dans ses critiques, il signe sous deux noms qui représentent les deux côtés de son caractère : Florestan, le fougueux, et Eusebius, le rêveur. On les retrouve dans sa musique, par exemple dans le Carnaval.' },
      { titre: '« Chapeau bas, messieurs, un génie ! »', statut: 'atteste', texte: 'C’est par ces mots qu’en 1831 il présente aux lecteurs un jeune Polonais inconnu : Frédéric Chopin. En 1853, il annonce de la même façon un autre inconnu de 20 ans, Johannes Brahms.' },
      { titre: 'La main blessée', statut: 'discute', texte: 'On a longtemps dit qu’il s’était abîmé un doigt avec un appareil censé l’assouplir. D’autres pensent à une maladie ou à un traitement médical de l’époque. La vraie cause reste discutée.' },
    ],
    ecouter: [
      { titre: 'Rêverie (Träumerei), Scènes d’enfants', recherche: 'Schumann Träumerei' },
      { titre: 'Dichterliebe (L’Amour du poète)', recherche: 'Schumann Dichterliebe' },
      { titre: 'Concerto pour piano en la mineur', recherche: 'Schumann Piano Concerto A minor' },
    ],
    morceaux: [
      { id: 'melodie-schumann', note: 'Mélodie, la première pièce de l’Album pour la jeunesse, en entier' },
      { id: 'gai-laboureur', note: 'Le gai laboureur (Album pour la jeunesse)' },
      { id: 'chanson-du-chasseur', note: 'Chanson du chasseur (Album pour la jeunesse)' },
      { id: 'un-choral-schumann', note: 'Un choral (Album pour la jeunesse)' },
      { id: 'gens-et-pays-lointains', note: 'Gens et pays lointains (Scènes d’enfants)' },
    ],
    quiz: [
      { question: 'Pour qui Schumann écrit-il l’Album pour la jeunesse ?', choix: ['Pour ses filles', 'Pour ses élèves du conservatoire', 'Pour le roi de Saxe'], bonne: 0, explication: 'En 1848, pour les leçons de piano de ses enfants.' },
      { question: 'Quels sont les deux personnages imaginaires de Schumann ?', choix: ['Tristan et Isolde', 'Florestan et Eusebius', 'Papageno et Papagena'], bonne: 1, explication: 'Le fougueux et le rêveur : les deux faces de Schumann.' },
    ],
    sources: [wp('Robert_Schumann'), wp('Album_pour_la_jeunesse')],
  },
  {
    id: 'brahms', nom: 'Johannes Brahms', dates: '1833 – 1897', naissance: 1833, pays: 'Allemagne (vit à Vienne)',
    famille: 'classique', epoque: 'romantique',
    accroche: 'L’héritier de Beethoven, auteur de la berceuse la plus chantée au monde.',
    vie: [
      'Fils d’un contrebassiste de Hambourg, il joue très jeune du piano pour gagner sa vie. En 1853, le violoniste Joseph Joachim l’envoie chez les Schumann : Robert l’annonce au monde musical comme un génie.',
      'Après la mort de Robert, il reste toute sa vie très proche de Clara Schumann. Installé à Vienne, il compose Un requiem allemand (1868), les Danses hongroises et une immense musique de chambre.',
      'Il met plus de vingt ans à achever sa Première Symphonie (1876), écrasé par l’ombre de Beethoven. Il en écrira quatre, et meurt à Vienne en 1897.',
    ],
    combat: 'Être à la hauteur de Beethoven. Exigeant jusqu’à l’excès, il détruit lui-même de nombreuses œuvres qu’il jugeait imparfaites. On l’oppose aussi à Wagner et Liszt dans une querelle qu’il n’a jamais cherchée.',
    anecdotes: [
      { titre: 'Une berceuse pour un bébé', statut: 'atteste', texte: 'En 1868, il écrit son Wiegenlied (Berceuse, op. 49 n° 4) pour son amie Bertha Faber, qui vient d’avoir un fils. La mélodie glisse discrètement une chanson viennoise que Bertha lui chantait autrefois.' },
      { titre: '« La Dixième de Beethoven »', statut: 'atteste', texte: 'Le chef d’orchestre Hans von Bülow surnomme la Première Symphonie de Brahms « la Dixième », comme si elle prolongeait les neuf symphonies de Beethoven. Dans le finale, un thème rappelle d’ailleurs l’Ode à la joie.' },
      { titre: 'Le pianiste des tavernes', statut: 'discute', texte: 'On a longtemps raconté qu’enfant, il jouait la nuit dans les tavernes mal famées du port de Hambourg. Des historiens pensent aujourd’hui que ce récit a été très exagéré.' },
    ],
    ecouter: [
      { titre: 'Berceuse (Wiegenlied), op. 49 n° 4', recherche: 'Brahms Wiegenlied Lullaby' },
      { titre: 'Danse hongroise n° 5', recherche: 'Brahms Hungarian Dance 5' },
      { titre: 'Symphonie n° 3 — 3e mouvement', recherche: 'Brahms Symphony 3 third movement Poco allegretto' },
    ],
    morceaux: [{ id: 'berceuse-brahms', note: 'La Berceuse (Wiegenlied), mélodie vérifiée' }],
    quiz: [
      { question: 'Combien d’années Brahms a-t-il mis à achever sa Première Symphonie ?', choix: ['Deux ans', 'Plus de vingt ans', 'Six mois'], bonne: 1, explication: 'Il la commence vers 1855 et la termine en 1876.' },
      { question: 'Qui a présenté le jeune Brahms au monde musical en 1853 ?', choix: ['Robert Schumann', 'Franz Liszt', 'Richard Wagner'], bonne: 0, explication: 'Dans un article intitulé « Voies nouvelles ».' },
    ],
    sources: [wp('Johannes_Brahms'), wp('Wiegenlied_(Brahms)')],
  },
  {
    id: 'grieg', nom: 'Edvard Grieg', dates: '1843 – 1907', naissance: 1843, pays: 'Norvège',
    famille: 'classique', epoque: 'romantique',
    accroche: 'La voix de la Norvège, de ses fjords et de ses trolls.',
    vie: [
      'Né à Bergen, il étudie au conservatoire de Leipzig, en Allemagne. De retour en Norvège, il découvre les danses et les chansons de son pays et décide d’en nourrir sa musique.',
      'Son Concerto pour piano en la mineur (1868) le rend célèbre dans toute l’Europe. En 1875, Henrik Ibsen lui demande la musique de scène de sa pièce Peer Gynt : Au matin et Dans l’antre du roi de la montagne font le tour du monde.',
      'Il épouse sa cousine, la chanteuse Nina Hagerup, et écrit pour elle de nombreuses mélodies. Il compose aussi 66 Pièces lyriques pour piano. Il vit à Troldhaugen, sa villa au bord d’un lac près de Bergen.',
    ],
    combat: 'Une santé fragile : une grave maladie pulmonaire, contractée pendant ses études, ne le quitte plus. Il doit aussi faire exister une musique norvégienne, dans un pays alors uni à la Suède et dominé musicalement par l’Allemagne.',
    anecdotes: [
      { titre: 'Liszt déchiffre le concerto', statut: 'atteste', texte: 'En 1870, à Rome, Grieg présente son concerto à Franz Liszt. Celui-ci le joue directement sur la partition manuscrite, à vue, et l’encourage chaleureusement à continuer dans cette voie.' },
      { titre: 'Le roi de la montagne… qu’il n’aimait pas', statut: 'atteste', texte: 'Son morceau le plus célèbre, Dans l’antre du roi de la montagne, ne lui plaisait guère : dans une lettre, il dit qu’il « sent la bouse de vache » et le nationalisme satisfait de lui-même.' },
    ],
    ecouter: [
      { titre: 'Peer Gynt — Au matin', recherche: 'Grieg Peer Gynt Morning Mood' },
      { titre: 'Peer Gynt — Dans l’antre du roi de la montagne', recherche: 'Grieg In the Hall of the Mountain King' },
      { titre: 'Concerto pour piano en la mineur — début', recherche: 'Grieg Piano Concerto A minor' },
    ],
    quiz: [
      { question: 'Pour quelle pièce de théâtre Grieg écrit-il Au matin ?', choix: ['Peer Gynt, d’Ibsen', 'Hamlet, de Shakespeare', 'Faust, de Goethe'], bonne: 0, explication: 'La musique de scène de Peer Gynt (1875).' },
      { question: 'Quel grand pianiste a joué le concerto de Grieg à vue, sur le manuscrit ?', choix: ['Chopin', 'Liszt', 'Rachmaninov'], bonne: 1, explication: 'À Rome, en 1870.' },
    ],
    sources: [wp('Edvard_Grieg'), wp('Peer_Gynt_(Grieg)')],
  },
  {
    id: 'puccini', nom: 'Giacomo Puccini', dates: '1858 – 1924', naissance: 1858, pays: 'Italie',
    famille: 'classique', epoque: 'romantique',
    accroche: 'Le maître de l’émotion à l’opéra : La Bohème, Tosca, Madama Butterfly, Turandot.',
    vie: [
      'Né à Lucques, dans une famille de musiciens d’église depuis cinq générations, il semble destiné à l’orgue. Mais une représentation d’Aida de Verdi lui donne l’envie d’écrire pour l’opéra.',
      'Après ses études à Milan, il triomphe avec Manon Lescaut (1893), puis La Bohème (1896), Tosca (1900) et Madama Butterfly (1904). Ses héroïnes fragiles et ses mélodies inoubliables bouleversent le public.',
      'Il vit à Torre del Lago, au bord d’un lac, entre la chasse, les voitures et la composition. Atteint d’un cancer de la gorge, il meurt à Bruxelles en 1924, sans avoir terminé Turandot.',
    ],
    combat: 'Douter sans cesse : il cherchait longtemps ses sujets et réécrivait beaucoup. La première de Madama Butterfly, à la Scala de Milan en 1904, fut un désastre ; il retravailla l’opéra, qui triompha quelques mois plus tard à Brescia.',
    anecdotes: [
      { titre: '« Ici le maître est mort »', statut: 'atteste', texte: 'Lors de la création de Turandot en 1926, le chef Arturo Toscanini s’arrête à l’endroit où Puccini avait cessé d’écrire. Il pose sa baguette et dit au public que l’opéra s’arrête là, où le maître est mort.' },
      { titre: 'À pied jusqu’à Pise', statut: 'discute', texte: 'On raconte qu’à 17 ans, il serait allé à pied de Lucques à Pise, une trentaine de kilomètres, pour voir Aida. Le récit vient de ses biographes ; les détails varient selon les versions.' },
    ],
    ecouter: [
      { titre: 'Turandot — Nessun dorma', recherche: 'Puccini Nessun dorma' },
      { titre: 'Gianni Schicchi — O mio babbino caro', recherche: 'Puccini O mio babbino caro' },
      { titre: 'Madama Butterfly — Un bel dì vedremo', recherche: 'Puccini Un bel di vedremo' },
    ],
    quiz: [
      { question: 'Quel opéra de Puccini est resté inachevé à sa mort ?', choix: ['La Bohème', 'Tosca', 'Turandot'], bonne: 2, explication: 'Il a été complété par Franco Alfano et créé en 1926.' },
      { question: 'Comment s’est passée la première de Madama Butterfly, en 1904 ?', choix: ['Un triomphe', 'Un désastre', 'Elle a été annulée'], bonne: 1, explication: 'Puccini l’a retravaillé ; la nouvelle version a triomphé à Brescia.' },
    ],
    sources: [wp('Giacomo_Puccini'), wp('Turandot')],
  },
  {
    id: 'rachmaninov', nom: 'Sergueï Rachmaninov', dates: '1873 – 1943', naissance: 1873, pays: 'Russie (puis États-Unis)',
    famille: 'classique', epoque: 'moderne',
    accroche: 'Le dernier grand romantique, pianiste aux mains immenses.',
    vie: [
      'Né dans une famille de la noblesse russe, il étudie au conservatoire de Moscou. Très jeune, il écrit un Prélude en do dièse mineur qui devient si célèbre que le public le réclame partout… au point de l’agacer.',
      'En 1897, la création de sa Première Symphonie est un échec terrible. Il cesse presque de composer pendant trois ans, jusqu’à ce qu’un médecin, le docteur Nikolaï Dahl, l’aide à reprendre confiance. Il écrit alors son Deuxième Concerto pour piano (1901), qu’il lui dédie.',
      'Après la révolution de 1917, il quitte la Russie pour toujours. Pour faire vivre sa famille, il devient l’un des plus grands pianistes de concert de son temps, aux États-Unis surtout. Il meurt en Californie en 1943.',
    ],
    combat: 'La dépression après l’échec de sa symphonie, puis l’exil : loin de la Russie, il compose beaucoup moins, pris par les tournées. Il disait que, sans sa terre natale, il avait perdu l’envie d’écrire.',
    anecdotes: [
      { titre: 'Des mains de géant', statut: 'discute', texte: 'Ses mains étaient immenses : selon ses contemporains, il pouvait couvrir une douzième, voire une treizième, au piano. Certains médecins ont supposé une maladie expliquant sa grande taille, mais ce n’est qu’une hypothèse.' },
      { titre: 'La 18e variation', statut: 'atteste', texte: 'Dans sa Rhapsodie sur un thème de Paganini (1934), la célèbre 18e variation est en fait le thème de Paganini renversé, joué « à l’envers » : les montées deviennent des descentes. Rachmaninov aurait dit qu’elle était faite « pour son agent ».' },
    ],
    ecouter: [
      { titre: 'Concerto pour piano n° 2 — début', recherche: 'Rachmaninoff Piano Concerto 2 first movement' },
      { titre: 'Rhapsodie sur un thème de Paganini — 18e variation', recherche: 'Rachmaninoff Rhapsody Paganini Variation 18' },
      { titre: 'Vocalise', recherche: 'Rachmaninoff Vocalise' },
    ],
    quiz: [
      { question: 'À qui Rachmaninov dédie-t-il son Deuxième Concerto ?', choix: ['Au tsar', 'Au docteur Dahl, qui l’a aidé à guérir', 'À Tchaïkovski'], bonne: 1, explication: 'Le médecin l’avait aidé à sortir de sa dépression.' },
      { question: 'Comment est construite la célèbre 18e variation de la Rhapsodie ?', choix: ['Le thème de Paganini renversé', 'Une valse de Chopin', 'Un chant russe'], bonne: 0, explication: 'Les intervalles du thème sont inversés.' },
    ],
    sources: [wp('Sergueï_Rachmaninov'), wp('Rhapsodie_sur_un_thème_de_Paganini')],
  },
  {
    id: 'bartok', nom: 'Béla Bartók', dates: '1881 – 1945', naissance: 1881, pays: 'Hongrie',
    famille: 'classique', epoque: 'moderne',
    accroche: 'Le compositeur chercheur, qui a enregistré des milliers de chansons paysannes.',
    vie: [
      'Né en Hongrie (dans une ville aujourd’hui roumaine), il devient un excellent pianiste et professeur à l’Académie de musique de Budapest.',
      'À partir de 1905, avec son ami Zoltán Kodály, il parcourt les villages avec un phonographe pour enregistrer les chants des paysans hongrois, slovaques, roumains, et jusqu’en Algérie et en Turquie. Ces mélodies, avec leurs rythmes irréguliers, transforment sa propre musique.',
      'Il écrit six quatuors à cordes, des concertos, et le Mikrokosmos, 153 pièces de piano progressives. Opposé au nazisme, il émigre aux États-Unis en 1940. Malade et pauvre, il y compose son Concerto pour orchestre (1943) et meurt à New York en 1945.',
    ],
    combat: 'Refuser la fausse musique « populaire » des salons pour retrouver la vraie, celle des villages. Puis l’exil : aux États-Unis, sa musique est peu jouée et sa leucémie l’affaiblit. Il meurt peu avant que ses œuvres ne deviennent célèbres.',
    anecdotes: [
      { titre: 'Le Mikrokosmos, pour son fils', statut: 'atteste', texte: 'Le Mikrokosmos est né des leçons de piano de son fils Péter. Les 153 pièces vont de quelques notes à de vrais morceaux de concert : un « petit monde » pour apprendre la musique moderne pas à pas.' },
      { titre: 'Le phonographe dans les villages', statut: 'atteste', texte: 'Pour noter les chansons exactement, il les enregistrait sur des cylindres de cire, puis les transcrivait note par note, avec tous leurs ornements. Il a ainsi rassemblé plusieurs milliers de mélodies.' },
    ],
    ecouter: [
      { titre: 'Danses populaires roumaines', recherche: 'Bartok Romanian Folk Dances piano' },
      { titre: 'Allegro barbaro', recherche: 'Bartok Allegro barbaro' },
      { titre: 'Concerto pour orchestre — finale', recherche: 'Bartok Concerto for Orchestra finale' },
    ],
    quiz: [
      { question: 'Avec quel appareil Bartók enregistrait-il les chants des villages ?', choix: ['Un magnétophone à cassettes', 'Un phonographe à cylindres de cire', 'Un téléphone'], bonne: 1, explication: 'Il transcrivait ensuite chaque chanson note par note.' },
      { question: 'Pour qui Bartók a-t-il commencé le Mikrokosmos ?', choix: ['Pour son fils Péter', 'Pour la reine de Hongrie', 'Pour ses étudiants américains'], bonne: 0, explication: 'Des pièces progressives pour les leçons de piano de son fils.' },
    ],
    sources: [wp('Béla_Bartók'), wp('Mikrokosmos')],
  },
  {
    id: 'scott-joplin', nom: 'Scott Joplin', dates: 'vers 1868 – 1917', naissance: 1868, pays: 'États-Unis',
    famille: 'jazz', epoque: 'moderne',
    accroche: 'Le « roi du ragtime », dont le piano sautillant annonce le jazz.',
    vie: [
      'Né au Texas dans une famille afro-américaine modeste, il apprend le piano très jeune, avec l’aide d’un professeur allemand qui lui fait découvrir la musique classique.',
      'Pianiste itinérant, il s’installe à Sedalia (Missouri). En 1899, il publie le Maple Leaf Rag, qui connaît un immense succès. Suivent The Entertainer (1902) et des dizaines de rags.',
      'Il rêve d’être reconnu comme un compositeur sérieux et écrit un opéra, Treemonisha. Il ne parvient jamais à le faire monter vraiment. Il meurt à New York en 1917, presque oublié.',
    ],
    combat: 'Être pris au sérieux. Pour beaucoup, le ragtime n’était qu’une musique de bar, et un compositeur noir avait peu de chances d’être joué dans les salles de concert. Il a demandé qu’on joue ses rags « pas vite », comme de vraies pièces de piano.',
    anecdotes: [
      { titre: 'Un contrat rare', statut: 'atteste', texte: 'Pour le Maple Leaf Rag, son éditeur John Stark lui accorde un pourcentage sur chaque partition vendue, ce qui était rare pour un musicien noir à l’époque. Le morceau lui assure un petit revenu toute sa vie.' },
      { titre: 'Une résurrection au cinéma', statut: 'atteste', texte: 'En 1973, le film L’Arnaque (The Sting) reprend The Entertainer : le monde entier redécouvre Joplin. Son opéra Treemonisha est enfin monté en entier en 1972, et il reçoit à titre posthume un prix Pulitzer spécial en 1976.' },
    ],
    ecouter: [
      { titre: 'The Entertainer', recherche: 'Scott Joplin The Entertainer piano' },
      { titre: 'Maple Leaf Rag', recherche: 'Scott Joplin Maple Leaf Rag' },
      { titre: 'Solace', recherche: 'Scott Joplin Solace' },
    ],
    quiz: [
      { question: 'Quel rag de Joplin, publié en 1899, a fait sa célébrité ?', choix: ['Maple Leaf Rag', 'In the Mood', 'Take Five'], bonne: 0, explication: 'La « feuille d’érable », du nom d’un club de Sedalia.' },
      { question: 'Quel film a fait redécouvrir The Entertainer en 1973 ?', choix: ['Le Parrain', 'L’Arnaque', 'Les Dents de la mer'], bonne: 1, explication: 'The Sting, avec Paul Newman et Robert Redford.' },
    ],
    sources: [wp('Scott_Joplin'), wp('Ragtime')],
  },
  {
    id: 'miles-davis', nom: 'Miles Davis', dates: '1926 – 1991', naissance: 1926, pays: 'États-Unis',
    famille: 'jazz', epoque: 'contemporain',
    accroche: 'Le trompettiste qui a réinventé le jazz au moins cinq fois.',
    vie: [
      'Fils d’un dentiste de l’Illinois, il part à 18 ans étudier à la Juilliard School de New York. Il quitte vite l’école pour jouer avec son idole, le saxophoniste Charlie Parker, roi du bebop.',
      'Il invente sans cesse : le jazz « cool » et feutré (Birth of the Cool, 1949-1950), puis le jazz modal avec Kind of Blue (1959), qui devient l’album de jazz le plus vendu de l’histoire, avec John Coltrane et Bill Evans.',
      'En 1970, avec Bitches Brew, il mêle le jazz au rock et aux instruments électriques : c’est le jazz fusion. Il joue jusqu’à sa mort en 1991.',
    ],
    combat: 'La dépendance à l’héroïne au début des années 1950, dont il sort seul, à force de volonté. Le racisme aussi : en 1959, devant le club où il jouait à New York, il est frappé par un policier.',
    anecdotes: [
      { titre: 'Le son de la sourdine', statut: 'atteste', texte: 'Sa sonorité si personnelle vient souvent d’une sourdine en métal (la sourdine Harmon) placée dans le pavillon de sa trompette : un son fragile, presque une voix qui murmure.' },
      { titre: 'Le dos au public', statut: 'atteste', texte: 'Il lui arrivait de jouer en tournant le dos au public, ce qu’on lui a beaucoup reproché. Lui expliquait qu’il écoutait et dirigeait ses musiciens.' },
      { titre: '« Joue ce qui n’est pas là »', statut: 'legende', texte: 'On lui prête de nombreuses phrases sur l’art des silences, comme « ne joue pas ce qui est là, joue ce qui n’y est pas ». Leur origine exacte est incertaine, mais elles résument bien son style.' },
    ],
    ecouter: [
      { titre: 'So What (Kind of Blue)', recherche: 'Miles Davis So What' },
      { titre: 'Blue in Green (Kind of Blue)', recherche: 'Miles Davis Blue in Green' },
      { titre: '’Round Midnight', recherche: 'Miles Davis Round Midnight 1956' },
    ],
    quiz: [
      { question: 'Quel album de Miles Davis est le disque de jazz le plus vendu ?', choix: ['Kind of Blue', 'Bitches Brew', 'A Love Supreme'], bonne: 0, explication: 'Enregistré en 1959, avec Coltrane et Bill Evans.' },
      { question: 'Avec quel musicien Miles Davis a-t-il quitté l’école pour jouer ?', choix: ['Louis Armstrong', 'Charlie Parker', 'Elvis Presley'], bonne: 1, explication: 'Le saxophoniste, maître du bebop.' },
    ],
    sources: [wp('Miles_Davis'), wp('Kind_of_Blue')],
  },
  {
    id: 'brassens', nom: 'Georges Brassens', dates: '1921 – 1981', naissance: 1921, pays: 'France',
    famille: 'chanson', epoque: 'contemporain',
    accroche: 'Le poète à la guitare et à la moustache, ami des copains et des chats.',
    vie: [
      'Né à Sète, mauvais élève mais passionné de poésie grâce à un professeur de français, il monte à Paris à 18 ans. Il lit énormément à la bibliothèque et apprend seul la guitare.',
      'En 1943, il est envoyé travailler de force en Allemagne (le STO). En permission en 1944, il ne repart pas et se cache chez Jeanne Planche, impasse Florimont, à Paris. Il y vivra plus de vingt ans, entouré de chats, de chiens et d’un canard.',
      'En 1952, la chanteuse Patachou le pousse à monter sur scène. Le succès est immédiat. Il chante ses propres poèmes et met en musique Villon, Hugo, Aragon ou Paul Fort. Il reçoit en 1967 le grand prix de poésie de l’Académie française.',
    ],
    combat: 'Sa timidité : il transpirait et souffrait sur scène, mais y montait quand même. Ses chansons libres et parfois provocantes, comme Le Gorille, ont été un temps interdites à la radio.',
    anecdotes: [
      { titre: 'L’impasse Florimont', statut: 'atteste', texte: 'Il a vécu plus de vingt ans chez Jeanne et Marcel Planche, dans une maison sans eau courante ni électricité au début. Sa Chanson pour l’Auvergnat est un remerciement à ceux qui l’ont aidé quand il n’avait rien.' },
      { titre: 'Toujours la même guitare… ou presque', statut: 'atteste', texte: 'Sur scène, il joue assis, un pied sur une chaise, avec sa guitare et une contrebasse pour seul accompagnement : Pierre Nicolas l’accompagna pendant presque toute sa carrière.' },
    ],
    ecouter: [
      { titre: 'Les Copains d’abord', recherche: 'Brassens Les copains d\'abord' },
      { titre: 'Chanson pour l’Auvergnat', recherche: 'Brassens Chanson pour l\'Auvergnat' },
      { titre: 'Le Petit Cheval (poème de Paul Fort)', recherche: 'Brassens Le petit cheval' },
    ],
    quiz: [
      { question: 'Qui a poussé Brassens à chanter sur scène en 1952 ?', choix: ['Édith Piaf', 'Patachou', 'Jacques Brel'], bonne: 1, explication: 'Elle chantait ses chansons et l’a invité à les chanter lui-même.' },
      { question: 'Quel prix Brassens a-t-il reçu en 1967 ?', choix: ['Le prix Goncourt', 'Le grand prix de poésie de l’Académie française', 'Un Oscar'], bonne: 1, explication: 'La reconnaissance de son œuvre de poète.' },
    ],
    sources: [wp('Georges_Brassens'), wp('Impasse_Florimont')],
  },
  {
    id: 'ravi-shankar', nom: 'Ravi Shankar', dates: '1920 – 2012', naissance: 1920, pays: 'Inde',
    famille: 'monde', epoque: 'contemporain',
    accroche: 'Le maître du sitar, qui a fait découvrir la musique indienne au monde entier.',
    vie: [
      'Né à Bénarès, il passe une partie de sa jeunesse à Paris, où il danse dans la troupe de son frère aîné, le danseur Uday Shankar.',
      'À 18 ans, il renonce à la danse pour étudier le sitar auprès d’un grand maître, Allauddin Khan, pendant sept ans, dans la tradition indienne du lien entre maître et disciple. Il compose ensuite pour la radio indienne et pour les films de Satyajit Ray.',
      'À partir des années 1950, il joue en Europe et en Amérique. Il enregistre avec le violoniste Yehudi Menuhin, enseigne le sitar à George Harrison des Beatles et joue aux festivals de Monterey (1967) et de Woodstock (1969).',
    ],
    combat: 'Faire comprendre une musique savante très ancienne à un public occidental qui n’en connaissait rien… sans la réduire à une mode. À la fin des années 1960, il regrettait que certains spectateurs viennent l’écouter comme on vient à un concert de rock.',
    anecdotes: [
      { titre: 'On applaudit l’accordage', statut: 'atteste', texte: 'Au Concert pour le Bangladesh, en 1971, le public applaudit longuement… les musiciens qui accordaient leurs instruments. Ravi Shankar répond avec humour : si l’accordage vous plaît autant, j’espère que vous aimerez encore plus la musique !' },
      { titre: 'Deux filles musiciennes', statut: 'atteste', texte: 'Ses deux filles sont devenues musiciennes : Anoushka Shankar, virtuose du sitar comme lui, et la chanteuse de jazz Norah Jones.' },
    ],
    ecouter: [
      { titre: 'Raga Jog (concert)', recherche: 'Ravi Shankar Raga Jog' },
      { titre: 'West Meets East, avec Yehudi Menuhin', recherche: 'Ravi Shankar Yehudi Menuhin West Meets East' },
      { titre: 'Pather Panchali — musique du film', recherche: 'Ravi Shankar Pather Panchali theme' },
    ],
    quiz: [
      { question: 'À quel musicien des Beatles Ravi Shankar a-t-il enseigné le sitar ?', choix: ['John Lennon', 'George Harrison', 'Ringo Starr'], bonne: 1, explication: 'À partir de 1966.' },
      { question: 'Quel instrument Ravi Shankar a-t-il rendu célèbre en Occident ?', choix: ['Le sitar', 'Le oud', 'Le koto'], bonne: 0, explication: 'Un luth indien à long manche, avec des cordes qui résonnent par sympathie.' },
    ],
    sources: [wp('Ravi_Shankar'), wp('Sitar')],
  },
  {
    id: 'john-williams', nom: 'John Williams', dates: 'né en 1932', naissance: 1932, pays: 'États-Unis',
    famille: 'film', epoque: 'contemporain',
    accroche: 'Deux notes pour un requin, une fanfare pour une galaxie : la musique de film la plus célèbre au monde.',
    vie: [
      'Né à New York, fils d’un batteur de jazz, il étudie le piano à la Juilliard School, puis devient pianiste de studio à Hollywood avant de composer pour la télévision et le cinéma.',
      'Sa rencontre avec Steven Spielberg change tout : Les Dents de la mer (1975), Rencontres du troisième type, E.T., Indiana Jones, Jurassic Park, La Liste de Schindler… Pour George Lucas, il écrit Star Wars (1977).',
      'Comme Wagner à l’opéra, il donne à chaque personnage son thème (un leitmotiv). Il a dirigé l’orchestre des Boston Pops de 1980 à 1993 et compose encore pour le concert.',
    ],
    combat: 'Rendre à la musique d’orchestre sa place au cinéma, à une époque où les films lui préféraient les chansons pop. Le succès de Star Wars a relancé la grande musique symphonique de film.',
    anecdotes: [
      { titre: 'Deux notes', statut: 'atteste', texte: 'Quand il fait entendre à Spielberg le thème des Dents de la mer, joué au piano avec seulement deux notes graves répétées, le réalisateur croit d’abord à une plaisanterie. Ce motif est devenu l’un des plus connus du cinéma.' },
      { titre: 'Un record d’Oscars', statut: 'atteste', texte: 'Il a reçu 54 nominations aux Oscars, un record pour une personne vivante, et en a remporté cinq. Seul Walt Disney a été nommé plus souvent.' },
      { titre: 'Un violon pour Schindler', statut: 'atteste', texte: 'Pour La Liste de Schindler, il demande au grand violoniste israélien Itzhak Perlman de jouer le thème principal, d’une tristesse bouleversante.' },
    ],
    ecouter: [
      { titre: 'Star Wars — thème principal', recherche: 'John Williams Star Wars Main Title' },
      { titre: 'La Liste de Schindler — thème', recherche: 'John Williams Schindler\'s List theme Perlman' },
      { titre: 'Harry Potter — Hedwig’s Theme', recherche: 'John Williams Hedwig\'s Theme' },
    ],
    quiz: [
      { question: 'Avec combien de notes commence le thème des Dents de la mer ?', choix: ['Deux', 'Cinq', 'Douze'], bonne: 0, explication: 'Deux notes graves qui se rapprochent… comme le requin.' },
      { question: 'Quel violoniste joue le thème de La Liste de Schindler ?', choix: ['Yehudi Menuhin', 'Itzhak Perlman', 'Niccolò Paganini'], bonne: 1, explication: 'Le grand violoniste israélien, né à Tel-Aviv en 1945.' },
    ],
    sources: [wp('John_Williams_(compositeur)'), { titre: 'Guinness World Records — Most Oscar nominations (living)', url: 'https://www.guinnessworldrecords.com/world-records/most-oscar-nominations-living-person' }],
  },
];
