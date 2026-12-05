# Défilement plus confortable — conception

**Constat :** le mode défilant est un tapis roulant à rythme fixe (34 notes/min à la vitesse 90). Quand l'élève joue moins vite, les notes s'accumulent et semblent « s'emballer ». Aucun bogue (mesuré : 60 images/s, rythme constant sur 50 notes).

## Les trois options (mode défilant), choisies par Sirius — réglables sur l'écran « Lecture de notes » et dans le panneau ⚙ pendant la séance
1. **Attendre ma note** : quand la note à jouer approche de la clé, le tapis ralentit puis s'arrête juste avant la zone « manquée », jusqu'à ce qu'elle soit jouée. Aucune note manquée.
2. **Vitesse adaptative** : la vitesse choisie est la vitesse de départ ; elle baisse quand l'élève prend du retard ou se trompe, remonte quand tout va bien.
3. **Notes à venir en gris** : seules la note à jouer (orange) et les notes jouées (vert/rouge) sont pleinement visibles.

## Choix de Claude (modifiables)
- Valeurs par défaut : 1 et 2 désactivées (le comportement connu ne change pas), 3 activée (simple confort visuel).
- Attendre : ralentissement sur les 120 px avant le point d'arrêt (MISS_X + 40), arrêt net au point d'arrêt.
- Adaptatif : facteur de vitesse entre 0,5 et 1,5 × la vitesse choisie. Erreur ×0,92 ; note manquée ×0,85 ; note juste jouée loin de la clé (plus de 45 % de la portée) ×1,04, jouée tard (moins de 25 %) ×0,96. Le bandeau montre la vitesse du moment.
- Records : 1 et 2 changent la difficulté → elles entrent dans la clé des records (seulement quand elles sont activées, pour ne pas casser les records existants), et les changer en cours de séance empêche le record comme la vitesse. L'option 3 est purement visuelle.

## Approche
Logique dans `advance`/`answer` du réducteur de séance (testable sans écran) ; réglages ajoutés à `ReadingSettings` ; affichage par une classe CSS sur la portée.
