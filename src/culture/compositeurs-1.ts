import type { Compositeur } from './types';

/** Lien Wikipédia robuste : la recherche ouvre directement l'article quand le titre existe. */
export const wp = (article: string) => {
  const titre = article.replace(/_/g, ' ');
  return { titre: `Wikipédia (fr) — ${titre}`, url: `https://fr.wikipedia.org/w/index.php?search=${encodeURIComponent(titre)}` };
};

/** Du Moyen Âge au romantisme. */
export const COMPOSITEURS_1: Compositeur[] = [
  {
    id: 'hildegarde-de-bingen', nom: 'Hildegarde de Bingen', dates: 'vers 1098 – 1179', naissance: 1098, pays: 'Allemagne (Rhénanie)',
    famille: 'classique', epoque: 'moyen-age',
    accroche: 'Une abbesse du XIIᵉ siècle, compositrice, savante et visionnaire, qui osa tenir tête aux puissants de l’Église.',
    vie: [
      'Dixième enfant d’une famille noble, Hildegarde est confiée tout enfant à une recluse, Jutta, auprès du monastère bénédictin de Disibodenberg. À la mort de Jutta (1136), les religieuses l’élisent à leur tête.',
      'Vers 1150, elle fonde son propre monastère au Rupertsberg, près de Bingen. Elle y écrit des livres de visions (le Scivias), de médecine et de sciences naturelles, une pièce de théâtre musical, l’Ordo Virtutum, et près de 80 chants liturgiques aux lignes mélodiques très amples.',
      'Elle correspond avec des papes et avec l’empereur Frédéric Barberousse. L’Église l’a canonisée et proclamée docteur de l’Église en 2012.',
    ],
    combat: 'Être une femme qui écrit, compose et prêche au XIIᵉ siècle. Hildegarde se bat pour l’indépendance de son monastère et ose critiquer les clercs de son temps, jusqu’à la fin de sa vie.',
    anecdotes: [
      { titre: 'Interdites de chanter', statut: 'atteste', texte: 'En 1178, à 80 ans, elle laisse enterrer dans le cimetière du monastère un noble qui avait été excommunié, puis réconcilié avec l’Église avant sa mort. Les prélats de Mayence exigent qu’on exhume le corps ; elle refuse. Punition : un interdit qui défend aux religieuses de chanter l’office. Elle écrit une lettre célèbre pour défendre le chant comme une prière vivante. L’interdit est levé en mars 1179, quelques mois avant sa mort.' },
      { titre: 'Ses visions, des migraines ?', statut: 'discute', texte: 'Elle décrit des lumières éblouissantes et des figures qui se transforment. Au XXᵉ siècle, des médecins (dont Oliver Sacks) ont proposé d’y voir des migraines avec aura. C’est une hypothèse moderne, impossible à prouver.' },
    ],
    ecouter: [
      { titre: 'O virtus Sapientiae', recherche: 'Hildegard von Bingen O virtus Sapientiae' },
      { titre: 'Ordo Virtutum', recherche: 'Hildegard von Bingen Ordo Virtutum' },
      { titre: 'O viridissima virga', recherche: 'Hildegard von Bingen O viridissima virga' },
    ],
    quiz: [
      { question: 'Pourquoi le monastère d’Hildegarde fut-il interdit de chant en 1178 ?', choix: ['Elle avait composé une musique jugée trop gaie', 'Elle refusait d’exhumer un homme enterré dans son cimetière', 'Elle avait chanté devant l’empereur'], bonne: 1, explication: 'Elle avait fait enterrer un noble excommunié, réconcilié avant sa mort, et refusa de le faire déterrer.' },
      { question: 'Quelle œuvre d’Hildegarde est un drame musical ?', choix: ['L’Ordo Virtutum', 'Le Scivias', 'La Symphonia'], bonne: 0, explication: 'L’Ordo Virtutum (« le jeu des Vertus ») est l’un des plus anciens drames musicaux connus.' },
    ],
    sources: [wp('Hildegarde_de_Bingen'), { titre: 'Lettre d’Hildegarde aux prélats de Mayence (1178/1179), trad. J. L. Baird, Oxford University Press, 2006' }],
  },
  {
    id: 'monteverdi', nom: 'Claudio Monteverdi', dates: '1567 – 1643', naissance: 1567, pays: 'Italie',
    famille: 'classique', epoque: 'baroque',
    accroche: 'L’homme qui a fait de l’opéra un art capable de bouleverser.',
    vie: [
      'Né à Crémone, il entre au service des Gonzague à Mantoue. En 1607, il y fait jouer L’Orfeo, l’un des tout premiers opéras, et le plus ancien encore régulièrement joué aujourd’hui.',
      'En 1613, il devient maître de chapelle de la basilique Saint-Marc de Venise, l’un des postes les plus prestigieux d’Europe, qu’il garde trente ans. Il écrit des madrigaux, des Vêpres (1610) et, à plus de 70 ans, des opéras pour les premiers théâtres publics de Venise.',
    ],
    combat: 'Défendre une musique nouvelle, où les dissonances servent à exprimer les passions du texte (sa « seconda pratica »), contre les critiques des théoriciens. Sur le plan personnel, il perd sa femme Claudia en 1607, l’année même de L’Orfeo.',
    anecdotes: [
      { titre: 'La querelle Artusi', statut: 'atteste', texte: 'En 1600, le théoricien Giovanni Maria Artusi publie un livre qui attaque les dissonances « incorrectes » de madrigaux de Monteverdi, sans le nommer. Monteverdi répond dans la préface de son 5ᵉ livre de madrigaux (1605) : c’est le texte, dit-il, qui commande l’harmonie.' },
      { titre: 'Un opéra perdu, une plainte sauvée', statut: 'atteste', texte: 'De son opéra Arianna (1608), qui fit pleurer le public de Mantoue, il ne reste presque rien… sauf le « Lamento d’Arianna », si célèbre qu’il a été copié et republié à part.' },
    ],
    ecouter: [
      { titre: 'L’Orfeo — Toccata d’ouverture', recherche: 'Monteverdi Orfeo toccata' },
      { titre: 'Lamento d’Arianna', recherche: 'Monteverdi Lamento d\'Arianna' },
      { titre: 'Vêpres de la Vierge (1610)', recherche: 'Monteverdi Vespro della Beata Vergine' },
    ],
    quiz: [
      { question: 'Quel opéra de Monteverdi, créé en 1607, est le plus ancien encore régulièrement joué ?', choix: ['Aida', 'L’Orfeo', 'Didon et Énée'], bonne: 1, explication: 'L’Orfeo, créé à Mantoue en 1607.' },
      { question: 'Dans quelle ville Monteverdi passe-t-il les trente dernières années de sa vie ?', choix: ['Venise', 'Rome', 'Vienne'], bonne: 0, explication: 'Il est maître de chapelle de Saint-Marc de Venise à partir de 1613.' },
    ],
    sources: [wp('Claudio_Monteverdi')],
  },
  {
    id: 'vivaldi', nom: 'Antonio Vivaldi', dates: '1678 – 1741', naissance: 1678, pays: 'Italie (Venise)',
    famille: 'classique', epoque: 'baroque',
    accroche: 'Le « prêtre roux » de Venise, maître du concerto, mort pauvre et oublié pendant deux siècles.',
    vie: [
      'Fils d’un violoniste de Saint-Marc, il est ordonné prêtre en 1703 ; ses cheveux roux lui valent le surnom de « prete rosso ». Il cesse vite de dire la messe, à cause d’une « étroitesse de poitrine » (probablement de l’asthme), dont il parle lui-même dans une lettre.',
      'Il enseigne pendant des décennies à l’Ospedale della Pietà, une institution pour jeunes filles abandonnées dont l’orchestre féminin était réputé dans toute l’Europe. Il écrit plus de 500 concertos, des opéras et de la musique sacrée.',
      'Les Quatre Saisons paraissent en 1725, chaque concerto accompagné d’un sonnet qui décrit la scène.',
    ],
    combat: 'La fortune puis l’oubli : après des années de succès, il part pour Vienne, où il meurt pauvre en 1741 et reçoit un enterrement modeste. Sa musique dort ensuite jusqu’au XXᵉ siècle.',
    anecdotes: [
      { titre: 'Des manuscrits retrouvés', statut: 'atteste', texte: 'Dans les années 1920, des volumes entiers de manuscrits de Vivaldi sont découverts dans un collège du Piémont, puis rachetés pour la Bibliothèque nationale de Turin. Ce trésor relance la redécouverte du compositeur.' },
      { titre: 'La fugue au milieu de la messe', statut: 'legende', texte: 'On raconte qu’il quitta un jour l’autel en pleine messe pour aller noter une idée de fugue. L’histoire circule depuis le XVIIIᵉ siècle mais n’est attestée par aucun document fiable.' },
    ],
    ecouter: [
      { titre: 'Les Quatre Saisons — Le Printemps', recherche: 'Vivaldi Quatre Saisons Printemps' },
      { titre: 'Les Quatre Saisons — L’Hiver', recherche: 'Vivaldi Four Seasons Winter' },
      { titre: 'Gloria RV 589', recherche: 'Vivaldi Gloria RV 589' },
    ],
    quiz: [
      { question: 'Pour qui Vivaldi écrivait-il à l’Ospedale della Pietà ?', choix: ['Des chanteurs d’opéra', 'Des jeunes filles orphelines musiciennes', 'Le Doge de Venise'], bonne: 1, explication: 'L’orchestre de la Pietà était formé de jeunes filles recueillies par l’institution.' },
      { question: 'Que trouve-t-on en tête de chaque concerto des Quatre Saisons publiés en 1725 ?', choix: ['Un sonnet', 'Une dédicace au pape', 'Une gravure'], bonne: 0, explication: 'Chaque saison est accompagnée d’un sonnet qui décrit la scène musicale.' },
    ],
    sources: [wp('Antonio_Vivaldi')],
  },
  {
    id: 'bach', nom: 'Jean-Sébastien Bach', dates: '1685 – 1750', naissance: 1685, pays: 'Allemagne',
    famille: 'classique', epoque: 'baroque',
    accroche: 'Orphelin à dix ans, musicien de cour et d’église, il a écrit une musique que tous les compositeurs après lui ont étudiée.',
    vie: [
      'Né à Eisenach dans une famille de musiciens, il perd sa mère puis son père avant ses dix ans. Son frère aîné, organiste à Ohrdruf, le recueille et lui enseigne le clavier.',
      'Organiste, puis musicien de cour à Weimar et à Köthen, il devient en 1723 cantor de Saint-Thomas à Leipzig, où il reste jusqu’à sa mort. Il écrit chaque semaine des cantates pour l’office, les Passions, la Messe en si, le Clavier bien tempéré, les Concertos brandebourgeois…',
      'Il a eu vingt enfants de deux mariages ; une dizaine seulement ont atteint l’âge adulte, dont plusieurs compositeurs célèbres (Carl Philipp Emanuel, Johann Christian).',
    ],
    combat: 'Les deuils, nombreux, et des employeurs souvent difficiles. À la fin de sa vie, sa vue baisse ; deux opérations des yeux par un chirurgien itinérant, en 1750, l’affaiblissent et il meurt peu après.',
    anecdotes: [
      { titre: '400 km à pied pour écouter Buxtehude', statut: 'atteste', texte: 'En 1705, jeune organiste à Arnstadt, il obtient un congé de quatre semaines pour aller entendre le grand organiste Buxtehude à Lübeck, à environ 400 km… qu’il fait à pied. Il reste près de quatre mois, et ses employeurs le lui reprochent officiellement.' },
      { titre: 'Un mois en prison', statut: 'atteste', texte: 'En 1717, le duc de Weimar, furieux qu’il veuille partir pour Köthen, le fait enfermer près d’un mois avant de le congédier « en disgrâce ».' },
      { titre: 'Le Menuet en sol n’est pas de lui', statut: 'atteste', texte: 'Le célèbre « Menuet en sol » du Petit livre d’Anna Magdalena Bach a longtemps été attribué à Bach. Les musicologues ont établi au XXᵉ siècle qu’il est de Christian Petzold, un organiste de Dresde.' },
      { titre: 'Copier au clair de lune', statut: 'discute', texte: 'Selon la nécrologie écrite par son fils, l’enfant aurait recopié en cachette, la nuit, un cahier de musique que son frère lui refusait, et se le serait vu confisquer. Un souvenir de famille, sans autre témoin.' },
    ],
    ecouter: [
      { titre: 'Prélude en do majeur (Clavier bien tempéré, livre I)', recherche: 'Bach Prélude do majeur BWV 846' },
      { titre: 'Suite pour violoncelle n° 1 — Prélude', recherche: 'Bach Cello Suite 1 Prelude' },
      { titre: 'Concerto brandebourgeois n° 3', recherche: 'Bach Brandenburg Concerto 3' },
    ],
    morceaux: [
      { id: 'menuet-en-sol', note: 'Le Menuet en sol (de Petzold, longtemps attribué à Bach)' },
      { id: 'menuet-en-sol-mineur', note: 'Le Menuet en sol mineur, son compagnon (lui aussi de Petzold)' },
      { id: 'prelude-en-do-bach', note: 'Le Prélude en do du Clavier bien tempéré' },
    ],
    quiz: [
      { question: 'Pourquoi Bach fit-il environ 400 km à pied en 1705 ?', choix: ['Pour fuir la guerre', 'Pour écouter l’organiste Buxtehude à Lübeck', 'Pour rencontrer Haendel'], bonne: 1, explication: 'Il voulait entendre Buxtehude ; il resta près de quatre mois au lieu de quatre semaines.' },
      { question: 'Qui a vraiment écrit le célèbre « Menuet en sol » ?', choix: ['Jean-Sébastien Bach', 'Anna Magdalena Bach', 'Christian Petzold'], bonne: 2, explication: 'Il figure dans le Petit livre d’Anna Magdalena, mais il est de Christian Petzold.' },
    ],
    sources: [wp('Jean-Sébastien_Bach'), { titre: 'Wikipedia (en) — Minuet in G major and G minor', url: 'https://en.wikipedia.org/wiki/Minuet_in_G_major_and_G_minor' }],
  },
  {
    id: 'haendel', nom: 'Georg Friedrich Haendel', dates: '1685 – 1759', naissance: 1685, pays: 'Allemagne, puis Angleterre',
    famille: 'classique', epoque: 'baroque',
    accroche: 'Né la même année que Bach, il devient le compositeur le plus célèbre de Londres.',
    vie: [
      'Né à Halle, il étudie le droit pour obéir à son père, qui ne voulait pas d’un fils musicien. Il part pourtant jouer à l’opéra de Hambourg, puis se forme en Italie.',
      'Installé à Londres, naturalisé anglais en 1727, il y écrit des dizaines d’opéras italiens, puis des oratorios en anglais, dont le Messie (1742), composé en environ trois semaines et créé à Dublin.',
      'Il est enterré à l’abbaye de Westminster.',
    ],
    combat: 'Les faillites : l’opéra italien passe de mode et ses compagnies font faillite. En 1737, épuisé, il est frappé d’une paralysie passagère. À la fin de sa vie, il devient aveugle ; il continue pourtant de diriger ses oratorios.',
    anecdotes: [
      { titre: 'Le duel de Hambourg', statut: 'atteste', texte: 'En 1704, une dispute éclate pendant une représentation entre Haendel et son ami Johann Mattheson : ils sortent se battre à l’épée. Les deux se réconcilient quelques semaines plus tard.' },
      { titre: 'Ce qui l’a sauvé', statut: 'discute', texte: 'Pour Mattheson, sa lame s’est brisée sur un gros bouton de métal du manteau de Haendel ; pour le premier biographe de Haendel, c’est une partition glissée sous la veste qui arrêta le coup. Les deux versions circulent.' },
      { titre: 'Le roi debout pour l’Alléluia', statut: 'legende', texte: 'On dit que le roi George II se leva pendant l’« Alléluia » du Messie, et que tout le public l’imita — d’où l’habitude de se lever. Aucun document de l’époque ne le confirme ; le récit apparaît des décennies plus tard.' },
    ],
    ecouter: [
      { titre: 'Le Messie — Alléluia', recherche: 'Handel Messiah Hallelujah' },
      { titre: 'Water Music — Hornpipe', recherche: 'Handel Water Music Hornpipe' },
      { titre: 'Sarabande (Suite en ré mineur HWV 437)', recherche: 'Handel Sarabande HWV 437' },
    ],
    quiz: [
      { question: 'Où le Messie fut-il créé en 1742 ?', choix: ['Londres', 'Dublin', 'Hambourg'], bonne: 1, explication: 'À Dublin, au profit d’œuvres de charité.' },
      { question: 'Le roi George II s’est-il vraiment levé pendant l’Alléluia ?', choix: ['Oui, c’est bien documenté', 'C’est une légende sans preuve d’époque', 'Non, c’était la reine'], bonne: 1, explication: 'Le récit apparaît bien plus tard, sans témoignage de l’époque.' },
    ],
    sources: [wp('Georg_Friedrich_Haendel'), wp('Johann_Mattheson')],
  },
  {
    id: 'mozart', nom: 'Wolfgang Amadeus Mozart', dates: '1756 – 1791', naissance: 1756, pays: 'Autriche (Salzbourg)',
    famille: 'classique', epoque: 'classique',
    accroche: 'L’enfant prodige devenu un homme libre, qui a tout écrit — et tout réussi — en 35 ans de vie.',
    vie: [
      'Son père Leopold, violoniste, fait voyager dans toute l’Europe ses deux enfants prodiges, Wolfgang et sa sœur Nannerl. À six ans, Wolfgang joue devant l’impératrice Marie-Thérèse ; à huit, il écrit sa première symphonie.',
      'En 1781, il rompt avec l’archevêque de Salzbourg, son employeur, et s’installe à Vienne comme musicien indépendant — une audace à l’époque. Il y écrit Les Noces de Figaro, Don Giovanni, La Flûte enchantée, des concertos pour piano, des symphonies.',
      'Il meurt à 35 ans en laissant inachevé son Requiem, que son élève Süssmayr termine.',
    ],
    combat: 'La liberté a un prix : sans poste fixe, Mozart connaît des années de dettes à la fin des années 1780, quand la guerre vide les salons de Vienne.',
    anecdotes: [
      { titre: 'Le Miserere d’Allegri retenu par cœur', statut: 'atteste', texte: 'En 1770, à 14 ans, il entend à la chapelle Sixtine le Miserere d’Allegri, dont la partition était gardée par le Vatican. Rentré chez lui, il l’écrit de mémoire. Son père le raconte dans une lettre.' },
      { titre: 'Un coup de pied pour adieu', statut: 'atteste', texte: 'En 1781, lors de sa rupture avec l’archevêque Colloredo, le comte Arco le met à la porte d’un coup de pied. C’est Mozart lui-même qui le raconte, furieux, dans une lettre à son père.' },
      { titre: 'Empoisonné par Salieri ?', statut: 'legende', texte: 'Aucune preuve. Salieri était un collègue respecté, qui a même enseigné à l’un des fils de Mozart. La rumeur a été popularisée par une pièce de Pouchkine (1830) puis par le film Amadeus.' },
      { titre: 'Enterré seul, comme un pauvre', statut: 'legende', texte: 'Il a été enterré dans une tombe commune, mais c’était la règle à Vienne pour les gens de condition ordinaire, selon les lois de l’empereur Joseph II — pas le signe d’un abandon.' },
    ],
    ecouter: [
      { titre: 'Une petite musique de nuit', recherche: 'Mozart Eine kleine Nachtmusik' },
      { titre: 'La Flûte enchantée — air de la Reine de la nuit', recherche: 'Mozart Reine de la nuit air' },
      { titre: 'Sonate pour piano n° 16 en do (K. 545)', recherche: 'Mozart Sonata K 545' },
    ],
    morceaux: [
      { id: 'ah-vous-dirai-je-maman', note: 'Ah ! vous dirai-je, maman — Mozart en a écrit 12 variations (K. 265)' },
      { id: 'sonate-facile-mozart', note: 'Le début de la Sonate « facile » K. 545' },
    ],
    quiz: [
      { question: 'Quelle œuvre Mozart a-t-il écrite de mémoire à 14 ans après l’avoir entendue ?', choix: ['Le Messie de Haendel', 'Le Miserere d’Allegri', 'Les Quatre Saisons'], bonne: 1, explication: 'Le Miserere d’Allegri, entendu à la chapelle Sixtine en 1770.' },
      { question: 'Salieri a-t-il empoisonné Mozart ?', choix: ['Oui, il l’a avoué', 'Non, c’est une légende sans preuve', 'On ne sait pas qui est Salieri'], bonne: 1, explication: 'La rumeur a été rendue célèbre par Pouchkine puis par le film Amadeus.' },
    ],
    sources: [wp('Wolfgang_Amadeus_Mozart'), wp('Antonio_Salieri')],
  },
  {
    id: 'beethoven', nom: 'Ludwig van Beethoven', dates: '1770 – 1827', naissance: 1770, pays: 'Allemagne (Bonn), puis Autriche',
    famille: 'classique', epoque: 'classique',
    accroche: 'Le compositeur devenu sourd, qui a continué d’écrire certaines des plus grandes œuvres de la musique.',
    vie: [
      'Son père, chanteur à la cour de Bonn et alcoolique, le pousse très tôt comme enfant prodige. À 22 ans, Beethoven part pour Vienne étudier avec Haydn ; il s’y impose comme pianiste puis comme compositeur.',
      'Il transforme la symphonie, la sonate et le quatuor : la 5ᵉ symphonie, la « Pathétique », la « Clair de lune », la 9ᵉ symphonie et son Ode à la joie, aujourd’hui hymne de l’Europe.',
    ],
    combat: 'La surdité. Vers 28 ans, il commence à perdre l’ouïe. En 1802, désespéré, il écrit le « Testament de Heiligenstadt », une lettre à ses frères où il confie que seule la musique l’a retenu de mettre fin à ses jours. Les dernières années, il communique avec des « cahiers de conversation » où ses visiteurs écrivent leurs questions.',
    anecdotes: [
      { titre: 'La dédicace à Napoléon déchirée', statut: 'atteste', texte: 'Sa 3ᵉ symphonie devait porter le nom de Bonaparte. Quand celui-ci se proclame empereur en 1804, Beethoven, déçu, rature si fort le nom sur la page de titre que le papier est troué. La symphonie devient l’« Héroïque ».' },
      { titre: 'Il n’entendait pas les applaudissements', statut: 'atteste', texte: 'À la création de la 9ᵉ symphonie, en 1824, il est sur scène mais n’entend pas la salle acclamer l’œuvre. Selon plusieurs témoins, une chanteuse (la contralto Caroline Unger) le fait se retourner pour qu’il voie le public.' },
      { titre: 'Qui est Élise ?', statut: 'discute', texte: 'Personne ne le sait avec certitude. Le manuscrit, aujourd’hui perdu, a été recopié par un musicologue au XIXᵉ siècle. Une hypothèse : il aurait mal lu « Thérèse » (Therese Malfatti, une élève de Beethoven). D’autres candidates ont été proposées.' },
    ],
    ecouter: [
      { titre: 'Symphonie n° 5 — 1ᵉʳ mouvement', recherche: 'Beethoven Symphony 5 first movement' },
      { titre: 'Sonate « Clair de lune » — 1ᵉʳ mouvement', recherche: 'Beethoven Moonlight Sonata 1st movement' },
      { titre: 'Symphonie n° 9 — final (Ode à la joie)', recherche: 'Beethoven Symphony 9 Ode to Joy finale' },
    ],
    morceaux: [
      { id: 'ode-a-la-joie', note: 'Ode à la joie' },
      { id: 'lettre-a-elise', note: 'Lettre à Élise' },
    ],
    quiz: [
      { question: 'Qu’est-ce que le « Testament de Heiligenstadt » ?', choix: ['Le testament de ses biens', 'Une lettre où il confie son désespoir face à la surdité', 'Une symphonie'], bonne: 1, explication: 'Une lettre de 1802 à ses frères, jamais envoyée, sur sa surdité.' },
      { question: 'Pourquoi Beethoven a-t-il rayé le nom de Bonaparte de sa 3ᵉ symphonie ?', choix: ['Bonaparte s’est proclamé empereur', 'Bonaparte n’aimait pas la musique', 'Son éditeur l’a exigé'], bonne: 0, explication: 'Déçu par le sacre de 1804, il rebaptise l’œuvre « Héroïque ».' },
    ],
    sources: [wp('Ludwig_van_Beethoven'), wp('Testament_de_Heiligenstadt'), wp('Lettre_à_Élise')],
  },
  {
    id: 'schubert', nom: 'Franz Schubert', dates: '1797 – 1828', naissance: 1797, pays: 'Autriche (Vienne)',
    famille: 'classique', epoque: 'romantique',
    accroche: 'Plus de 600 chansons en 31 ans de vie : le poète du lied.',
    vie: [
      'Fils d’un instituteur viennois, il chante enfant dans le chœur de la cour. À 17 et 18 ans, il écrit déjà des chefs-d’œuvre : Marguerite au rouet, puis Le Roi des aulnes.',
      'Il vit modestement, souvent hébergé par des amis. Ces amis organisent des soirées, les « schubertiades », où l’on joue et chante sa musique.',
      'Il a écrit plus de 600 lieder, des symphonies (dont l’« Inachevée »), de la musique de chambre et des pièces pour piano.',
    ],
    combat: 'La pauvreté, le manque de reconnaissance et la maladie. Il ne donne qu’un seul grand concert public de ses œuvres, en mars 1828, quelques mois avant sa mort.',
    anecdotes: [
      { titre: 'Porteur de torche', statut: 'atteste', texte: 'En 1827, il fait partie des porteurs de torche aux funérailles de Beethoven, qu’il admirait. À sa demande, il est enterré l’année suivante tout près de lui.' },
      { titre: 'La « Grande » symphonie retrouvée', statut: 'atteste', texte: 'Il n’a jamais entendu jouer en public sa grande symphonie en do majeur. Robert Schumann en découvre le manuscrit chez le frère de Schubert, et Mendelssohn la crée à Leipzig en 1839, onze ans après la mort du compositeur.' },
    ],
    ecouter: [
      { titre: 'Le Roi des aulnes (Erlkönig)', recherche: 'Schubert Erlkönig' },
      { titre: 'Sérénade (Ständchen)', recherche: 'Schubert Ständchen Serenade' },
      { titre: 'Symphonie « Inachevée »', recherche: 'Schubert Unfinished Symphony' },
    ],
    quiz: [
      { question: 'Comment appelait-on les soirées entre amis consacrées à la musique de Schubert ?', choix: ['Les schubertiades', 'Les viennoiseries', 'Les lieder-parties'], bonne: 0, explication: 'Les schubertiades réunissaient ses amis autour de sa musique.' },
      { question: 'Qui a créé la « Grande » symphonie de Schubert, après sa mort ?', choix: ['Beethoven', 'Mendelssohn', 'Mozart'], bonne: 1, explication: 'Mendelssohn la dirige à Leipzig en 1839, après sa découverte par Schumann.' },
    ],
    sources: [wp('Franz_Schubert')],
  },
  {
    id: 'mendelssohn', nom: 'Felix Mendelssohn', dates: '1809 – 1847', naissance: 1809, pays: 'Allemagne',
    famille: 'classique', epoque: 'romantique',
    accroche: 'Le petit-fils d’un grand philosophe juif, génie précoce, qui a ressuscité la musique de Bach.',
    vie: [
      'Il est le petit-fils du philosophe Moses Mendelssohn, figure des Lumières juives. Ses parents le font baptiser protestant et ajoutent le nom de « Bartholdy ».',
      'Prodige, il écrit à 16 ans son Octuor et à 17 l’ouverture du Songe d’une nuit d’été. Chef d’orchestre du Gewandhaus de Leipzig, il fonde en 1843 le premier conservatoire d’Allemagne.',
      'Il est très proche de sa sœur Fanny, compositrice de grand talent. Fanny meurt en mai 1847 ; Felix, effondré, meurt six mois plus tard, à 38 ans.',
    ],
    combat: 'Malgré la conversion de sa famille, l’antisémitisme le poursuit : trois ans après sa mort, Wagner l’attaque dans un pamphlet (1850). Un siècle plus tard, les nazis interdisent sa musique et font retirer sa statue devant le Gewandhaus de Leipzig (1936).',
    anecdotes: [
      { titre: 'Il ressuscite Bach', statut: 'atteste', texte: 'En 1829, à 20 ans, il dirige à Berlin la Passion selon saint Matthieu, presque oubliée depuis la mort de Bach. Le succès déclenche le grand retour de Bach au XIXᵉ siècle.' },
      { titre: 'La chanson préférée de la reine… était de Fanny', statut: 'atteste', texte: 'Quelques lieder de Fanny ont été publiés sous le nom de Felix. Reçu par la reine Victoria, Felix l’entend chanter sa mélodie préférée, « Italien »… et doit avouer qu’elle est de sa sœur. Il le raconte dans une lettre.' },
    ],
    ecouter: [
      { titre: 'Le Songe d’une nuit d’été — Marche nuptiale', recherche: 'Mendelssohn Wedding March' },
      { titre: 'Concerto pour violon en mi mineur', recherche: 'Mendelssohn Violin Concerto E minor' },
      { titre: 'Fanny Hensel — Italien', recherche: 'Fanny Hensel Italien lied' },
    ],
    quiz: [
      { question: 'Quelle œuvre oubliée Mendelssohn fait-il revivre en 1829 ?', choix: ['La Passion selon saint Matthieu de Bach', 'L’Orfeo de Monteverdi', 'Le Messie de Haendel'], bonne: 0, explication: 'Ce concert lance la redécouverte de Bach.' },
      { question: 'Qui avait réellement composé « Italien », la mélodie préférée de la reine Victoria ?', choix: ['Felix', 'Fanny, sa sœur', 'Robert Schumann'], bonne: 1, explication: 'Le lied avait été publié sous le nom de Felix.' },
    ],
    sources: [wp('Felix_Mendelssohn'), wp('Fanny_Mendelssohn')],
  },
  {
    id: 'clara-schumann', nom: 'Clara Schumann', dates: '1819 – 1896', naissance: 1819, pays: 'Allemagne',
    famille: 'classique', epoque: 'romantique',
    accroche: 'L’une des plus grandes pianistes du XIXᵉ siècle, compositrice, mère de huit enfants et soutien de toute une famille.',
    vie: [
      'Son père, Friedrich Wieck, professeur de piano très exigeant, en fait une enfant prodige qui donne des concerts dès 9 ans. À 13 ans, elle commence l’écriture d’un concerto pour piano.',
      'Elle tombe amoureuse d’un élève de son père, Robert Schumann. Le père s’oppose au mariage ; le couple va jusqu’au tribunal et se marie en 1840, la veille des 21 ans de Clara.',
      'Pendant plus de soixante ans de carrière, elle fait connaître dans toute l’Europe la musique de Robert, de Chopin, puis de son ami Johannes Brahms. Son portrait figurait sur le billet de 100 marks allemands.',
    ],
    combat: 'Robert souffre de graves troubles psychiques ; en 1854, il est interné et meurt deux ans plus tard. Clara, seule avec sept enfants vivants, fait vivre toute la famille par ses concerts. Elle doute aussi d’elle-même comme compositrice, à une époque qui n’imaginait pas de femme compositeur.',
    anecdotes: [
      { titre: 'Mariée grâce au tribunal', statut: 'atteste', texte: 'Faute du consentement de son père, Clara et Robert saisissent la justice. Le tribunal leur donne raison ; ils se marient le 12 septembre 1840, la veille de ses 21 ans.' },
      { titre: 'Clara et Brahms', statut: 'discute', texte: 'Brahms, de 14 ans son cadet, lui voue une amitié passionnée pendant plus de 40 ans. Leur relation exacte reste discutée ; ils ont détruit une grande partie de leurs lettres.' },
    ],
    ecouter: [
      { titre: 'Concerto pour piano en la mineur, op. 7', recherche: 'Clara Schumann Piano Concerto op 7' },
      { titre: 'Trio avec piano en sol mineur, op. 17', recherche: 'Clara Schumann Piano Trio op 17' },
      { titre: 'Romances pour violon et piano, op. 22', recherche: 'Clara Schumann Three Romances op 22' },
    ],
    quiz: [
      { question: 'Pourquoi Clara et Robert Schumann ont-ils dû aller au tribunal ?', choix: ['Pour un héritage', 'Parce que le père de Clara refusait leur mariage', 'Pour un plagiat'], bonne: 1, explication: 'Le tribunal autorisa le mariage, célébré en 1840.' },
      { question: 'Sur quel billet de banque figurait Clara Schumann ?', choix: ['100 marks allemands', '10 francs suisses', '50 euros'], bonne: 0, explication: 'Le billet de 100 Deutsche Mark, avant l’euro.' },
    ],
    sources: [wp('Clara_Schumann')],
  },
  {
    id: 'chopin', nom: 'Frédéric Chopin', dates: '1810 – 1849', naissance: 1810, pays: 'Pologne, puis France',
    famille: 'classique', epoque: 'romantique',
    accroche: 'Le poète du piano, exilé à vingt ans, qui n’a jamais revu sa Pologne.',
    vie: [
      'Né près de Varsovie d’un père français et d’une mère polonaise, il est un prodige du piano. En 1830, il quitte la Pologne ; quelques semaines plus tard éclate une insurrection contre la Russie, écrasée en 1831. Il ne reviendra jamais.',
      'Installé à Paris, il préfère les salons aux grandes salles de concert. Presque toute son œuvre est pour le piano : nocturnes, préludes, ballades, polonaises, mazurkas inspirées des danses de son pays.',
      'Il vit près de dix ans une relation avec la romancière George Sand.',
    ],
    combat: 'L’exil et la maladie : malade des poumons pendant des années (probablement la tuberculose), il meurt à Paris à 39 ans.',
    anecdotes: [
      { titre: 'Son cœur à Varsovie', statut: 'atteste', texte: 'À sa demande, sa sœur Ludwika rapporte son cœur en Pologne, conservé dans un bocal. Il repose dans un pilier de l’église Sainte-Croix de Varsovie ; son corps est au cimetière du Père-Lachaise à Paris.' },
      { titre: 'La valse du petit chien', statut: 'discute', texte: 'La Valse op. 64 n° 1, surnommée « valse minute » (elle dure plutôt deux minutes !), aurait été inspirée par le petit chien de George Sand qui tournait après sa queue. Le surnom « valse du petit chien » est ancien, mais l’histoire n’est pas prouvée.' },
    ],
    ecouter: [
      { titre: 'Nocturne op. 9 n° 2', recherche: 'Chopin Nocturne op 9 no 2' },
      { titre: 'Polonaise « Héroïque » op. 53', recherche: 'Chopin Polonaise op 53' },
      { titre: 'Prélude op. 28 n° 4', recherche: 'Chopin Prelude op 28 no 4' },
    ],
    morceaux: [{ id: 'prelude-7-chopin', note: 'Le Prélude en la majeur, op. 28 n° 7, en entier' }],
    quiz: [
      { question: 'Où repose le cœur de Chopin ?', choix: ['À Paris, au Père-Lachaise', 'À Varsovie, dans l’église Sainte-Croix', 'À Majorque'], bonne: 1, explication: 'Sa sœur l’a rapporté en Pologne selon son souhait.' },
      { question: 'Pour quel instrument Chopin a-t-il écrit presque toute son œuvre ?', choix: ['Le violon', 'Le piano', 'L’orgue'], bonne: 1, explication: 'Toutes ses œuvres, ou presque, font une place au piano.' },
    ],
    sources: [wp('Frédéric_Chopin')],
  },
  {
    id: 'liszt', nom: 'Franz Liszt', dates: '1811 – 1886', naissance: 1811, pays: 'Hongrie',
    famille: 'classique', epoque: 'romantique',
    accroche: 'La première « star » de l’histoire de la musique, qui a inventé le récital de piano… puis tout quitté.',
    vie: [
      'Prodige hongrois, il fait sensation à Paris adolescent. Pianiste à la virtuosité stupéfiante, il parcourt l’Europe dans les années 1840 et invente le « récital » : un concert donné par un seul pianiste, de mémoire.',
      'À 35 ans, au sommet de la gloire, il arrête les concerts payants pour se consacrer à la composition et à la direction à Weimar. Il soutient les jeunes compositeurs (Wagner, Grieg…) et enseigne gratuitement.',
      'À la fin de sa vie, il reçoit les ordres mineurs de l’Église : on l’appelle « l’abbé Liszt ».',
    ],
    combat: 'La générosité plutôt que la fortune : il donne une grande partie de ses gains à des œuvres. Il finance largement le monument à Beethoven de Bonn.',
    anecdotes: [
      { titre: 'La « Lisztomanie »', statut: 'atteste', texte: 'Le poète Heinrich Heine invente le mot en 1844 pour décrire l’hystérie du public : des admiratrices se disputaient ses gants, ses mouchoirs, ses cordes de piano cassées.' },
      { titre: 'Une famille de musiciens', statut: 'atteste', texte: 'Sa fille Cosima épouse en secondes noces Richard Wagner : Liszt devient ainsi le beau-père de l’un des compositeurs qu’il avait le plus soutenus.' },
    ],
    ecouter: [
      { titre: 'Rêve d’amour n° 3 (Liebestraum)', recherche: 'Liszt Liebestraum 3' },
      { titre: 'Rhapsodie hongroise n° 2', recherche: 'Liszt Hungarian Rhapsody 2' },
      { titre: 'La Campanella', recherche: 'Liszt La Campanella' },
    ],
    quiz: [
      { question: 'Quel type de concert Liszt a-t-il inventé ?', choix: ['Le récital de piano seul', 'Le concert en plein air', 'L’opéra-comique'], bonne: 0, explication: 'Il fut le premier à donner seul un concert entier, de mémoire.' },
      { question: 'Qui a inventé le mot « Lisztomanie » ?', choix: ['Chopin', 'Le poète Heinrich Heine', 'Liszt lui-même'], bonne: 1, explication: 'Heine en 1844.' },
    ],
    sources: [wp('Franz_Liszt')],
  },
  {
    id: 'verdi', nom: 'Giuseppe Verdi', dates: '1813 – 1901', naissance: 1813, pays: 'Italie',
    famille: 'classique', epoque: 'romantique',
    accroche: 'Refusé au conservatoire, il devient la voix de l’Italie — grâce, notamment, à un chœur d’esclaves hébreux.',
    vie: [
      'Fils d’aubergiste de village, il est refusé en 1832 au conservatoire de Milan (trop âgé, venu d’ailleurs, technique jugée insuffisante). Il étudie en privé.',
      'Entre 1838 et 1840, il perd ses deux jeunes enfants puis sa femme, et veut abandonner la musique. On lui confie pourtant le livret de Nabucco : le succès de 1842 lance sa carrière.',
      'Suivent Rigoletto, La Traviata, Le Trouvère, Aida, Otello, puis Falstaff, une comédie écrite à près de 80 ans.',
    ],
    combat: 'Le deuil, puis l’indépendance de l’Italie : ses opéras accompagnent le Risorgimento, le mouvement d’unification du pays, et il siège comme député dans le premier Parlement italien.',
    anecdotes: [
      { titre: 'Va, pensiero', statut: 'atteste', texte: 'Dans Nabucco, le chœur des Hébreux exilés à Babylone, « Va, pensiero », chante la patrie perdue. Les Italiens, sous domination autrichienne, s’y reconnaissent. En 1901, lors du transfert du corps de Verdi, un chœur de plus de 800 voix dirigé par Toscanini le chante devant une foule immense.' },
      { titre: 'Une maison pour les vieux musiciens', statut: 'atteste', texte: 'Il fait construire à Milan la Casa di Riposo, une maison de retraite pour musiciens pauvres, financée par ses droits d’auteur. Il y est enterré avec sa femme Giuseppina ; elle accueille encore des musiciens aujourd’hui.' },
      { titre: '« Viva VERDI »', statut: 'discute', texte: 'On lisait sur les murs « Viva VERDI », acrostiche de « Vittorio Emanuele Re D’Italia » (Victor-Emmanuel, roi d’Italie). Le slogan a bien existé, mais les historiens discutent de son ampleur et de son ancienneté.' },
    ],
    ecouter: [
      { titre: 'Nabucco — Va, pensiero', recherche: 'Verdi Va pensiero Nabucco' },
      { titre: 'La Traviata — Libiamo', recherche: 'Verdi La Traviata Libiamo' },
      { titre: 'Rigoletto — La donna è mobile', recherche: 'Verdi La donna è mobile' },
    ],
    quiz: [
      { question: 'Qui chante « Va, pensiero » dans Nabucco ?', choix: ['Les Hébreux exilés à Babylone', 'Les soldats égyptiens', 'Les moines d’un couvent'], bonne: 0, explication: 'C’est le chœur des esclaves hébreux.' },
      { question: 'Que fit construire Verdi à Milan avec ses droits d’auteur ?', choix: ['Un opéra', 'Une maison de retraite pour musiciens', 'Une école de chant'], bonne: 1, explication: 'La Casa di Riposo per Musicisti.' },
    ],
    sources: [wp('Giuseppe_Verdi'), { titre: 'History Today — « Death of Giuseppe Verdi »', url: 'https://www.historytoday.com/node/48521' }],
  },
  {
    id: 'tchaikovski', nom: 'Piotr Ilitch Tchaïkovski', dates: '1840 – 1893', naissance: 1840, pays: 'Russie',
    famille: 'classique', epoque: 'romantique',
    accroche: 'Le fonctionnaire devenu compositeur, auteur des ballets les plus aimés du monde.',
    vie: [
      'Il étudie le droit et travaille au ministère de la Justice avant d’entrer, à 22 ans, au tout nouveau conservatoire de Saint-Pétersbourg. Il enseigne ensuite à celui de Moscou.',
      'Il écrit des symphonies, des concertos, des opéras (Eugène Onéguine) et trois ballets devenus universels : Le Lac des cygnes, La Belle au bois dormant, Casse-Noisette.',
    ],
    combat: 'Une vie intérieure tourmentée et un mariage malheureux (1877) qui le plonge dans une grave crise. Le Lac des cygnes est mal reçu à sa création ; il ne connaîtra son triomphe qu’après sa mort.',
    anecdotes: [
      { titre: 'Treize ans de lettres, jamais une rencontre', statut: 'atteste', texte: 'Une riche veuve, Nadejda von Meck, lui verse une pension pendant 13 ans pour qu’il compose librement. Par accord mutuel, ils ne se rencontrent jamais et s’écrivent plus de mille lettres.' },
      { titre: 'L’inauguration de Carnegie Hall', statut: 'atteste', texte: 'En 1891, il est invité à New York pour diriger lors des concerts d’ouverture de la nouvelle salle de Carnegie Hall.' },
      { titre: 'Choléra ou suicide ?', statut: 'discute', texte: 'Officiellement, il meurt du choléra en 1893, neuf jours après la création de sa 6ᵉ symphonie, « Pathétique ». Une thèse de suicide a été avancée au XXᵉ siècle ; elle reste très débattue.' },
    ],
    ecouter: [
      { titre: 'Casse-Noisette — Danse de la Fée Dragée', recherche: 'Tchaikovsky Dance of the Sugar Plum Fairy' },
      { titre: 'Le Lac des cygnes — thème du cygne', recherche: 'Tchaikovsky Swan Lake Scene' },
      { titre: 'Concerto pour piano n° 1', recherche: 'Tchaikovsky Piano Concerto 1' },
    ],
    quiz: [
      { question: 'Quel métier exerçait Tchaïkovski avant de se consacrer à la musique ?', choix: ['Médecin', 'Fonctionnaire au ministère de la Justice', 'Officier de marine'], bonne: 1, explication: 'Il avait étudié le droit.' },
      { question: 'Combien de fois Tchaïkovski a-t-il rencontré Nadejda von Meck, sa protectrice ?', choix: ['Jamais, par accord mutuel', 'Chaque été', 'Une seule fois, à son mariage'], bonne: 0, explication: 'Ils ne se sont jamais rencontrés volontairement.' },
    ],
    sources: [wp('Piotr_Ilitch_Tchaïkovski')],
  },
  {
    id: 'dvorak', nom: 'Antonín Dvořák', dates: '1841 – 1904', naissance: 1841, pays: 'Bohême (Tchéquie)',
    famille: 'classique', epoque: 'romantique',
    accroche: 'Le fils du boucher de village qui a fait entendre la Bohême… et le Nouveau Monde.',
    vie: [
      'Fils d’un boucher-aubergiste, il joue de l’alto pendant des années dans un orchestre de Prague, en vivant modestement.',
      'Johannes Brahms remarque son talent et le recommande à son éditeur : les Danses slaves (1878) le rendent célèbre dans toute l’Europe.',
      'De 1892 à 1895, il dirige le Conservatoire national de New York. Il y écrit sa Symphonie « du Nouveau Monde » (1893) et passe un été dans une communauté tchèque de l’Iowa.',
    ],
    combat: 'Partir de rien et rester fidèle à sa culture : il défend la musique populaire tchèque, puis encourage les Américains à bâtir leur musique sur leurs propres racines, notamment les spirituals afro-américains.',
    anecdotes: [
      { titre: 'Passionné de trains', statut: 'atteste', texte: 'Dvořák adorait les locomotives : il allait à la gare noter les numéros des machines et connaissait les horaires par cœur. À New York, il allait regarder les trains et les paquebots.' },
      { titre: 'Les spirituals au conservatoire', statut: 'atteste', texte: 'À New York, un étudiant afro-américain, Harry T. Burleigh, lui chante des spirituals. Dvořák déclare que la future musique américaine devrait s’en inspirer — une position audacieuse à l’époque.' },
    ],
    ecouter: [
      { titre: 'Symphonie « du Nouveau Monde » — Largo', recherche: 'Dvorak New World Symphony Largo' },
      { titre: 'Danse slave op. 72 n° 2', recherche: 'Dvorak Slavonic Dance op 72 no 2' },
      { titre: 'Humoresque n° 7', recherche: 'Dvorak Humoresque 7' },
    ],
    quiz: [
      { question: 'Quel compositeur a aidé Dvořák à se faire connaître ?', choix: ['Brahms', 'Wagner', 'Verdi'], bonne: 0, explication: 'Brahms le recommanda à son éditeur.' },
      { question: 'Où Dvořák a-t-il écrit la Symphonie « du Nouveau Monde » ?', choix: ['À Prague', 'Aux États-Unis', 'À Vienne'], bonne: 1, explication: 'Pendant son séjour à New York, en 1893.' },
    ],
    sources: [wp('Antonín_Dvořák')],
  },
];
