# Cours de théorie (moteur, niveaux 1 et 2, « En savoir plus ») — Document de conception

Date : 2026-11-30
Statut : en attente d'approbation
Prolonge : `docs/superpowers/specs/2026-11-30-application-solfege-design.md` (sections 7.2, 8.1 à 8.5)

## 1. Intention

L'utilisateur, seul utilisateur de l'application, **connaît les bases et débute un peu**. Il veut des cours de théorie :
- **simples, ludiques, attrayants et enrichissants** ;
- **reliés au piano** : chaque notion se pratique sur le piano virtuel, au clavier MIDI ou au clavier d'ordinateur ;
- avec **beaucoup d'exercices** ;
- avec une rubrique **« En savoir plus »** (anecdotes, histoire).

Le niveau 1 sert surtout de **révision rapide et solide**. Le vrai apprentissage commence au niveau 2.

## 2. Objectifs

- Un **moteur de cours** réutilisable. Les niveaux 3 à 5 doivent pouvoir s'ajouter en écrivant du contenu, sans nouveau code (sauf un nouveau type d'écran ou d'exercice si une notion l'exige).
- **Niveau 1 – Les bases** (4 leçons) et un **test d'entrée** qui permet de le valider d'un coup.
- **Niveau 2 – Altérations et rythme** (4 leçons).
- La progression des cours (leçons faites, étoiles) est enregistrée localement, comme celle de la lecture.

## 3. Non-objectifs (ce morceau)

- Niveaux 3 à 5 : ils viendront plus tard, avec ce même moteur.
- L'assistant Claude : c'est le morceau suivant. **Aucun bouton factice** ne doit apparaître en attendant.
- Jouer en mesure avec évaluation du rythme : c'est un non-objectif de la v1. Le rythme s'enseigne en l'écoutant, en l'identifiant et en comptant.
- Le travail d'oreille (dictée, reconnaissance à l'écoute sans voir).

## 4. Anti-objectifs

- **Une erreur de théorie** dans un texte, une correction ou une anecdote.
- **Une leçon longue et scolaire** : un mur de texte, ou plus de 2 ou 3 phrases par écran.
- **Un exercice qui accepte une mauvaise réponse ou refuse une bonne** (enharmonie, octave).
- **Un blocage** : un défi impossible à passer, ou une leçon sans issue.

## 5. Approches envisagées

| Approche | Avantages | Inconvénients | Décision |
|---|---|---|---|
| **A. Leçons décrites comme des données typées, affichées par un lecteur commun ; exercices générés par règles** | Contenu ajouté sans code, justesse testable automatiquement, apparence cohérente, variété infinie | Un écran original exige un nouveau type d'écran | **Retenue** (choix technique laissé à Claude) |
| B. Leçons en texte enrichi (Markdown/MDX) avec composants | Rédaction agréable | Outils supplémentaires, exercices peu vérifiables, s'éloigne du format « une idée par écran » | Écartée |
| C. Une leçon = un composant codé à la main | Liberté totale | Long à produire, incohérent, difficile à tester | Écartée |

## 6. Décidé avec l'utilisateur

- **Périmètre de ce morceau** : le moteur, le niveau 1 compact avec son test d'entrée, et le niveau 2.
- **Structure d'une leçon** (spec générale 8.2) :
  1. de courts écrans, une idée par écran ;
  2. des défis « À toi de jouer » au piano ;
  3. une série d'exercices notée de 1 à 3 étoiles ;
  4. la rubrique « En savoir plus ».
- **Figures de notes** : apprises en les **écoutant** (l'application joue le rythme) et en les **identifiant ou comparant**, pas en les jouant en mesure.
- **Programme** :

| Niveau | Leçon | Contenu |
|---|---|---|
| 1 | 1.1 La portée et les clés | 5 lignes, 4 interlignes, clé de sol (2e ligne), clé de fa (4e ligne), grand système |
| 1 | 1.2 Nommer les notes | Ordre Do-Ré-Mi…, notes sur lignes et interlignes, lignes supplémentaires |
| 1 | 1.3 Les octaves | Do central = Do3, numérotation française, retrouver une note dans la bonne octave au piano |
| 1 | 1.4 Figures de notes et de silences | Ronde, blanche, noire, croche, double croche et leurs silences (pause, demi-pause, soupir, demi-soupir, quart de soupir) ; durées relatives |
| 2 | 2.1 Dièse, bémol, bécarre | Effet sur la hauteur, touches noires et blanches, bécarre qui annule ; portée de l'altération dans la mesure |
| 2 | 2.2 Tons et demi-tons | Demi-ton = touches voisines, Mi-Fa et Si-Do, ton = deux demi-tons, enharmonie (Do♯ = Ré♭) |
| 2 | 2.3 Les mesures simples | Barres de mesure, chiffrages 2/4, 3/4, 4/4, temps forts, remplir une mesure |
| 2 | 2.4 Point et liaison | Point = + moitié de la valeur, liaison de durée vs liaison d'expression |

## 7. Conception proposée (choix de Claude, modifiables)

### 7.1 Navigation

- L'**accueil** active la carte « Cours de théorie », et le menu gagne l'entrée **« Cours »**.
- **Page Cours** (`#/cours`) :
  - les niveaux en sections ;
  - chaque leçon en carte, avec ses étoiles (0 à 3), son état (à faire / commencée / terminée / acquise par test) et un lien direct vers « En savoir plus » ;
  - un ordre conseillé, mais **rien n'est verrouillé**.
- **Test d'entrée du niveau 1** : bouton « Je connais déjà : passer le test » en tête du niveau 1.
- **Leçon** (`#/cours/<id>`) :
  - une barre de progression des écrans ;
  - les boutons « Précédent » et « Suivant », plus les flèches du clavier hors piano ;
  - « Quitter » ramène à la page Cours.
  - Un retour sur une leçon déjà commencée **reprend à l'écran où l'on s'était arrêté**.

### 7.2 Types d'écran (lecteur commun)

| Type | Rôle |
|---|---|
| `texte` | Titre court et 1 à 3 phrases, avec du gras simple |
| `portee` | Portée avec notes et figures, mises en évidence ou étiquetées, éventuellement animée (apparition successive) |
| `piano` | Démonstration : touches illuminées, avec ou sans lecture sonore en séquence |
| `ecoute` | Bouton « Écouter » : joue des notes ou un rythme (tempo 72 à la noire), avec l'élément illuminé au moment où il sonne |
| `defi` | « À toi de jouer » : une consigne et une ou plusieurs touches attendues, vérifiées par le moteur de théorie |
| `qcm` | Question avec 2 à 4 réponses (souris ou touches 1 à 4) et une explication après réponse |

Un écran peut combiner un texte et un visuel : portée, piano ou les deux.

Règles d'un **défi** :
- la réponse se joue au piano ;
- une réponse fausse est montrée en rouge, sans pénalité ;
- au bout de 3 essais, la solution s'affiche en jaune et l'on peut continuer ;
- « Suivant » n'est actif qu'une fois le défi réussi ou la solution montrée.

Les défis ne comptent pas dans les étoiles.

### 7.3 Types d'exercices (générés)

Chaque leçon déclare une **série** : 10 questions, tirées parmi des générateurs paramétrés.

| Générateur | Question | Réponse |
|---|---|---|
| `jouer-note` | Une note sur la portée (clé et plage données) | Jouer la touche (octave exacte) |
| `nommer-note` | Une note sur la portée | Choisir son nom (4 choix) |
| `jouer-octave` | « Joue le La de l'octave 4 » | Jouer la touche exacte |
| `nommer-cle` / `ligne-cle` | « Sur quelle ligne se pose la clé de fa ? » | Choix |
| `figure-nom` | Une figure ou un silence affiché | Choisir son nom |
| `figure-duree` | « Combien de noires dans une blanche pointée ? » | Choix (nombre) |
| `comparer-durees` | Deux figures | Choisir la plus longue ou « égales » |
| `jouer-alteration` | Une note altérée sur la portée (Fa♯3) | Jouer la touche |
| `demi-ton` / `ton` | « Joue un demi-ton (ou un ton) au-dessus (ou au-dessous) de Mi3 » | Jouer la touche |
| `enharmonie` | « Quel autre nom pour Do♯ ? » | Choix |
| `mesure-temps` | Une mesure en 2/4, 3/4 ou 4/4 affichée | « Combien de temps ? » ou « Quelle figure complète la mesure ? » |
| `point-liaison` | Figure pointée ou deux figures liées | Durée totale en temps (choix) |

Règles communes :
- **Une réponse fausse** montre la bonne réponse et une explication d'une phrase, puis passe à la question suivante.
- **Étoiles** : 3 à partir de 90 %, 2 à partir de 70 %, 1 à partir de 50 %. Seul le meilleur score de la leçon est conservé.
- **Une leçon est « terminée »** quand sa série a été faite au moins une fois, quel que soit le score.
- **Rejouer la série** est possible à tout moment depuis la fin de la leçon ou depuis la page Cours.

### 7.4 Test d'entrée du niveau 1

- **12 questions** mélangées, tirées des générateurs des leçons 1.1 à 1.4.
- Avec **80 % ou plus**, les 4 leçons sont marquées « acquise par test ». Les étoiles restent à gagner en faisant les séries.
- En dessous de 80 %, un message encourageant indique les leçons à revoir, celles qui contiennent les questions ratées.

### 7.5 « En savoir plus »

- 1 à 3 anecdotes par leçon, de 3 à 6 phrases chacune, avec un titre accrocheur. Chacune n'affirme que des **faits bien établis**.
- Le contenu porte une **note de source interne** (non affichée) pour chaque anecdote.
- Elles s'affichent en fin de leçon et sont accessibles directement depuis la page Cours.
- Sujets proposés :
  - Guido d'Arezzo et l'hymne *Ut queant laxis* (origine des noms de notes) ;
  - Si, venu de *Sancte Iohannes* ;
  - le passage de Ut à Do ;
  - les clés, qui sont des lettres stylisées (G et F) ;
  - la portée de 4 lignes du chant grégorien ;
  - les figures blanches et noires de la notation ancienne ;
  - le « La 440 » ;
  - l'origine des mots dièse et bémol (b carré / b rond) ;
  - le tempérament égal, qui rend Do♯ = Ré♭ sur le piano.

### 7.6 Rendu musical nécessaire

- **Figures et silences** en glyphes SMuFL (Bravura, déjà embarquée) :
  - ronde, blanche, noire, croche et double croche, avec hampes et crochets ;
  - pause, demi-pause, soupir, demi-soupir, quart de soupir ;
  - point d'augmentation ;
  - chiffres de mesure ;
  - barre de mesure ;
  - liaison (courbe SVG).
- Le composant `Staff` existant est étendu : durées, hampes, silences, chiffrage, barres. Il continue de servir à l'exercice de lecture **sans changement de comportement**.
- **Écoute d'un rythme** : piano, tempo 72 à la noire, une hauteur fixe (La3), avec l'élément illuminé au moment où il sonne.

### 7.7 Progression

- IndexedDB : un nouveau magasin `lessons` (migration de la base de la version 1 à la version 2, sans perte des séances existantes).
- Par leçon : `{ id, état, meilleurScore, étoiles, dernierEcran, misAJour }`.
- L'export et l'import de la progression incluent les cours. Un fichier exporté avant cette version reste importable.

### 7.8 Justesse

- **Tests automatiques** :
  - chaque générateur produit des questions dont la réponse correcte est validée par le moteur de théorie ;
  - les choix proposés ne contiennent jamais deux réponses correctes ;
  - les règles particulières sont testées : enharmonies dans `demi-ton` (Mi + demi-ton = Fa, pas Mi♯ dans l'énoncé), durées pointées, mesures complètes.
- **Validation du contenu** : chaque leçon déclarée est vérifiée automatiquement (identifiants uniques, défis résolubles, notes dans la plage du piano, générateurs connus).

### 7.9 Précisions après relecture (choix de Claude, modifiables)

1. **Réponse attendue d'un défi.** Le schéma des défis prévoit dès maintenant les besoins des niveaux 3 et 4 (gammes, accords), pour ne pas changer de format plus tard. Il y a trois manières de répondre :
   - `une` : une seule note attendue (ou une note parmi plusieurs acceptées) ;
   - `suite` : les notes dans l'ordre, par exemple une gamme ;
   - `ensemble` : des notes jouées ensemble, avec une fenêtre d'environ 150 ms, par exemple un accord.

   Chaque défi précise **octave exacte** (par défaut) ou **nom seulement**, et la consigne le dit toujours (« le Do central » ou « un Do »). Au piano, une enharmonie est toujours acceptée : la touche fait foi.
2. **Statistiques.**
   - Les réponses des cours **ne modifient pas** les statistiques de lecture de notes (la carte des erreurs reste propre à l'exercice de lecture).
   - Chaque réponse d'exercice de cours est comptée **par notion**, c'est-à-dire par générateur (justes / erreurs), dans un magasin `notions` créé par la même migration vers la version 2. Cela prépare une future « révision des notions ratées » sans perdre l'historique.
3. **Import d'une sauvegarde.**
   - Un fichier **récent** (avec les cours) **remplace tout**, comme aujourd'hui : c'est une restauration.
   - Un fichier **ancien** (sans cours) remplace la lecture de notes et **conserve la progression des cours** existante, sans rien effacer silencieusement.

## 8. Laissé au constructeur

- La rédaction exacte des écrans (2 ou 3 phrases maximum par écran, tutoiement, ton chaleureux), dans le respect du programme ci-dessus. Il y a 5 à 9 écrans par leçon, dont au moins 2 défis au piano pour chaque leçon qui s'y prête.
- La rédaction des anecdotes, dans les limites de 7.5.
- Le dosage des générateurs par leçon.
- Les illustrations et animations d'écran, dans le style déjà en place.
- Les messages d'encouragement.
