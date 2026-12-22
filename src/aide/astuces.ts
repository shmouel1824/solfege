/**
 * Astuces et conseils de travail, montrés dans l'application : une « astuce du jour » sur l'Accueil,
 * et des conseils propres à chaque rubrique. Ce sont des conseils de méthode (pas des faits historiques).
 */
export type Sujet = 'lecture' | 'rythme' | 'piano' | 'travail' | 'morceaux' | 'chantiers' | 'transcrire' | 'cours' | 'culture' | 'oreille';

export interface Astuce { sujet: Sujet; titre: string; texte: string }

export const ASTUCES: Astuce[] = [
  // Lecture de notes
  { sujet: 'lecture', titre: 'Des notes repères', texte: 'Apprenez d’abord quelques notes « phares » : Do3 (le Do du milieu), Sol3 sur la 2ᵉ ligne en clé de sol, Fa2 sur la 4ᵉ ligne en clé de fa. Les autres se lisent en comptant à partir d’elles.' },
  { sujet: 'lecture', titre: 'Ligne ou interligne ?', texte: 'Avant de nommer une note, demandez-vous seulement : est-elle sur une ligne ou dans un interligne ? Deux notes voisines ne sont jamais toutes les deux sur une ligne.' },
  { sujet: 'lecture', titre: 'Peu de notes à la fois', texte: 'Une séance de lecture avec 4 ou 5 notes bien choisies fait plus progresser qu’une séance avec toute la portée. Ajoutez une note seulement quand les autres sont devenues faciles.' },
  { sujet: 'lecture', titre: 'La vitesse vient seule', texte: 'Visez d’abord la justesse : une note juste lentement vaut mieux qu’une note rapide et fausse. La rapidité arrive d’elle-même avec la répétition.' },
  { sujet: 'lecture', titre: 'Lire par intervalles', texte: 'En lisant une mélodie, regardez l’écart entre deux notes (même note, voisine, saut) plutôt que de nommer chaque note : c’est ainsi que lisent les musiciens confirmés.' },
  { sujet: 'lecture', titre: 'Les lignes supplémentaires', texte: 'Le Do du milieu a sa petite ligne à lui, sous la clé de sol comme au-dessus de la clé de fa : c’est le pont entre les deux portées.' },
  // Rythme
  { sujet: 'rythme', titre: 'Comptez à voix haute', texte: 'Dites « 1-2-3-4 » (ou « 1-et-2-et ») en jouant : c’est le moyen le plus sûr de tenir les notes longues jusqu’au bout.' },
  { sujet: 'rythme', titre: 'Le métronome, un ami', texte: 'Commencez au tempo où vous ne faites aucune faute, puis montez de 5 en 5. Un tempo lent et régulier vaut mieux qu’un tempo rapide et bancal.' },
  { sujet: 'rythme', titre: 'La noire pointée', texte: 'Une noire pointée dure une noire et demie : comptez « 1-2-et », la croche qui suit tombe sur le « et ».' },
  { sujet: 'rythme', titre: 'Taper avant de jouer', texte: 'Un rythme difficile ? Tapez-le d’abord dans les mains en comptant, sans les notes. Quand le rythme est sûr, ajoutez les notes.' },
  { sujet: 'rythme', titre: 'Le premier temps', texte: 'Le premier temps de chaque mesure est le plus appuyé. Le sentir aide à ne jamais se perdre dans la partition.' },
  // Piano
  { sujet: 'piano', titre: 'Main souple', texte: 'Gardez la main arrondie, comme si vous teniez une balle, et le poignet souple. Les épaules restent basses : la tension fatigue et ralentit.' },
  { sujet: 'piano', titre: 'Le doigté, une fois pour toutes', texte: 'Choisissez un doigté dès le début et gardez toujours le même : la main apprend un chemin, pas seulement des notes.' },
  { sujet: 'piano', titre: 'Le passage du pouce', texte: 'Dans une gamme, préparez le passage du pouce à l’avance : il glisse sous la main pendant que le 3ᵉ ou le 4ᵉ doigt joue.' },
  { sujet: 'piano', titre: 'Mains séparées d’abord', texte: 'Travaillez chaque main seule jusqu’à ce qu’elle soit facile, puis assemblez lentement. C’est ce que font tous les pianistes, même les plus grands.' },
  { sujet: 'piano', titre: 'Les yeux sur la partition', texte: 'Évitez de regarder vos mains à chaque note : repérez les distances au toucher. Au début c’est plus lent, puis bien plus rapide.' },
  { sujet: 'piano', titre: 'La pédale, avec mesure', texte: 'Changez la pédale à chaque changement d’harmonie : relevez-la juste après avoir joué le nouvel accord, puis enfoncez-la de nouveau.' },
  // Méthode de travail
  { sujet: 'travail', titre: 'Peu mais souvent', texte: 'Vingt minutes chaque jour valent mieux que deux heures une fois par semaine : la mémoire des doigts se construit pendant le repos, entre les séances.' },
  { sujet: 'travail', titre: 'Commencer par la fin', texte: 'Travaillez parfois la fin du morceau en premier : sinon le début est très sûr et la fin toujours fragile.' },
  { sujet: 'travail', titre: 'Isoler la difficulté', texte: 'Une mesure résiste ? Jouez-la seule trois fois lentement, puis avec la mesure d’avant et celle d’après. Puis remettez-la dans la phrase entière.' },
  { sujet: 'travail', titre: 'Ne pas répéter ses fautes', texte: 'Si la même erreur revient, ralentissez au lieu de recommencer au même tempo : chaque répétition fautive s’apprend aussi.' },
  { sujet: 'travail', titre: 'S’enregistrer', texte: 'Enregistrez-vous de temps en temps et écoutez-vous comme un spectateur : on entend des choses qu’on ne remarque pas en jouant.' },
  { sujet: 'travail', titre: 'Finir sur une réussite', texte: 'Terminez la séance par un passage que vous jouez bien : on revient plus volontiers le lendemain.' },
  { sujet: 'travail', titre: 'Jouer pour quelqu’un', texte: 'Jouer pour un proche, même un petit morceau, apprend à continuer malgré une erreur : c’est un vrai entraînement.' },
  // Morceaux
  { sujet: 'morceaux', titre: 'Écouter avant de jouer', texte: 'Écoutez le morceau (bouton « Écouter » ou vidéo) avant de le travailler : l’oreille guide les doigts.' },
  { sujet: 'morceaux', titre: 'Attendre ma note, puis en rythme', texte: 'Déchiffrez en mode « Attendre ma note », puis passez « En rythme » à 60 % quand les notes sont sûres, et montez peu à peu.' },
  { sujet: 'morceaux', titre: 'Une main avec l’application', texte: 'En sol + fa, laissez l’application jouer une main pendant que vous jouez l’autre : vous entendez le morceau complet dès le début.' },
  { sujet: 'morceaux', titre: 'La version facile', texte: 'Un morceau trop difficile ? Essayez la version 🪶 Facile, puis revenez à l’originale : les notes principales sont déjà dans les doigts.' },
  { sujet: 'morceaux', titre: 'Avec votre vrai piano', texte: 'Branchez votre clavier en USB et masquez le piano virtuel : la partition défile et vos notes sont comptées, comme avec l’écran.' },
  // Chantiers
  { sujet: 'chantiers', titre: 'Un niveau par séance', texte: 'Dans un chantier, ne visez qu’un niveau par séance. Révisez le niveau d’avant une fois au tempo exigé : c’est ce qui fixe les progrès.' },
  { sujet: 'chantiers', titre: 'Les critères sont des paliers', texte: 'Le critère d’un niveau (précision, tempo) est un palier, pas une fin : réussi à 90 %, le passage se jouera encore mieux une semaine plus tard.' },
  { sujet: 'chantiers', titre: 'Lire la fiche', texte: 'Avant de jouer, lisez « Ce qui est nouveau » et « Pièges » : savoir où est la difficulté fait gagner beaucoup de temps.' },
  // Audio → MIDI
  { sujet: 'transcrire', titre: 'Un enregistrement clair', texte: 'Pour une bonne transcription, choisissez un enregistrement de piano seul, sans voix ni orchestre, et sans bruit de fond.' },
  { sujet: 'transcrire', titre: 'Tapez la pulsation', texte: 'Si les barres de mesure tombent mal, tapez la pulsation en écoutant (barre d’espace) : c’est la correction la plus sûre.' },
  { sujet: 'transcrire', titre: 'Essayer sur 30 secondes', texte: 'Commencez par transcrire les 30 premières secondes : vous vérifiez vite tempo et mesure avant de lancer tout le morceau.' },
  // Cours
  { sujet: 'cours', titre: 'Le cours puis l’exercice', texte: 'Après chaque cours, faites tout de suite l’exercice proposé : une notion utilisée le jour même reste beaucoup mieux.' },
  { sujet: 'cours', titre: 'Revenir en arrière', texte: 'Une notion vous échappe ? Relisez le cours précédent : souvent la difficulté vient d’une étape d’avant.' },
  // Culture
  { sujet: 'culture', titre: 'Écouter le compositeur', texte: 'Après une carte sur un compositeur, écoutez une de ses œuvres en entier : l’histoire prend vie dans la musique.' },
  // Oreille
  { sujet: 'oreille', titre: 'Chanter ce qu’on joue', texte: 'Chantez doucement la mélodie en jouant : l’oreille et les doigts s’aident mutuellement, et les fausses notes s’entendent tout de suite.' },
  { sujet: 'oreille', titre: 'Peu de notes d’abord', texte: 'Commencez avec deux notes bien éloignées (Do et Sol). Quand elles sont faciles, ajoutez-en une seule : l’oreille apprend par petites marches.' },
  { sujet: 'oreille', titre: 'Chanter la note', texte: 'Avant de répondre, chantez doucement le Do de référence puis montez jusqu’à la note entendue : Do, Ré, Mi… Votre voix trouve souvent la réponse.' },
  { sujet: 'oreille', titre: 'Dix minutes par jour', texte: 'L’oreille progresse mieux avec dix minutes chaque jour qu’avec une heure par semaine. Une petite séance au réveil suffit.' },
  { sujet: 'oreille', titre: 'Une chanson par intervalle', texte: 'Associez chaque intervalle au début d’une chanson connue : la quarte de la Marseillaise, la quinte d’« Ah vous dirai-je, maman ». La correction vous les rappelle.' },
  { sujet: 'oreille', titre: 'Comparer ses erreurs', texte: 'Après une erreur, écoutez « la mienne, puis la bonne » : entendre les deux notes l’une après l’autre apprend plus que la bonne réponse seule.' },
  { sujet: 'oreille', titre: 'Majeur ou mineur ?', texte: 'En écoutant une musique, demandez-vous : plutôt lumineuse (majeur) ou plutôt sombre (mineur) ? Cette petite question entraîne l’oreille chaque jour.' },
];

/** Numéro du jour (pour changer d'astuce chaque jour, la même toute la journée). */
export const jourDe = (d: Date) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);

export function astucesDe(sujets: Sujet[]): Astuce[] {
  return ASTUCES.filter((a) => sujets.includes(a.sujet));
}

/** L'astuce du jour (parmi `liste`), avec un décalage pour « une autre ». */
export function astuceDuJour(liste: Astuce[], d = new Date(), decalage = 0): Astuce {
  const n = liste.length;
  // le pas 7 (premier avec 40) fait varier le sujet d'un jour à l'autre
  return liste[(((jourDe(d) * 7 + decalage) % n) + n) % n];
}
