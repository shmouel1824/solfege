# Rubrique « Morceaux » — Étape 1 : la réserve, la partition, l'écoute

## Intention
Sirius veut passer de la lecture de notes isolées à de **vrais morceaux**, du plus simple au plus complexe.
Pour chaque morceau : la **partition**, de quoi **l'entendre avant de le jouer** (pour en saisir le rythme), puis — étape 2 — le **jouer dans l'application** au clavier d'ordinateur ou sur son arrangeur (MIDI), avec correction.

Le projet est découpé en trois étapes, chacune publiée dès qu'elle est prête :
1. **(ce document)** la rubrique, la réserve de départ, la partition, l'écoute, la vidéo ;
2. jouer le morceau avec correction ; filtrer la réserve par zone de notes et longueur ; changer d'octave ; extrait des N premières notes ;
3. générateur de mélodies d'exercice (sans IA), « Garder dans ma réserve » ; mise à jour du mode d'emploi.

## Décidé avec Sirius
- **Une réserve** de morceaux enregistrée dans l'application, **pas d'IA en direct**. Les morceaux sont écrits par Claude dans la conversation, à la demande de Sirius, vérifiés, puis publiés.
- **Deux versions par morceau**, au choix de l'élève : **Clé de sol** (mélodie seule, main droite) ou **Sol + fa** (mélodie + accompagnement simple à la main gauche).
- **Une vidéo YouTube** par morceau pour l'entendre, plus une **écoute dans l'application**.
- Morceaux classés **du plus simple au plus complexe**.

## Règles pour la réserve
- **Uniquement des œuvres libres de droits** : mélodies traditionnelles, ou compositeurs morts depuis plus de 70 ans. Les partitions sont **écrites par Claude** à partir de la mélodie originale, jamais recopiées d'une édition moderne.
- **Chaque mélodie est vérifiée** contre une source publique (partition du domaine public ou référence reconnue) ; la source est notée dans le morceau.
- Les **accompagnements de main gauche** sont des arrangements simples écrits par Claude, signalés comme tels (« accompagnement simplifié »).
- **Chaque lien YouTube est vérifié** (la vidéo existe et joue bien ce morceau, de préférence au piano).
- Un test automatique contrôle chaque morceau : notes valides, **chaque mesure complète** selon la signature rythmique, deux versions présentes, niveau de 1 à 5.

## Les niveaux
| Niveau | Contenu |
|---|---|
| 1 | 5 à 6 notes, main droite, noires et blanches |
| 2 | Une octave, premières croches et notes pointées |
| 3 | Plus d'une octave, rythmes plus variés |
| 4 | Doigtés, nuances, rythmes pointés, plus longs |
| 5 | Pièces complètes |

## Réserve de départ (étape 1) — environ 10 morceaux
Niveau 1 : *Au clair de la lune* (trad.), *Frère Jacques* (trad.), *Ode à la joie* (Beethoven, thème).
Niveau 2 : *Ah ! vous dirai-je maman* (trad.), *Sur le pont d'Avignon* (trad.), *À la claire fontaine* (trad.), *Berceuse* (Brahms, thème).
Niveau 3 : *Menuet en sol* (Petzold, longtemps attribué à Bach), *Lettre à Élise* (Beethoven, thème du début).
La liste exacte peut bouger d'un morceau si une vérification échoue (droits, source ou vidéo) ; Claude le signale.

## Ce que voit l'élève
**Page « Morceaux »** (nouvel onglet du menu) : les morceaux groupés par niveau, en cartes : titre, compositeur ou « traditionnel », niveau, signature rythmique, nombre de mesures.

**Page d'un morceau** :
- en-tête : titre, compositeur, époque, une phrase de présentation ;
- choix **Clé de sol** / **Sol + fa** (retenu pour les autres morceaux) ;
- **la partition** sur plusieurs lignes (environ 4 mesures par ligne), avec signature rythmique, barres de mesure, liaisons. Demande de Sirius : **claire, assez grande, et qui défile si besoin** — les lignes occupent toute la largeur de la page avec des notes bien espacées ; si le morceau dépasse l'écran, on fait défiler la page, et **pendant l'écoute la page suit automatiquement la ligne jouée** ;
- **🔊 Écouter** / **⏹ Arrêter**, avec un curseur de **tempo** (de 50 % à 120 %) ; pendant l'écoute, la note jouée **s'allume** sur la partition (en sol + fa, les deux mains sonnent ensemble) ;
- **la vidéo** : un lien « Écouter sur YouTube », et un bouton qui affiche la vidéo dans la page (chargée seulement sur demande) ;
- la source de la mélodie et la mention « accompagnement simplifié » le cas échéant.

## Choix de Claude (modifiables)
- **Pas d'armure** à l'étape 1 : les morceaux sont choisis en do majeur ou écrits avec leurs altérations sur chaque note (ex. Fa♯ du Menuet). Les armures pourront venir plus tard.
- En **sol + fa**, chaque note dit sur quelle portée elle va (main droite en haut, main gauche en bas), au lieu du partage automatique à Do3.
- Format d'écriture compact dans le code (ex. `Do3:noire Ré3:croche | …`), lisible et facile à étendre.
- L'écoute utilise le son de piano déjà présent ; elle fonctionne hors ligne. La vidéo, elle, demande Internet.

## Approches envisagées
- **Retenue :** étendre la portée existante (durées, barres, liaisons, grand système déjà gérés) et écrire les morceaux dans un format compact maison, vérifié par des tests.
- Écartée : une bibliothèque externe de partitions (abcjs, OpenSheetMusicDisplay). Elle dessinerait bien, mais avec un autre style, et l'étape 2 (jouer avec correction) demande de piloter chaque note nous-mêmes.

## Hors étape 1
Jouer avec correction, filtres, octave, extraits (étape 2) ; générateur et réserve personnelle (étape 3) ; armures ; nuances et doigtés affichés.
