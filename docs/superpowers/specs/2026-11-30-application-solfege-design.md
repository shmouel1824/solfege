# Application de solfège — Document de conception

Date : 2026-11-30
Statut : en attente d'approbation

## 1. Intention

Une application de solfège **personnelle** (un seul utilisateur : son auteur), **entièrement en français**, **centrée sur les exercices**, et à l'interface très soignée.

Deux piliers :

1. **Lecture de notes au piano virtuel, chronométrée.** Toutes les notes, toutes les octaves, avec de nombreux réglages.
2. **Cours de théorie du solfège reliés au piano.** Chaque notion se met immédiatement en pratique sur le piano virtuel ou sur un clavier MIDI branché.

S'y ajoutent une rubrique **« En savoir plus »** (anecdotes, histoire) et un **assistant Claude** pour approfondir une notion à la demande.

## 2. Objectifs

- Lecture de notes rapide et fiable, dans toutes les clés et sur toute l'étendue du piano.
- Des cours **simples, ludiques, attrayants et enrichissants**, toujours prolongés par la pratique au piano.
- Une grande variété d'exercices, réglables et de niveaux variés.
- La progression est suivie et enregistrée localement.

## 3. Non-objectifs (version 1)

- Comptes utilisateurs, serveur, synchronisation entre appareils, espace professeur.
- Travail d'oreille (dictées, reconnaissance à l'écoute) : il viendra peut-être plus tard.
- Évaluation de l'exécution rythmique en temps réel (jouer en mesure). Le rythme est enseigné en théorie : identification, comptage, questions.
- Application mobile installable.
- Autres langues que le français.

## 4. Anti-objectifs (échec même si « ça marche »)

- **Latence perceptible** entre l'appui sur une touche et le son ou le retour visuel. Pour un exercice chronométré, c'est rédhibitoire.
- **Erreur de théorie musicale** dans un cours ou une correction : le contenu doit être exact.
- Une interface terne, encombrée ou culpabilisante. Les erreurs sont montrées avec bienveillance.
- Du texte en anglais qui apparaît à l'écran, ou la notation anglo-saxonne par défaut.

## 5. Contraintes

- Application web exécutée **dans le navigateur**, sans serveur à soi. Cible : ordinateur et tablette (Chrome, Edge, Firefox, Safari récents).
- Progression enregistrée **dans le navigateur** (stockage local).
- Notation française : Do, Ré, Mi, Fa, Sol, La, Si.
- Assistant Claude : **l'utilisateur saisit sa propre clé API Anthropic** dans les réglages. Elle est conservée localement dans son navigateur, et les appels partent directement du navigateur.

## 6. Approches envisagées

| Approche | Avantages | Inconvénients | Décision |
|---|---|---|---|
| **A. Application web moderne, portée et piano dessinés sur mesure** | Contrôle total du rendu et des animations (statique, défilant, flash), interface entièrement personnalisable, fluidité | Plus de travail pour une gravure complexe (non nécessaire ici) | **Choisie par l'utilisateur** |
| B. Application web avec un moteur de partition existant | Gravure très fidèle, rapide pour des mesures complètes | Pensé pour des partitions fixes ; défilement et flash difficiles à rendre fluides, apparence peu personnalisable | Écartée (pourra servir ponctuellement plus tard si un cours en a besoin) |
| Application mobile native | — | Contraire au choix d'une application navigateur | Écartée |
| Page HTML sans outillage | Simple au départ | Ingérable avec autant d'exercices et de réglages | Écartée |

Pour l'assistant Claude, deux options ont été présentées : la clé de l'utilisateur dans le navigateur, ou la clé du propriétaire cachée sur un petit serveur. **L'utilisateur a choisi sa propre clé dans le navigateur**, puisque l'application est pour lui seul.

## 7. Ce qui a été décidé avec l'utilisateur

### 7.1 Exercice de lecture au piano

- Une note (ou une suite de notes) s'affiche sur une portée, et l'utilisateur la joue sur le piano.
- **Chronomètre.**
- **Trois modes d'affichage :**
  - **Statique** : la note reste jusqu'à ce qu'elle soit jouée.
  - **Défilant** : les notes défilent de droite à gauche et doivent être jouées avant de sortir.
  - **Flash** : la note apparaît puis disparaît rapidement.
- **Tout est réglable**, notamment :
  - le niveau ;
  - le nombre d'octaves et la plage de notes ;
  - le nombre de notes par exercice ;
  - **la largeur du piano**, d'une octave jusqu'à plusieurs octaves.
- Saisie : souris ou tactile sur le piano virtuel, et **clavier MIDI connecté**.

### 7.2 Cours de théorie

- Chaque cours est **relié au piano** : les acquis s'exercent sur le piano virtuel ou connecté.
- Le ton est **simple, ludique, attrayant et enrichissant**.
- Il y a **beaucoup d'exercices**, de niveaux variés.
- Une rubrique **« En savoir plus »** donne des anecdotes et de l'histoire.

### 7.3 Assistant Claude

- Il sert à approfondir une notion à la demande, depuis un cours ou un exercice.

### 7.4 Général

- L'application est pour l'usage personnel de l'utilisateur.
- Elle est entièrement en français.
- La progression est enregistrée dans le navigateur.

## 8. Propositions de conception (choix de Claude, validés en conversation ou à valider)

### 8.1 Programme de théorie (proposé, présenté à l'utilisateur)

- **Niveau 1 – Les bases :**
  - portée, clés de sol et de fa, nom des notes ;
  - lignes supplémentaires, octaves ;
  - figures de notes et de silences.
- **Niveau 2 – Altérations et rythme :**
  - dièse, bémol, bécarre ;
  - tons et demi-tons ;
  - mesures simples (2/4, 3/4, 4/4), point, liaison.
- **Niveau 3 – Intervalles et gammes :**
  - intervalles (nom et qualité) ;
  - gamme majeure, gammes mineures (naturelle, harmonique, mélodique) ;
  - armures, ordre des dièses et des bémols.
- **Niveau 4 – Tonalités et accords :**
  - les 24 tonalités, tons relatifs ;
  - accords de trois sons et leurs renversements ;
  - degrés.
- **Niveau 5 – Avancé :**
  - clés d'ut (3e et 4e ligne) ;
  - accords de septième ;
  - mesures composées ;
  - transposition.

### 8.2 Structure d'un cours

1. **Écrans courts** d'explication (une idée par écran), avec illustration animée sur la portée et le piano, et un bouton « Écouter ».
2. **« À toi de jouer »** : mini-défis au piano intégrés à la leçon.
3. **Série d'exercices** de la notion (voir 8.3), notée de 1 à 3 étoiles.
4. **« En savoir plus »** : 1 à 3 anecdotes historiques ou culturelles exactes.
5. Le bouton **« Approfondir avec Claude »** est disponible à tout moment.

### 8.3 Types d'exercices

- **Jouer** : une note, un intervalle, une gamme ou un accord sur le piano (virtuel ou MIDI).
- **Nommer** : une note, une armure, un intervalle ou un accord affiché (choix parmi plusieurs réponses, ou saisie).
- **Construire** : gamme ou accord sur le piano à partir d'une consigne (« Construis Ré mineur harmonique »).
- **Identifier** : figures rythmiques, mesures, tonalités.

Les exercices sont **générés par programme** à partir de paramètres (notion, plage, difficulté), ce qui donne une variété quasi illimitée. Le contenu rédigé (textes des cours, anecdotes) est stocké sous forme de données séparées du code.

### 8.4 Retour visuel au piano

- La touche jouée devient verte si elle est juste, rouge si elle est fausse.
- Après une erreur, la bonne touche est indiquée.
- Option d'affichage du nom des notes sur les touches (aide, désactivable).

### 8.5 Progression et statistiques

Enregistré localement :
- les leçons terminées et les étoiles ;
- les records par configuration d'exercice ;
- l'historique des séances ;
- le temps de réaction moyen et le taux de réussite **par note**.

Une **« révision ciblée »** propose les notes ou notions les plus souvent ratées.

Toutes les leçons sont accessibles librement. Un ordre conseillé et la progression sont affichés, mais rien n'est verrouillé : il n'y a qu'un utilisateur.

Un export et un import de la progression (fichier) sont prévus, pour ne pas la perdre si le navigateur est vidé.

### 8.6 Conventions musicales

- **Numérotation des octaves française** : le Do central (261,6 Hz) est **Do3**. Le piano va de La-1 à Do7.
- Clés gérées :
  - en exercices de lecture : sol, fa 4e ligne, **grand système** (sol + fa) ;
  - au niveau 5 : ut 3e et ut 4e ligne.
- Les altérations sont activables dans les exercices de lecture (dièses, bémols, et enharmonies acceptées ou non).

### 8.7 Saisie

Trois façons de jouer :
- souris ou tactile sur le piano virtuel ;
- **clavier MIDI USB** ;
- **clavier d'ordinateur** (rangée de touches → une octave, avec décalage d'octave).

## 9. Choix techniques (laissés à Claude par l'utilisateur)

### 9.1 Base de l'application

- **TypeScript + React + Vite**, application monopage.
- **Rendu de la portée et du piano en SVG**, dessiné sur mesure.
- Animations du mode défilant cadencées par `requestAnimationFrame`.

### 9.2 Son et saisie

- Échantillons réels de piano (type Salamander Grand Piano), joués via Web Audio, par exemple avec l'échantillonneur de Tone.js.
- Les échantillons sont **embarqués avec l'application** pour qu'elle fonctionne sans dépendre d'un site tiers.
- Web MIDI API pour le clavier connecté. Safari ne la prend pas en charge : un message l'explique.

### 9.3 Stockage

- `localStorage` pour les réglages.
- IndexedDB pour l'historique et les statistiques.

### 9.4 Assistant Claude

- SDK officiel `@anthropic-ai/sdk`, utilisé dans le navigateur, avec la clé saisie par l'utilisateur.
- Modèle `claude-opus-5-5`, effort `low` ou `medium`.
- Réponses **en flux** (le texte s'affiche au fur et à mesure).
- Repli automatique côté serveur en cas de refus (`fallbacks: "default"`).
- Le prompt système contient :
  - la leçon en cours et son contenu ;
  - le niveau de l'utilisateur ;
  - la consigne de répondre en français, simplement, en notation française et avec la numérotation d'octaves française.
- La conversation est conservée le temps de la session de la leçon.
- Si aucune clé n'est configurée, le bouton explique comment en ajouter une.

### 9.5 Qualité et interface

- **Tests automatisés** du moteur de théorie : intervalles, gammes, armures, accords, enharmonies, correction des réponses. C'est là que se jouent les erreurs de théorie.
- Interface soignée, avec **thème clair et sombre**.
- Typographie et pictogrammes musicaux nets (police musicale libre de type Bravura / SMuFL).
- Mise en page adaptée à l'ordinateur et à la tablette.

### 9.6 Hébergement (décidé par l'utilisateur)

- **GitHub Pages**, dans un dépôt GitHub au nom de l'utilisateur. L'application est publiée en HTTPS, ce qui est nécessaire pour Web MIDI et IndexedDB. Elle s'ouvre depuis l'ordinateur et la tablette.
- Déploiement automatique à chaque envoi sur la branche principale (GitHub Actions).
- Choix de Claude : un service worker met l'application et les échantillons de piano en cache, pour qu'elle reste utilisable hors connexion une fois chargée. L'assistant Claude, lui, demande une connexion.

## 9 bis. Précisions apportées après relecture (choix de Claude, modifiables)

1. **Octave exacte ou nom seul.** C'est un réglage : « octave exacte » (par défaut) ou « nom de la note seulement ».
   - Quand le piano affiché est plus étroit que la plage de l'exercice, il **se décale automatiquement** sur l'octave de la note demandée, avec une transition douce. Il garde aussi des boutons « octave − / + ».
   - Les statistiques sont tenues **par hauteur exacte** (ex. Ré4), puis regroupées par nom de note à l'affichage.
2. **Portée du programme en v1.** Les 5 niveaux sont visés. Ils sont livrés dans l'ordre (le niveau 1 d'abord, complet), chaque niveau étant utilisable dès qu'il est fini.
3. **Enharmonies et altérations.**
   - Au piano, la touche jouée fait foi : Do♯ et Ré♭ sont la même réponse.
   - Le réglage « enharmonies » détermine seulement les **graphies que le générateur peut afficher** :
     - simples (♯, ♭) ;
     - rares (Mi♯, Si♯, Fa♭, Do♭) ;
     - doubles altérations.
   - Dans les exercices « Nommer », l'orthographe exacte est exigée.
   - En lecture, les altérations sont écrites devant la note par défaut. Une option « avec armure » génère des notes dans une tonalité.
4. **Notes simultanées.**
   - Les exercices de lecture présentent une note à la fois, y compris en grand système.
   - Les accords joués ensemble (détection d'un appui simultané dans une fenêtre d'environ 150 ms) servent aux exercices « Construire » des cours. Ils sont aussi proposés en lecture comme mode avancé « accords » au niveau 4.
5. **Le « niveau » de l'exercice de lecture** est un préréglage qui regroupe : clé(s), plage, altérations, vitesse (défilant) et durée (flash). Chaque élément reste modifiable ensuite. Un record est enregistré par combinaison complète de réglages.
6. **Exactitude de l'assistant Claude.**
   - Pas de vérification automatique.
   - Le prompt système insiste sur l'exactitude et la notation française.
   - Une mention discrète rappelle que l'assistant peut se tromper.
   - Le contenu des cours, lui, est vérifié par les tests du moteur de théorie.

## 10. Laissé au constructeur

- L'identité visuelle précise (palette, typographie d'interface), dans l'esprit « très soigné, ludique, attrayant ».
- La découpe exacte des écrans de chaque leçon et la rédaction des textes, dans le respect du programme ci-dessus.
- Le choix précis des anecdotes « En savoir plus », à condition qu'elles soient exactes et sourcées dans le contenu (sources non affichées obligatoirement).
- Les valeurs par défaut des réglages et les barèmes d'étoiles.
- La conception des badges.
- L'ordre de construction. Une suggestion :
  1. piano et son ;
  2. exercice de lecture avec ses trois modes ;
  3. progression ;
  4. cours niveau 1 ;
  5. assistant Claude ;
  6. niveaux suivants.
