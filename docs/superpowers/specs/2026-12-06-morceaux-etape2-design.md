# Morceaux — Étape 2 : jouer le morceau, avec correction

## Décidé avec Sirius
- Jouer un morceau de la réserve à la souris, au clavier d'ordinateur ou sur son arrangeur (MIDI), avec correction note par note.
- **Deux façons d'être suivi (option c)** : **Attendre ma note** (la partition avance quand on joue juste, sans chrono) et **En rythme** (un métronome compte une mesure, puis chaque note doit être jouée à son moment).
- **Bonus** : en sol + fa, **Les deux mains**, **Main droite** (l'application joue la gauche) ou **Main gauche** (l'application joue la droite).
- **Filtres de la réserve** : ma zone de notes (De / À) et une longueur maximale ; **octave** ↓ / ↑ ; **extrait** des 8, 16, 32 premières notes ou tout le morceau (option c de la conversation précédente).

## Comportement
- Note à jouer en orange sur la partition, la page suit ; juste → vert ; mauvaise touche → rouge sur le piano, bonne touche en jaune, erreur comptée.
- Notes simultanées (accord, deux mains) : toutes doivent être jouées.
- En rythme : décompte d'une mesure au métronome ; une note est « à l'heure » à ±120 ms de son moment, acceptée jusqu'à ±(la moitié d'une noire, au plus 300 ms) ; au-delà elle est manquée. La main jouée par l'application suit le tempo.
- En attente : la main jouée par l'application sonne quand l'élève joue la note du même moment ; les moments où seule l'application joue passent tout seuls, au tempo.
- Résultats : précision (justes / justes + erreurs + manquées), étoiles (95 / 80 / 60 %, comme la lecture de notes), durée, notes à retravailler ; en rythme, la part des notes à l'heure.
- Meilleur résultat retenu par morceau et par façon de jouer ; les étoiles apparaissent sur la carte du morceau ; inclus dans l'export de la progression.

## Choix de Claude
- Le piano reste collé en bas de l'écran pendant le jeu ; il couvre la zone du morceau (élargie aux octaves entières), sinon suit la note à jouer.
- Les filtres ne tiennent pas compte du décalage d'octave (on filtre la partition telle qu'écrite) ; ils comptent les notes de la main droite, plus la main gauche en version sol + fa.
- Les notes liées ne sont pas à rejouer.
- Les résultats des morceaux ne nourrissent pas encore la carte des erreurs de la lecture de notes.

## Approche
Un moteur pur (réducteur) pour les deux modes, testé sans écran ; la page ne fait qu'afficher, jouer les sons et transmettre les notes.
