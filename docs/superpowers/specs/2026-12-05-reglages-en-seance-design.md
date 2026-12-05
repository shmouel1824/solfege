# Réglages pendant la séance — Document de conception

**Intention :** voir et changer les réglages pendant l'exercice, sans revenir à « Lecture de notes ».

## Décidé avec Sirius
- Bandeau compact sous l'en-tête : « Défilant · vitesse 90 · 20 notes · Do3–Sol3 · Clé de sol ».
- Bouton « ⚙ Réglages » : ouvre un panneau ; la séance se met en pause automatiquement.
- Réglages de confort (vitesse de défilement, durée du flash, nombre de notes, chronomètre, noms sur les touches, largeur du piano) : appliqués tout de suite, la séance continue.
- Réglages de contenu (clé, De/À, altérations, octave exacte, mode) : relancent la séance, avec « Démarrer ▶ ».
- Les changements deviennent aussi les réglages enregistrés.
- Option (a) : si la vitesse, la durée du flash ou le nombre de notes change en cours de séance, la séance compte dans les statistiques mais ne peut pas être un record, et ne sert pas de référence pour les records futurs.

## Choix de Claude
- Raccourci : touche **C** (la touche S proposée joue déjà le Ré du piano clavier ; C est libre).
- Nombre de notes plus petit que les notes déjà apparues : on ne peut pas descendre sous ce nombre (la séance se termine dès qu'il est atteint).
- Réglages de contenu invalides (De au-dessus de À…) : message, rien n'est appliqué.
- L'écran de résultats signale « Réglages modifiés pendant la séance : pas de record ».

## Approches
- Retenue : les réglages vivent dans la séance (le réducteur reçoit une action « ajuster ») ; l'écran lit `st.settings`.
- Écartée : quitter puis revenir à l'écran de réglages (c'est ce que Sirius veut éviter).
