# Fermer le panneau en cliquant à côté · « Montre-moi la note » en flash — conception (courte)

## Panneau de réglages
- Un clic en dehors du panneau le ferme (et ne fait rien d'autre : un voile transparent capte le clic).
- Échap ferme le panneau quand il est ouvert (au lieu de pause/reprise).
- Fermer relance la séance si le panneau l'avait mise en pause (comme ✕).

## « 👁 Montre-moi la note » (mode flash)
- Visible en mode flash, séance en cours, quand la note cible a disparu. Touche V.
- La note réapparaît pendant la durée du flash, puis disparaît. Répétable.
- Pénalité (choix de Sirius, option a) : chaque demande compte comme une erreur (compteur Erreurs, précision, statistiques de la note).
- Compteur « Aides » pendant la séance (mode flash) et dans les résultats.

## Approche
Action `reveal` dans le réducteur de séance (testable) ; l'écran ajoute le bouton, la touche et le voile.
