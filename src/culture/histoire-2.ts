import type { CarteHistoire } from './types';
import { wp } from './compositeurs-1';

/** Deuxième série de cartes d'histoire (thèmes transversaux : instruments, formes, traditions). */
export const HISTOIRE_2: CarteHistoire[] = [
  {
    id: 'histoire-du-piano', titre: 'Du clavecin au piano', periode: '1700 – aujourd’hui', epoque: 'classique',
    paragraphes: [
      'Au temps de Bach, on joue surtout du clavecin : ses cordes sont pincées par de petits becs. Résultat, on ne peut pas jouer plus fort ou plus doucement en appuyant plus ou moins sur la touche.',
      'Vers 1700, à Florence, Bartolomeo Cristofori invente un instrument dont les cordes sont frappées par des marteaux : le « gravicembalo col piano e forte », le clavecin qui joue doux et fort. C’est l’ancêtre de notre piano (pianoforte).',
      'Mozart et le jeune Beethoven jouent sur des pianofortes légers, au son clair. Au XIXᵉ siècle, l’instrument grandit : cadre en fonte, cordes plus tendues, et en 1821 le double échappement de Sébastien Érard, qui permet de répéter très vite une même note. Liszt et Chopin en profitent.',
      'Le piano devient le meuble des salons bourgeois, puis l’instrument roi des écoles de musique. Le XXᵉ siècle lui ajoute le piano électrique, puis le piano numérique… comme celui sur lequel vous jouez peut-être.',
    ],
    aRetenir: [
      'Clavecin : cordes pincées, pas de nuances par le toucher.',
      'Vers 1700 : Cristofori invente le piano (cordes frappées, piano et forte).',
      'XIXᵉ siècle : cadre en fonte et double échappement (Érard, 1821).',
    ],
    ecouter: [
      { titre: 'Bach — Prélude en do sur un clavecin', recherche: 'Bach Prelude C major BWV 846 harpsichord' },
      { titre: 'Mozart — Sonate K. 331 sur pianoforte', recherche: 'Mozart sonata K 331 fortepiano' },
      { titre: 'Liszt — Campanella (piano moderne)', recherche: 'Liszt La Campanella' },
    ],
    compositeurs: ['bach', 'mozart', 'beethoven', 'chopin', 'liszt'],
    morceaux: [{ id: 'prelude-en-do-bach', note: 'Bach, Prélude en do — écrit pour le clavecin, joué aujourd’hui au piano' }],
    quiz: [
      { question: 'Quelle est la grande différence entre le clavecin et le piano ?', choix: ['Le clavecin a plus de touches', 'Au clavecin les cordes sont pincées, au piano elles sont frappées', 'Le piano n’a pas de cordes'], bonne: 1, explication: 'Les marteaux du piano permettent de jouer doux ou fort selon le toucher.' },
      { question: 'Qui a inventé le piano, vers 1700 ?', choix: ['Bartolomeo Cristofori', 'Sébastien Érard', 'Heinrich Steinway'], bonne: 0, explication: 'Un facteur d’instruments de Florence, au service des Médicis.' },
    ],
    sources: [wp('Piano'), wp('Bartolomeo_Cristofori'), wp('Clavecin')],
  },
  {
    id: 'orchestre-symphonique', titre: 'La naissance de l’orchestre symphonique', periode: '1600 – 1910', epoque: 'classique',
    paragraphes: [
      'À l’époque baroque, l’orchestre est surtout fait de cordes, avec un clavecin qui joue la basse continue. On y ajoute selon les occasions des hautbois, des trompettes, des timbales.',
      'Au XVIIIᵉ siècle, l’orchestre de la cour de Mannheim impressionne toute l’Europe par sa discipline et ses grands crescendos. Haydn, puis Mozart, fixent l’orchestre classique : cordes, flûtes, hautbois, bassons, cors, parfois trompettes et timbales. Haydn écrit plus de cent symphonies.',
      'Beethoven agrandit tout : trombones et piccolo dans la Cinquième, chœur et solistes dans la Neuvième (1824). En 1830, la Symphonie fantastique de Berlioz utilise l’orchestre comme une palette de couleurs.',
      'À la fin du XIXᵉ siècle, l’orchestre devient gigantesque : plus de cent musiciens chez Wagner ou Mahler, dont la Huitième symphonie (1910) fut surnommée « Symphonie des Mille ». Le chef d’orchestre, avec sa baguette, devient une vedette.',
    ],
    aRetenir: [
      'Baroque : cordes + basse continue.',
      'Classicisme (Haydn, Mozart) : l’orchestre se stabilise, la symphonie triomphe.',
      'XIXᵉ siècle : l’orchestre grandit jusqu’à plus de cent musiciens.',
    ],
    ecouter: [
      { titre: 'Haydn — Symphonie « La Surprise » (2ᵉ mouvement)', recherche: 'Haydn Symphony 94 Surprise Andante' },
      { titre: 'Beethoven — Symphonie n° 5 (début)', recherche: 'Beethoven Symphony 5 first movement' },
      { titre: 'Berlioz — Symphonie fantastique, Marche au supplice', recherche: 'Berlioz Symphonie fantastique March to the Scaffold' },
    ],
    compositeurs: ['mozart', 'beethoven', 'tchaikovski', 'dvorak'],
    morceaux: [{ id: 'ode-a-la-joie', note: 'Ode à la joie — le finale de la Neuvième, où Beethoven ajoute un chœur à l’orchestre' }],
    quiz: [
      { question: 'Quel compositeur a écrit plus de cent symphonies ?', choix: ['Beethoven', 'Haydn', 'Berlioz'], bonne: 1, explication: 'On le surnomme souvent le « père de la symphonie ». Beethoven en a écrit neuf.' },
      { question: 'Quelle symphonie fut surnommée « Symphonie des Mille » ?', choix: ['La Neuvième de Beethoven', 'La Huitième de Mahler', 'La Fantastique de Berlioz'], bonne: 1, explication: 'À sa création en 1910 à Munich, plus de mille interprètes étaient réunis.' },
    ],
    sources: [wp('Orchestre_symphonique'), wp('École_de_Mannheim'), wp('Symphonie_no_8_de_Mahler')],
  },
  {
    id: 'opera', titre: 'L’opéra, de Monteverdi à Puccini', periode: '1600 – 1925', epoque: 'romantique',
    paragraphes: [
      'Vers 1600, à Florence, des poètes et des musiciens veulent retrouver le théâtre chanté des Grecs. Ils inventent le « recitar cantando » : parler en chantant. En 1607, l’Orfeo de Monteverdi est le premier chef-d’œuvre du genre.',
      'En 1637 ouvre à Venise le premier théâtre d’opéra public et payant : l’opéra n’est plus réservé aux princes. Il se répand dans toute l’Europe. Haendel triomphe à Londres avec des opéras italiens, Lully crée l’opéra français à la cour de Louis XIV.',
      'Mozart écrit des opéras en italien (Les Noces de Figaro, Don Giovanni) et en allemand (La Flûte enchantée, 1791). Au XIXᵉ siècle, Verdi fait de l’opéra une passion nationale italienne, tandis que Wagner rêve d’une « œuvre d’art totale » et fait construire son propre théâtre à Bayreuth (1876).',
      'Puis viennent Carmen de Bizet (1875), les opéras de Puccini (La Bohème, Madame Butterfly, Turandot)… Aujourd’hui encore, les grands airs d’opéra font partie des musiques les plus connues au monde.',
    ],
    aRetenir: [
      'Vers 1600 à Florence : naissance de l’opéra ; 1607 : l’Orfeo de Monteverdi.',
      '1637 : premier opéra public à Venise.',
      'Mozart, Verdi, Wagner, Bizet, Puccini : les grands noms du répertoire.',
    ],
    ecouter: [
      { titre: 'Monteverdi — Orfeo, Toccata d’ouverture', recherche: 'Monteverdi Orfeo Toccata' },
      { titre: 'Mozart — La Flûte enchantée, air de la Reine de la nuit', recherche: 'Queen of the Night aria Mozart' },
      { titre: 'Verdi — Nabucco, « Va, pensiero »', recherche: 'Verdi Nabucco Va pensiero' },
    ],
    compositeurs: ['monteverdi', 'haendel', 'mozart', 'verdi', 'puccini'],
    quiz: [
      { question: 'Quel opéra est considéré comme le premier chef-d’œuvre du genre ?', choix: ['La Flûte enchantée', 'L’Orfeo de Monteverdi', 'Carmen'], bonne: 1, explication: 'Créé à Mantoue en 1607.' },
      { question: 'Dans quelle ville ouvre le premier théâtre d’opéra public, en 1637 ?', choix: ['Venise', 'Paris', 'Vienne'], bonne: 0, explication: 'Le Teatro San Cassiano : il suffisait d’acheter un billet.' },
    ],
    sources: [wp('Opéra_(musique)'), wp('L\'Orfeo'), wp('Teatro_San_Cassiano')],
  },
  {
    id: 'temperament', titre: 'Accorder les notes : la gamme et le tempérament', periode: 'Antiquité – XVIIIᵉ siècle', epoque: 'baroque',
    paragraphes: [
      'Pythagore avait remarqué que deux cordes dont les longueurs sont dans un rapport simple (2/1 pour l’octave, 3/2 pour la quinte) sonnent bien ensemble. Mais un problème mathématique apparaît : en empilant douze quintes « pures », on ne retombe pas exactement sur la note de départ. Il reste un petit écart, appelé comma pythagoricien.',
      'Pendant des siècles, on accorde donc les claviers pour que les tonalités les plus courantes sonnent très juste… au prix de tonalités lointaines qui sonnent faux. Changer de tonalité en cours de morceau est risqué.',
      'Les solutions : des « tempéraments », qui répartissent l’écart entre les quintes. Le tempérament égal coupe l’octave en douze demi-tons exactement identiques : toutes les tonalités deviennent utilisables, chacune un tout petit peu « fausse » mais de façon égale.',
      'En 1722, Bach écrit Le Clavier bien tempéré : un prélude et une fugue dans chacune des 24 tonalités majeures et mineures, pour montrer qu’un clavier bien accordé peut toutes les jouer. Aujourd’hui, les pianos sont accordés au tempérament égal.',
    ],
    aRetenir: [
      'Octave = rapport 2/1, quinte = 3/2 (Pythagore).',
      'Douze quintes pures ne bouclent pas : il reste le comma.',
      'Le tempérament égal rend les 24 tonalités jouables ; Bach les parcourt toutes en 1722.',
    ],
    ecouter: [
      { titre: 'Bach — Clavier bien tempéré, Prélude et fugue n° 1', recherche: 'Bach Well Tempered Clavier Prelude Fugue 1 C major' },
      { titre: 'Comparaison : tempérament mésotonique et égal', recherche: 'meantone vs equal temperament comparison' },
    ],
    compositeurs: ['bach'],
    morceaux: [{ id: 'prelude-en-do-bach', note: 'Bach, Prélude en do — le premier du Clavier bien tempéré' }],
    quiz: [
      { question: 'Quel rapport de longueurs donne une quinte ?', choix: ['2/1', '3/2', '4/3'], bonne: 1, explication: '2/1 donne l’octave, 4/3 la quarte.' },
      { question: 'Combien de tonalités Bach parcourt-il dans un livre du Clavier bien tempéré ?', choix: ['12', '24', '48'], bonne: 1, explication: 'Les 12 majeures et les 12 mineures ; les deux livres réunis contiennent 48 préludes et fugues.' },
    ],
    sources: [wp('Tempérament_égal'), wp('Comma_pythagoricien'), wp('Le_Clavier_bien_tempéré')],
  },
  {
    id: 'ecoles-nationales', titre: 'Les écoles nationales : chanter son pays', periode: '1830 – 1920', epoque: 'romantique',
    paragraphes: [
      'Au XIXᵉ siècle, les peuples d’Europe affirment leur identité, et souvent leur désir d’indépendance. Les compositeurs se tournent vers les chansons populaires, les danses et les légendes de leur pays.',
      'Chopin fait des mazurkas et des polonaises un cri pour la Pologne occupée. En Russie, le « Groupe des Cinq » (Balakirev, Borodine, Cui, Moussorgski, Rimski-Korsakov) veut une musique vraiment russe, loin des modèles allemands.',
      'En Bohême, Smetana peint la rivière Vltava (la Moldau) dans Ma Patrie, et Dvořák écrit ses Danses slaves. En Norvège, Grieg compose la musique de Peer Gynt ; en Finlande, Sibelius écrit Finlandia (1899), devenue un symbole de la résistance à la domination russe.',
      'En Espagne, Albéniz, Granados et de Falla font entendre la guitare et le flamenco à travers le piano et l’orchestre. Au XXᵉ siècle, Bartók et Kodály parcourent les villages hongrois pour enregistrer les chants paysans sur des cylindres.',
    ],
    aRetenir: [
      'Musique populaire + musique savante = identité nationale.',
      'Russie (Groupe des Cinq), Bohême (Smetana, Dvořák), Norvège (Grieg), Finlande (Sibelius), Espagne (Albéniz, de Falla).',
      'Bartók et Kodály enregistrent les chants paysans de Hongrie.',
    ],
    ecouter: [
      { titre: 'Smetana — La Moldau (Vltava)', recherche: 'Smetana Vltava Moldau' },
      { titre: 'Grieg — Dans l’antre du roi de la montagne', recherche: 'Grieg In the Hall of the Mountain King' },
      { titre: 'Sibelius — Finlandia', recherche: 'Sibelius Finlandia' },
    ],
    compositeurs: ['chopin', 'liszt', 'tchaikovski', 'dvorak', 'grieg', 'bartok'],
    quiz: [
      { question: 'Combien de compositeurs forment le « Groupe » russe célèbre ?', choix: ['Trois', 'Cinq', 'Six'], bonne: 1, explication: 'Balakirev, Borodine, Cui, Moussorgski et Rimski-Korsakov.' },
      { question: 'Quelle œuvre de Sibelius est devenue un symbole de la Finlande ?', choix: ['Finlandia', 'Peer Gynt', 'Ma Patrie'], bonne: 0, explication: 'Écrite en 1899, quand la Finlande était sous domination russe.' },
    ],
    sources: [wp('Musique_classique_nationaliste'), wp('Groupe_des_Cinq'), wp('Finlandia')],
  },
  {
    id: 'compositrices', titre: 'Les compositrices, longtemps oubliées', periode: 'XIIᵉ – XXᵉ siècle', epoque: 'romantique',
    paragraphes: [
      'Pendant des siècles, les femmes ont composé, mais on les a peu jouées et peu publiées : on attendait d’elles qu’elles restent à la maison, et les métiers de musicien d’église ou de cour leur étaient fermés.',
      'Il y a pourtant des exceptions éclatantes. Au XIIᵉ siècle, l’abbesse Hildegarde de Bingen compose des chants qu’on joue encore. À la cour de Louis XIV, Élisabeth Jacquet de La Guerre publie des pièces pour clavecin et un opéra (1694).',
      'Au XIXᵉ siècle, Fanny Mendelssohn écrit plus de 450 œuvres, mais sa famille la décourage de publier ; certains de ses lieder paraissent même sous le nom de son frère Felix. Clara Schumann, pianiste admirée de toute l’Europe, commence son concerto pour piano à 13 ans.',
      'En 1913, Lili Boulanger est la première femme à remporter le grand Prix de Rome de composition. Sa sœur Nadia devient l’une des plus grandes professeures du XXᵉ siècle : Philip Glass, Astor Piazzolla et Quincy Jones comptent parmi ses élèves.',
    ],
    aRetenir: [
      'Hildegarde de Bingen (XIIᵉ s.) et Élisabeth Jacquet de La Guerre (XVIIᵉ s.).',
      'Fanny Mendelssohn publiée en partie sous le nom de son frère.',
      '1913 : Lili Boulanger, première femme Prix de Rome ; Nadia Boulanger, professeure légendaire.',
    ],
    ecouter: [
      { titre: 'Fanny Mendelssohn — Das Jahr (L’Année), Mars', recherche: 'Fanny Mendelssohn Das Jahr' },
      { titre: 'Lili Boulanger — D’un matin de printemps', recherche: 'Lili Boulanger D un matin de printemps' },
      { titre: 'Élisabeth Jacquet de La Guerre — Pièces de clavecin', recherche: 'Jacquet de La Guerre harpsichord suite' },
    ],
    compositeurs: ['hildegarde-de-bingen', 'clara-schumann', 'mendelssohn'],
    quiz: [
      { question: 'Sous quel nom certains lieder de Fanny Mendelssohn furent-ils publiés ?', choix: ['Celui de son mari', 'Celui de son frère Felix', 'Un pseudonyme anglais'], bonne: 1, explication: 'Six de ses lieder parurent dans les recueils op. 8 et op. 9 de Felix.' },
      { question: 'Qui fut la première femme à gagner le Prix de Rome de composition ?', choix: ['Nadia Boulanger', 'Lili Boulanger', 'Clara Schumann'], bonne: 1, explication: 'En 1913, à 19 ans, avec la cantate Faust et Hélène.' },
    ],
    sources: [wp('Fanny_Mendelssohn'), wp('Lili_Boulanger'), wp('Élisabeth_Jacquet_de_La_Guerre')],
  },
  {
    id: 'maqam', titre: 'Le maqâm : l’art de la musique arabe', periode: 'IXᵉ siècle – aujourd’hui', epoque: 'moyen-age',
    paragraphes: [
      'La musique arabe classique repose sur les maqâms : des modes, un peu comme nos gammes, mais chacun avec son caractère, ses notes importantes et ses chemins mélodiques. Certains utilisent des intervalles plus petits que nos demi-tons, qu’on appelle souvent « quarts de ton ».',
      'Au Moyen Âge, Bagdad et Cordoue sont de grands foyers de musique et de savoir. Al-Kindi et Al-Farabi écrivent sur la théorie musicale. Au IXᵉ siècle, le musicien Ziryab, venu de Bagdad, s’installe à Cordoue : on lui attribue l’ajout d’une cinquième corde au oud et la fondation d’une école de musique.',
      'Le oud, luth sans frettes, est l’instrument roi : il permet de jouer toutes les nuances des maqâms. Il est l’ancêtre du luth européen — même le mot « luth » vient de l’arabe al-ʿūd.',
      'Au XXᵉ siècle, Le Caire devient la capitale de cette musique. En 1932, un grand congrès y réunit musiciens et savants du monde entier. Oum Kalthoum et Mohammed Abdel Wahab portent la musique arabe à la radio, au disque et au cinéma.',
    ],
    aRetenir: [
      'Le maqâm : un mode avec son caractère et ses chemins mélodiques.',
      'Le oud, sans frettes, ancêtre du luth européen.',
      'Bagdad, Cordoue, puis Le Caire : les grandes capitales.',
    ],
    ecouter: [
      { titre: 'Taqsim (improvisation) au oud, maqâm Hijaz', recherche: 'oud taqsim maqam hijaz' },
      { titre: 'Oum Kalthoum — Enta Omri', recherche: 'Oum Kalthoum Enta Omri' },
      { titre: 'Mohammed Abdel Wahab — Ya Msafer Wahdak', recherche: 'Mohamed Abdel Wahab Ya Msafer Wahdak' },
    ],
    compositeurs: ['oum-kalthoum'],
    quiz: [
      { question: 'De quel instrument le luth européen descend-il ?', choix: ['Le oud', 'La cithare', 'Le qanûn'], bonne: 0, explication: '« Luth » vient de l’arabe al-ʿūd.' },
      { question: 'Dans quelle ville se tient le grand congrès de musique arabe de 1932 ?', choix: ['Bagdad', 'Le Caire', 'Damas'], bonne: 1, explication: 'Il réunit des musiciens arabes et des savants européens.' },
    ],
    sources: [wp('Maqâm_(musique)'), wp('Oud'), wp('Ziryab')],
  },
  {
    id: 'musique-electronique', titre: 'La musique électronique : des ondes au synthétiseur', periode: '1920 – aujourd’hui', epoque: 'contemporain',
    paragraphes: [
      'Vers 1920, le Russe Léon Theremin invente le thérémine : on en joue sans le toucher, en approchant les mains de deux antennes. En 1928, le Français Maurice Martenot présente les ondes Martenot, que Messiaen utilisera dans sa Turangalîla-Symphonie.',
      'En 1948, à la radio française, Pierre Schaeffer invente la « musique concrète » : il enregistre des bruits (trains, casseroles…) et les transforme en musique avec des magnétophones. Au même moment, à Cologne, Stockhausen compose avec des sons fabriqués électroniquement.',
      'En 1964, l’Américain Robert Moog présente son synthétiseur modulaire. Les synthétiseurs envahissent bientôt la pop : le groupe allemand Kraftwerk, Jean-Michel Jarre (Oxygène, 1976), puis la techno de Detroit et la house de Chicago dans les années 1980.',
      'Aujourd’hui, un ordinateur suffit pour produire un album entier, et votre clavier Korg contient des centaines de sons électroniques : c’est l’héritage direct de ces pionniers.',
    ],
    aRetenir: [
      'Thérémine (vers 1920) et ondes Martenot (1928).',
      '1948 : musique concrète de Pierre Schaeffer.',
      '1964 : synthétiseur Moog ; puis Kraftwerk, Jarre, la techno.',
    ],
    ecouter: [
      { titre: 'Clara Rockmore joue du thérémine — Le Cygne', recherche: 'Clara Rockmore theremin The Swan' },
      { titre: 'Pierre Schaeffer — Étude aux chemins de fer', recherche: 'Pierre Schaeffer Etude aux chemins de fer' },
      { titre: 'Jean-Michel Jarre — Oxygène IV', recherche: 'Jean Michel Jarre Oxygene Part IV' },
    ],
    compositeurs: [],
    quiz: [
      { question: 'Quel instrument se joue sans le toucher ?', choix: ['Les ondes Martenot', 'Le thérémine', 'Le synthétiseur Moog'], bonne: 1, explication: 'La hauteur et le volume dépendent de la distance des mains aux antennes.' },
      { question: 'Qu’est-ce que la « musique concrète » de Pierre Schaeffer ?', choix: ['Une musique faite avec des sons enregistrés et transformés', 'Une musique pour orchestre de béton', 'Une musique sans rythme'], bonne: 0, explication: 'Il travaille avec des bruits réels et des magnétophones, dès 1948.' },
    ],
    sources: [wp('Thérémine'), wp('Musique_concrète'), wp('Synthétiseur_Moog')],
  },
  {
    id: 'minimalisme', titre: 'Le minimalisme : la répétition qui hypnotise', periode: '1960 – aujourd’hui', epoque: 'contemporain',
    paragraphes: [
      'Au milieu du XXᵉ siècle, une grande partie de la musique savante est devenue très complexe et difficile à suivre. Dans les années 1960, de jeunes compositeurs américains prennent le chemin inverse : peu de notes, beaucoup de répétitions, une pulsation régulière.',
      'En 1964, In C de Terry Riley propose 53 petits motifs que chaque musicien répète autant de fois qu’il veut avant de passer au suivant. Steve Reich fait se décaler lentement deux boucles identiques (le « déphasage »). Philip Glass crée l’opéra Einstein on the Beach (1976).',
      'En Estonie, Arvo Pärt invente son style « tintinnabuli » (du latin pour « clochettes ») : une voix qui monte et descend par degrés, une autre qui ne joue que les notes de l’accord. Für Alina (1976) n’a presque rien… et touche profondément.',
      'Un précurseur ? Erik Satie, avec ses Gymnopédies immobiles et ses Vexations, un court motif à répéter 840 fois. Le minimalisme a ensuite influencé la musique de film, la pop et la musique électronique.',
    ],
    aRetenir: [
      'Peu de notes, des motifs répétés, une pulsation régulière.',
      'Riley (In C, 1964), Reich, Glass, Pärt.',
      'Satie en est un lointain précurseur.',
    ],
    ecouter: [
      { titre: 'Arvo Pärt — Für Alina', recherche: 'Arvo Part Fur Alina' },
      { titre: 'Steve Reich — Piano Phase', recherche: 'Steve Reich Piano Phase' },
      { titre: 'Philip Glass — Metamorphosis One', recherche: 'Philip Glass Metamorphosis One' },
    ],
    compositeurs: ['satie'],
    morceaux: [{ id: 'gymnopedie-1', note: 'Satie, Gymnopédie n° 1 — une musique qui tourne lentement sur elle-même, bien avant le minimalisme' }],
    quiz: [
      { question: 'Combien de motifs contient In C de Terry Riley ?', choix: ['12', '53', '840'], bonne: 1, explication: 'Chaque musicien avance à son rythme d’un motif à l’autre.' },
      { question: 'Que signifie « tintinnabuli », le style d’Arvo Pärt ?', choix: ['Des clochettes', 'Des tambours', 'Le silence'], bonne: 0, explication: 'Une voix joue les notes de l’accord comme des cloches qui tintent.' },
    ],
    sources: [wp('Musique_minimaliste'), wp('In_C'), wp('Arvo_Pärt')],
  },
  {
    id: 'comedie-musicale', titre: 'Broadway et la comédie musicale', periode: '1866 – aujourd’hui', epoque: 'moderne',
    paragraphes: [
      'La comédie musicale mêle théâtre, chanson et danse. Elle naît au XIXᵉ siècle de l’opérette européenne (Offenbach à Paris, Gilbert et Sullivan à Londres) et des spectacles populaires américains. On cite souvent The Black Crook (1866) comme l’un des premiers spectacles du genre à New York.',
      'En 1927, Show Boat de Jerome Kern et Oscar Hammerstein raconte une vraie histoire, grave, où les chansons font avancer l’action. Gershwin écrit Porgy and Bess (1935), entre opéra et jazz. En 1943, Oklahoma! de Rodgers et Hammerstein ouvre l’âge d’or de Broadway.',
      'En 1957, West Side Story transpose Roméo et Juliette dans les rues de New York, sur la musique de Leonard Bernstein. Puis viennent les grands succès mondiaux : Les Misérables (créé à Paris en 1980 par Claude-Michel Schönberg et Alain Boublil), Le Fantôme de l’Opéra, Le Roi lion…',
      'Beaucoup de ces airs sont devenus des standards de jazz : Summertime, I Got Rhythm, Over the Rainbow… Les pianistes les jouent partout, de la salle de concert au bar d’hôtel.',
    ],
    aRetenir: [
      'Théâtre + chanson + danse, héritier de l’opérette.',
      'Show Boat (1927), Porgy and Bess (1935), Oklahoma! (1943), West Side Story (1957).',
      'Les airs de Broadway sont devenus des standards de jazz.',
    ],
    ecouter: [
      { titre: 'Gershwin — Summertime (Porgy and Bess)', recherche: 'Gershwin Summertime Porgy and Bess' },
      { titre: 'Bernstein — West Side Story, America', recherche: 'West Side Story America Bernstein' },
      { titre: 'Les Misérables — Do You Hear the People Sing', recherche: 'Les Miserables Do You Hear the People Sing' },
    ],
    compositeurs: ['gershwin'],
    quiz: [
      { question: 'Quelle pièce de Shakespeare West Side Story transpose-t-elle ?', choix: ['Hamlet', 'Roméo et Juliette', 'Macbeth'], bonne: 1, explication: 'Les familles rivales deviennent deux bandes rivales de New York.' },
      { question: 'Dans quelle ville Les Misérables a-t-il été créé, en 1980 ?', choix: ['Londres', 'New York', 'Paris'], bonne: 2, explication: 'Au Palais des sports, avant la version anglaise de Londres en 1985.' },
    ],
    sources: [wp('Comédie_musicale'), wp('Show_Boat'), wp('West_Side_Story')],
  },
];
