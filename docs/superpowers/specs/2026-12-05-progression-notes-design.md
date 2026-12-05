# Progression note par note — Document de conception (court)

## Intention
Sur l'écran de résultats de « Lecture de notes », on ne peut que recommencer ou modifier les réglages : on ne peut pas avancer.
Sirius veut que l'élève élargisse sa zone de lecture **une note à la fois**, à son rythme, dès qu'il maîtrise la zone actuelle.

## Objectifs
- Si la précision atteint **90 % ou plus** (18 sur 20 suffit), l'écran de résultats propose :
  - **« Ajouter La3 ↑ »** : la note juste au-dessus de la limite haute actuelle ;
  - **« Ajouter Si2 ↓ »** : la note juste en dessous de la limite basse actuelle ;
  - **« Rester sur cette zone »** : relancer la même zone pour consolider.
- La note suivante respecte le réglage « Altérations » : avec « Aucune », on passe à la note blanche suivante (Sol3 → La3). Avec les altérations actives, on passe au demi-ton suivant (Sol3 → Sol♯3 vers le haut, Do3 → Si2 vers le bas).
- Avant l'exercice suivant, une page **« Nouvelle note »** présente la note : sa place sur la portée, sa touche sur le piano et son son. Un bouton « C'est parti » lance l'exercice.
- Dans l'exercice qui suit, la nouvelle note revient **plus souvent** (poids 3 au lieu de 1).
- **La progression est retenue** : la nouvelle plage devient le réglage enregistré, donc « Lecture de notes » reprend à cette zone la fois suivante.
- **« Rester sur cette zone »** relance les mêmes réglages en privilégiant (poids 2) les notes ajoutées récemment (les 2 dernières au plus) et les notes ratées pendant la séance qui vient de se terminer.
- **En dessous de 90 %**, un encouragement s'affiche : « Atteignez 90 % pour débloquer une nouvelle note ». Les boutons actuels restent.

## Non-objectifs
- Pas de changement des niveaux prédéfinis (Premiers pas, Clé de sol…).
- Pas de changement automatique de clé : la clé choisie est conservée.

## Contraintes
- Un bouton « Ajouter » disparaît quand on atteint la limite du piano (La-1 / Do7).
- Les records restent par configuration : la nouvelle plage a ses propres records.

## Approches envisagées
- **Retenue : bâtir sur ce qui existe.** L'écran de résultats connaît déjà les réglages. Les poids par note existent déjà (révision ciblée). Les réglages sont déjà enregistrés dans le navigateur.
- Écartée : un système de « parcours » séparé avec sa propre sauvegarde. C'est plus lourd, et l'application sait déjà tout faire avec ses réglages.

## Laissé au constructeur
- Le calcul de la note voisine (fonction pure, testée) : on prend la hauteur la plus proche hors de la plage parmi celles qu'autorise `candidatePitches`.
- Pour faire suivre les « notes ajoutées récemment », on les passe d'écran en écran dans l'état de navigation, comme les poids actuels.
- La page « Nouvelle note » réutilise les composants Staff et Piano existants.
