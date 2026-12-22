import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export interface AideSection {
  id: string;
  icone: string;
  titre: string;
  resume: string;
  contenu: ReactNode;
}

const K = ({ children }: { children: ReactNode }) => <kbd>{children}</kbd>;
const Astuce = ({ children }: { children: ReactNode }) => <p className="aide-astuce">💡 {children}</p>;
const Attention = ({ children }: { children: ReactNode }) => <p className="aide-attention">⚠️ {children}</p>;

export const SECTIONS: AideSection[] = [
  {
    id: 'premiers-pas',
    icone: '🧭',
    titre: 'Premiers pas',
    resume: 'Ce que fait l’application, comment elle est organisée, et comment démarrer en trois minutes.',
    contenu: (
      <>
        <h2>À quoi sert l’application</h2>
        <p>
          Solfège vous apprend à <strong>lire les notes</strong> sur la portée et à les retrouver sur le piano, sur toute l’étendue du clavier,
          et vous enseigne la <strong>théorie musicale</strong> leçon par leçon. Tout est en français, avec les noms Do, Ré, Mi, Fa, Sol, La, Si.
        </p>
        <h2>Astuces et conseils</h2>
        <p>
          Chaque jour, l’Accueil propose une <strong>💡 astuce du jour</strong> (« Une autre astuce » en montre d’autres). Dans chaque rubrique, un encadré doré
          donne un <strong>conseil</strong> adapté (la flèche › en propose un autre). À la première visite d’une rubrique, un encadré <strong>👋 Pour bien démarrer</strong>
          résume l’essentiel en trois lignes ; il disparaît après « J’ai compris ». Après chaque partie d’un morceau, le résultat indique les <strong>mesures où se
          trouvent les fautes</strong> et le <strong>prochain pas</strong> conseillé.
        </p>
        <h2>Les rubriques</h2>
        <p>Le menu en haut de chaque page donne accès à :</p>
        <ul>
          <li><strong>Accueil</strong> : la page d’entrée, avec des raccourcis vers les rubriques principales.</li>
          <li><strong>Lecture de notes</strong> : l’exercice principal. Une note s’affiche, vous la jouez au piano le plus vite possible. Voir <Link to="/aide/reglages">Préparer un exercice</Link>.</li>
          <li><strong>Oreille musicale</strong> : reconnaître les notes à leur son, avec un Do de référence et un parcours guidé. Voir <Link to="/aide/oreille">L’Oreille musicale</Link>.</li>
          <li><strong>Cours</strong> : la théorie du solfège en leçons courtes, toujours pratiquées au piano. Voir <Link to="/aide/cours">Les cours de théorie</Link>.</li>
          <li><strong>Morceaux</strong> : de vrais morceaux, avec leur partition et leur écoute. Voir <Link to="/aide/morceaux">Les morceaux</Link>.</li>
          <li><strong>Statistiques</strong> : vos records, vos séances, la carte des notes ratées et la sauvegarde. Voir <Link to="/aide/statistiques">Statistiques et sauvegarde</Link>.</li>
          <li><strong>Mode d’emploi</strong> : ce guide.</li>
          <li><strong>À propos</strong> : la notation, les claviers acceptés et les crédits.</li>
          <li><strong>⚙ Réglages</strong> : la couleur de la note active (rouge par défaut) et sa bande verticale, les couleurs des notes justes et fausses, la taille de la partition des morceaux, le nom des notes sous la portée et le thème clair ou sombre.</li>
        </ul>
        <h2>Démarrer en trois minutes</h2>
        <ol>
          <li>Ouvrez <strong>Lecture de notes</strong>.</li>
          <li>Cliquez sur le niveau <strong>Niveau 1 · Premiers pas</strong> : sept notes, de Do3 à Sol3, en clé de sol.</li>
          <li>Cliquez sur <strong>Commencer ▶</strong>, puis sur <strong>Démarrer ▶</strong> (ou appuyez sur <K>Entrée</K>).</li>
          <li>Une note orange apparaît : jouez-la au piano affiché en bas, à la souris, au doigt ou au clavier.</li>
          <li>À la fin, l’écran de résultats vous propose d’<strong>ajouter une note</strong> si vous avez atteint 90 %.</li>
        </ol>
        <h2>La notation des octaves</h2>
        <p>
          L’application suit la <strong>numérotation française</strong> : le Do central du piano s’appelle <strong>Do3</strong>
          (il s’appelle C4 dans la notation anglo-saxonne). Le piano va de <strong>La-1</strong> (la touche la plus grave) à <strong>Do7</strong> (la plus aiguë).
          Le chiffre change à chaque Do : Si2 est juste en dessous de Do3.
        </p>
        <h2>Le thème clair ou sombre</h2>
        <p>
          Le bouton <strong>Thème</strong>, en haut à droite, passe de <em>auto</em> (comme votre ordinateur) à <em>clair</em>, puis à <em>sombre</em>.
          Le choix est retenu.
        </p>
        <h2>Où est enregistrée ma progression ?</h2>
        <p>
          Dans <strong>ce navigateur, sur cet appareil</strong> : rien n’est envoyé sur Internet. Si vous changez d’ordinateur ou videz les données du navigateur,
          la progression ne suit pas. Pensez à l’<Link to="/aide/statistiques">exporter</Link> de temps en temps.
        </p>
        <Astuce>L’application peut s’installer comme une application (menu du navigateur → « Installer ») et fonctionne ensuite même sans connexion.</Astuce>
      </>
    ),
  },
  {
    id: 'jouer',
    icone: '🎹',
    titre: 'Jouer les notes',
    resume: 'Souris, écran tactile, clavier d’ordinateur ou clavier MIDI : les quatre façons de répondre.',
    contenu: (
      <>
        <p>Partout où un piano est affiché, vous pouvez répondre de quatre façons, et les mélanger librement.</p>
        <h2>1. À la souris</h2>
        <p>Cliquez sur la touche. Le son du piano se fait entendre et la touche s’enfonce.</p>
        <h2>2. Au doigt (tablette, téléphone)</h2>
        <p>Touchez la touche. Vous pouvez poser plusieurs doigts à la fois (utile pour les accords des cours).</p>
        <h2>3. Au clavier d’ordinateur</h2>
        <p>Les touches sont reconnues par leur <strong>place</strong> sur le clavier. Sur un clavier français AZERTY :</p>
        <table className="aide-table">
          <thead><tr><th>Rangée</th><th>Touches</th><th>Notes jouées</th></tr></thead>
          <tbody>
            <tr><td>Touches blanches</td><td><K>Q</K> <K>S</K> <K>D</K> <K>F</K> <K>G</K> <K>H</K> <K>J</K> <K>K</K> <K>L</K> <K>M</K></td><td>Do Ré Mi Fa Sol La Si Do Ré Mi</td></tr>
            <tr><td>Touches noires</td><td><K>Z</K> <K>E</K> · <K>T</K> <K>Y</K> <K>U</K> · <K>O</K> <K>P</K></td><td>Do♯ Ré♯ · Fa♯ Sol♯ La♯ · Do♯ Ré♯</td></tr>
            <tr><td>Changer d’octave</td><td><K>←</K> <K>→</K></td><td>une octave plus bas / plus haut</td></tr>
          </tbody>
        </table>
        <p>
          La ligne d’aide sous le piano indique toujours quelle note joue la touche <K>Q</K> (par exemple « Q = Do3 »).
          Pendant la lecture de notes, le clavier suit automatiquement le premier Do visible du piano affiché.
        </p>
        <h2>4. Avec un clavier MIDI</h2>
        <p>
          Branchez un clavier MIDI en USB : il est reconnu automatiquement dans <strong>Chrome, Edge et Firefox</strong>, même branché en cours d’exercice.
          La ligne sous le piano indique « Clavier MIDI prêt ». <strong>Safari ne prend pas en charge le MIDI</strong> : utilisez alors un autre navigateur.
        </p>
        <h2>Ce que vous voyez sur le piano</h2>
        <ul>
          <li><span className="aide-pastille aide-pastille--ok" /> <strong>Vert</strong> : bonne réponse.</li>
          <li><span className="aide-pastille aide-pastille--err" /> <strong>Rouge</strong> : mauvaise touche ; la bonne touche s’allume alors en <span className="aide-pastille aide-pastille--hint" /> <strong>jaune</strong> pour vous montrer où elle était.</li>
          <li>Les flèches <strong>‹ ›</strong> de chaque côté du piano le décalent d’une octave.</li>
        </ul>
        <Astuce>Le son ne démarre qu’après votre premier clic ou votre première touche : c’est une règle des navigateurs, pas une panne.</Astuce>
      </>
    ),
  },
  {
    id: 'reglages',
    icone: '⚙️',
    titre: 'Préparer un exercice',
    resume: 'Tous les réglages de l’écran « Lecture de notes » : niveaux, notes, mode, piano.',
    contenu: (
      <>
        <p>L’écran <strong>Lecture de notes</strong> prépare la séance. Tous vos choix sont <strong>retenus</strong> pour la fois suivante.</p>
        <h2>Les niveaux prêts à l’emploi</h2>
        <p>Un clic sur un niveau remplit les réglages des notes pour vous :</p>
        <table className="aide-table">
          <thead><tr><th>Niveau</th><th>Clé</th><th>Notes</th><th>Altérations</th></tr></thead>
          <tbody>
            <tr><td>1 · Premiers pas</td><td>Sol</td><td>Do3 à Sol3</td><td>Aucune</td></tr>
            <tr><td>2 · Clé de sol</td><td>Sol</td><td>Do3 à La4</td><td>Aucune</td></tr>
            <tr><td>3 · Clé de fa</td><td>Fa</td><td>Mi1 à Do3</td><td>Aucune</td></tr>
            <tr><td>4 · Grand système</td><td>Sol + fa</td><td>Do1 à Do5</td><td>Dièses et bémols</td></tr>
            <tr><td>5 · Virtuose</td><td>Sol + fa</td><td>Tout le piano (La-1 à Do7)</td><td>Avec Mi♯, Si♯, Fa♭, Do♭ — en mode défilant, vitesse 90</td></tr>
          </tbody>
        </table>
        <h2>Le bloc « Notes »</h2>
        <ul>
          <li><strong>Clé</strong> : clé de sol, clé de fa, clé d’ut 3e ligne, clé d’ut 4e ligne, ou grand système (deux portées, sol et fa, comme au piano).</li>
          <li><strong>Choisir les notes sur la portée</strong> : toutes les notes possibles sont dessinées sur les deux portées (fa en bas, sol en haut). Cliquez sur la note de départ, puis sur la note d’arrivée : les notes entre les deux deviennent brunes et seront travaillées. Chaque clic fait entendre la note, et son nom s’affiche au survol. Si vous cliquez sur les deux notes dans la même portée, la clé devient « Clé de sol » ou « Clé de fa » ; sur les deux portées, « Grand système ». Avec des altérations, les notes altérées (Fa♯, Si♭…) apparaissent aussi. Le même choix existe pendant la séance, dans ⚙ Réglages.</li>
          <li><strong>De / À</strong> : la note la plus grave et la plus aiguë qui peuvent apparaître. Si « De » est au-dessus de « À », un message l’indique et le bouton Commencer reste grisé.</li>
          <li><strong>Altérations</strong> :
            <ul>
              <li><em>Aucune</em> : seulement les touches blanches ;</li>
              <li><em>Dièses et bémols</em> : les touches noires aussi, écrites avec ♯ ou ♭ ;</li>
              <li><em>Avec Mi♯, Si♯, Fa♭, Do♭</em> : en plus, ces écritures plus rares d’une touche blanche ;</li>
              <li><em>Avec doubles altérations</em> : en plus, les doubles dièses 𝄪 et doubles bémols 𝄫.</li>
            </ul>
          </li>
          <li><strong>Octave exacte</strong> : cochée, il faut jouer la note à la bonne hauteur (le Do3 et non un autre Do). Décochée, le bon nom de note suffit, à n’importe quelle octave.</li>
        </ul>
        <h2>Le bloc « Exercice »</h2>
        <ul>
          <li><strong>Mode</strong> : statique, défilant ou flash. Chacun est expliqué en détail dans <Link to="/aide/modes">Les trois modes</Link>.</li>
          <li><strong>Vitesse de défilement</strong> (mode défilant, de 20 à 200) et ses trois options : <em>Attendre ma note</em>, <em>Vitesse adaptative</em>, <em>Notes à venir en gris</em>.</li>
          <li><strong>Durée d’affichage</strong> (mode flash, de 0,2 à 3 secondes) : combien de temps la note reste visible.</li>
          <li><strong>Nombre de notes</strong> : de 5 à 200 par séance.</li>
          <li><strong>Chronomètre</strong> : affiche le temps écoulé pendant la séance.</li>
        </ul>
        <h2>Le bloc « Piano »</h2>
        <ul>
          <li><strong>Largeur du piano</strong> : de 1 à 7 octaves, ou le clavier complet de 88 touches. Avec une largeur réduite, le piano se déplace tout seul pour montrer la note demandée.</li>
          <li><strong>Afficher le nom des notes sur les touches</strong> : une aide pour débuter, à retirer dès que possible.</li>
        </ul>
        <h2>Les deux boutons de départ</h2>
        <ul>
          <li><strong>Commencer ▶</strong> : lance la séance avec ces réglages.</li>
          <li><strong>🎯 Révision ciblée</strong> : même séance, mais les notes que vous ratez le plus souvent reviennent beaucoup plus souvent. Le bouton est grisé tant que vous n’avez aucune statistique sur les notes choisies.</li>
        </ul>
        <Astuce>Tous ces réglages peuvent aussi être changés pendant la séance, avec le bouton ⚙ Réglages (voir <Link to="/aide/seance">Pendant la séance</Link>).</Astuce>
      </>
    ),
  },
  {
    id: 'modes',
    icone: '🎼',
    titre: 'Les trois modes',
    resume: 'Statique, défilant et flash : comment chacun fonctionne, et à quoi il entraîne.',
    contenu: (
      <>
        <h2>Statique — pour apprendre</h2>
        <p>
          Une seule note est affichée. Elle <strong>reste à l’écran jusqu’à ce que vous la jouiez</strong> : rien ne presse.
          Une erreur est comptée, la bonne touche s’allume en jaune, et la même note attend toujours. Dès que vous la jouez juste, la suivante apparaît.
        </p>
        <p><em>Idéal pour</em> : découvrir de nouvelles notes, travailler la justesse sans stress.</p>

        <h2>Défilant — pour lire en continu</h2>
        <p>
          Les notes arrivent par la droite et glissent vers la clé, comme sur un tapis roulant. La note à jouer est en <strong>orange</strong> ;
          jouez-la avant qu’elle n’atteigne la clé, sinon elle est comptée <strong>manquée</strong> (en rouge).
          Les notes jouées justes passent en <strong>vert</strong> et continuent leur chemin.
        </p>
        <p>
          La <strong>vitesse</strong> règle le rythme : à la vitesse 90, une nouvelle note arrive environ toutes les 1,8 seconde, soit à peu près 34 notes par minute.
          Ce rythme est <strong>fixe</strong> : si vous jouez moins vite que lui, les notes s’accumulent devant vous et donnent l’impression que tout s’emballe.
          Trois options règlent ce problème :
        </p>
        <ul>
          <li><strong>Attendre ma note</strong> : quand la note à jouer approche de la clé, le défilement ralentit puis s’arrête juste devant, et repart dès que vous la jouez. Plus aucune note n’est manquée.</li>
          <li><strong>Vitesse adaptative</strong> : la vitesse choisie n’est que la vitesse de départ. Elle baisse quand vous vous trompez, ratez une note ou jouez tard, et remonte quand vous jouez tôt (entre la moitié et une fois et demie la vitesse de départ). Le bandeau affiche la vitesse du moment, par exemple « vitesse 90 → 72 ».</li>
          <li><strong>Notes à venir en gris</strong> : les notes qui attendent leur tour sont pâles ; seules la note à jouer et les notes déjà jouées sont bien visibles.</li>
        </ul>
        <p><em>Idéal pour</em> : lire plusieurs notes à l’avance, comme sur une partition.</p>

        <h2>Flash — pour lire vite</h2>
        <p>
          La note apparaît <strong>un court instant</strong> (la « durée d’affichage » choisie), puis disparaît. Vous devez la jouer de mémoire.
          Si elle est passée trop vite, le bouton <strong>👁 Montre-moi la note</strong> (ou la touche <K>V</K>) la réaffiche pendant la même durée,
          mais <strong>chaque aide compte une erreur</strong>. Le compteur « Aides » indique combien vous en avez demandé.
        </p>
        <p><em>Idéal pour</em> : reconnaître une note d’un seul coup d’œil.</p>
        <Astuce>Une bonne progression : apprendre une zone en statique, la consolider en défilant avec « Attendre ma note », puis accélérer en flash.</Astuce>
      </>
    ),
  },
  {
    id: 'seance',
    icone: '▶️',
    titre: 'Pendant la séance',
    resume: 'Compteurs, pause, recommencer, réglages en cours de route et aides.',
    contenu: (
      <>
        <h2>Ce qui est affiché</h2>
        <ul>
          <li><strong>Progression</strong> : notes terminées sur le total (par exemple 12 / 20), et la barre orange en dessous.</li>
          <li><strong>Justes</strong> et <strong>Erreurs</strong> : les erreurs regroupent les mauvaises touches, les notes manquées (défilant) et les aides (flash).</li>
          <li><strong>Aides</strong> (mode flash) et <strong>Temps</strong> (si le chronomètre est activé).</li>
          <li><strong>Le bandeau</strong> sous les compteurs résume les réglages en cours, par exemple « Défilant · vitesse 90 · 20 notes · Do3–Sol3 · Clé de sol ».</li>
        </ul>
        <h2>Démarrer</h2>
        <p>Rien ne bouge avant que vous cliquiez sur <strong>Démarrer ▶</strong> ou appuyiez sur <K>Entrée</K> (ou la barre d’espace).</p>
        <h2>Pause</h2>
        <p>
          Le bouton <strong>Pause</strong> ou la touche <K>Échap</K> arrête le temps et le défilement ; <strong>Reprendre</strong>, <K>Échap</K> ou une touche du piano relance.
          La séance se met aussi en pause toute seule si vous changez d’onglet.
        </p>
        <h2>Recommencer</h2>
        <p>
          <strong>↺ Recommencer</strong> (en haut, sur l’écran de pause, ou touche <K>R</K>) remet tout à zéro : progression, justes, erreurs.
          Les réglages restent les mêmes, avec une nouvelle suite de notes, et le bouton Démarrer réapparaît pour vous laisser vous concentrer.
          La séance abandonnée <strong>n’est pas enregistrée</strong> dans les statistiques.
        </p>
        <h2>Changer les réglages sans quitter</h2>
        <p>
          <strong>⚙ Réglages</strong> (ou la touche <K>C</K>) ouvre un panneau à droite et met la séance en pause.
          Pour le fermer : le <strong>✕</strong>, un <strong>clic n’importe où en dehors</strong>, la touche <K>Échap</K> ou <K>C</K> ; la séance reprend.
        </p>
        <ul>
          <li><strong>Pendant la séance</strong> — vitesse, options du défilant, durée du flash, nombre de notes, chronomètre, noms sur les touches, largeur du piano :
            appliqués <strong>tout de suite</strong>, la séance continue avec ses compteurs. Le nombre de notes ne peut pas descendre sous les notes déjà apparues.</li>
          <li><strong>Notes et mode</strong> — mode, clé, De/À, altérations, octave exacte : ils <strong>relancent la séance</strong> depuis le début.</li>
        </ul>
        <Attention>
          Changer en cours de séance la vitesse, la durée du flash, le nombre de notes, « Attendre ma note » ou la vitesse adaptative rend la séance non comparable :
          elle compte dans vos statistiques mais <strong>ne peut pas être un record</strong>. Le bandeau l’indique (« réglages modifiés : pas de record »).
          Les changer avant d’avoir cliqué sur Démarrer ne pose aucun problème.
        </Attention>
        <h2>Quitter</h2>
        <p><strong>Quitter</strong> revient à l’écran des réglages sans rien enregistrer.</p>
        <p>La liste complète des touches est dans <Link to="/aide/raccourcis">Raccourcis clavier</Link>.</p>
      </>
    ),
  },
  {
    id: 'resultats',
    icone: '⭐',
    titre: 'Résultats et progression',
    resume: 'Lire l’écran de résultats, gagner des étoiles, et avancer note par note.',
    contenu: (
      <>
        <h2>Les chiffres</h2>
        <ul>
          <li><strong>Précision</strong> : les notes justes divisées par toutes les tentatives (justes + erreurs + manquées).</li>
          <li><strong>Temps de réaction moyen</strong> : le temps entre l’apparition de la note à jouer et votre bonne réponse.</li>
          <li><strong>Notes par minute</strong> et <strong>Durée</strong> de la séance.</li>
          <li>Le détail : justes, erreurs, manquées, et en mode flash le nombre d’aides demandées.</li>
        </ul>
        <h2>Les étoiles</h2>
        <table className="aide-table">
          <thead><tr><th>Précision</th><th>Étoiles</th><th>Message</th></tr></thead>
          <tbody>
            <tr><td>95 % et plus</td><td>★★★</td><td>Magnifique !</td></tr>
            <tr><td>80 % et plus</td><td>★★</td><td>Très bien !</td></tr>
            <tr><td>60 % et plus</td><td>★</td><td>Bon travail !</td></tr>
            <tr><td>moins de 60 %</td><td>—</td><td>Continuez, ça vient !</td></tr>
          </tbody>
        </table>
        <h2>Les records</h2>
        <p>
          Un record se mesure <strong>pour une configuration précise</strong> (mêmes clé, notes, altérations, mode, vitesse, nombre de notes…).
          Une séance est un record si sa précision est la meilleure ; à précision égale, si elle est plus rapide. « 🏆 Nouveau record ! » s’affiche alors.
        </p>
        <h2>Notes à retravailler</h2>
        <p>Les cinq notes sur lesquelles vous vous êtes le plus trompé pendant la séance.</p>
        <h2>Avancer note par note</h2>
        <p>À partir de <strong>90 % de précision</strong>, la carte « Et maintenant ? » propose :</p>
        <ul>
          <li><strong>Ajouter … ↑</strong> : la note juste au-dessus de votre zone (par exemple La3 si vous travaillez Do3–Sol3).</li>
          <li><strong>Ajouter … ↓</strong> : la note juste en dessous (Si2 dans le même exemple).</li>
          <li><strong>Rester sur cette zone</strong> : une nouvelle séance sur la même zone, où les deux dernières notes ajoutées et les notes ratées reviennent plus souvent.</li>
        </ul>
        <p>
          La note ajoutée suit le réglage « Altérations » : sans altérations, on passe à la touche blanche suivante ; avec, au demi-ton suivant (Sol♯3, Si♭2…).
          Une page <strong>Nouvelle note</strong> vous la présente d’abord : sa place sur la portée, sa touche, son son (🔊 Écouter). Dans l’exercice qui suit, elle revient trois fois plus souvent.
          La nouvelle zone est <strong>retenue</strong> pour la prochaine fois. Au bout du piano, le bouton correspondant disparaît.
        </p>
        <p>Sous 90 %, un message vous encourage à atteindre ce seuil.</p>
        <h2>Les deux boutons du bas</h2>
        <ul>
          <li><strong>Recommencer</strong> : la même séance, tout de suite.</li>
          <li><strong>Modifier les réglages</strong> : retour à l’écran Lecture de notes.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'cours',
    icone: '📚',
    titre: 'Les cours de théorie',
    resume: 'Les leçons, leurs écrans et exercices, les étoiles, et le test pour passer le niveau 1.',
    contenu: (
      <>
        <h2>Le programme</h2>
        <table className="aide-table">
          <thead><tr><th>Niveau</th><th>Leçons</th></tr></thead>
          <tbody>
            <tr><td>1 · Les bases</td><td>1.1 La portée et les clés · 1.2 Nommer les notes · 1.3 Les octaves · 1.4 Figures de notes et de silences</td></tr>
            <tr><td>2 · Altérations et rythme</td><td>2.1 Dièse, bémol, bécarre · 2.2 Tons et demi-tons · 2.3 Les mesures simples · 2.4 Point et liaison</td></tr>
            <tr><td>3 · Intervalles et gammes</td><td>3.1 Les intervalles · 3.2 La gamme majeure · 3.3 Armure et tonalité · 3.4 La gamme mineure</td></tr>
            <tr><td>4 · Accords et expression</td><td>4.1 Les accords parfaits · 4.2 Les accords I, IV et V · 4.3 Nuances et tempo · 4.4 Les mesures composées</td></tr>
          </tbody>
        </table>
        <p>Suivez l’ordre conseillé ou choisissez librement une leçon : aucune n’est bloquée.</p>
        <h2>Le déroulement d’une leçon</h2>
        <ol>
          <li><strong>Les écrans d’explication</strong>, un par idée, avec une portée, un piano, parfois un exemple à écouter. Passez de l’un à l’autre avec <strong>← Précédent</strong> / <strong>Suivant →</strong> (ou les flèches du clavier quand l’écran n’a pas de piano). L’application retient l’écran où vous vous êtes arrêté.</li>
          <li><strong>Les petits défis</strong>, glissés entre les explications :
            <ul>
              <li>au piano : jouer <em>une</em> note, une <em>suite</em> de notes dans l’ordre, ou plusieurs notes <em>ensemble</em> (un accord) ;</li>
              <li>ou une question à choix multiple, avec l’explication de la bonne réponse.</li>
            </ul>
          </li>
          <li><strong>La série d’exercices</strong> : une dizaine de questions variées tirées au hasard sur la leçon. Elle donne le score et les étoiles.</li>
        </ol>
        <h2>Étoiles et état des leçons</h2>
        <table className="aide-table">
          <thead><tr><th>Score de la série</th><th>Étoiles</th></tr></thead>
          <tbody>
            <tr><td>90 % et plus</td><td>★★★</td></tr>
            <tr><td>70 % et plus</td><td>★★</td></tr>
            <tr><td>50 % et plus</td><td>★</td></tr>
          </tbody>
        </table>
        <p>
          Chaque carte de leçon affiche son état : <strong>À faire</strong>, <strong>En cours</strong>, <strong>Terminée</strong> (série faite) ou <strong>Acquise</strong> (validée par le test d’entrée).
          Le meilleur score et les étoiles ne baissent jamais : rejouer ne peut que les améliorer.
        </p>
        <h2>Rejouer et approfondir</h2>
        <ul>
          <li><strong>↻ Rejouer la série</strong> (sur la carte d’une leçon terminée, ou à la fin de la série) : une nouvelle série, sans repasser par les explications.</li>
          <li><strong>En savoir plus</strong> : des anecdotes et un peu d’histoire de la musique liées à la leçon, avec leurs sources.</li>
        </ul>
        <h2>Le test d’entrée du niveau 1</h2>
        <p>
          Vous connaissez déjà les bases ? Le bouton <strong>Je connais déjà : passer le test</strong> propose 12 questions sur tout le niveau 1.
          À <strong>80 %</strong> ou plus, les quatre leçons du niveau 1 passent en « Acquise » et vous pouvez commencer le niveau 2.
          Sinon, l’écran indique les leçons à revoir.
        </p>
      </>
    ),
  },
  {
    id: 'morceaux',
    icone: '🎼',
    titre: 'Les morceaux',
    resume: 'La réserve, la version facile, l’écoute, jouer avec correction, Que jouer ?, l’import MIDI, les mélodies d’exercice et « Ma réserve ».',
    contenu: (
      <>
        <p>La rubrique <strong>Morceaux</strong> rassemble de vrais morceaux, classés du plus simple au plus difficile.</p>
        <h2>La réserve</h2>
        <table className="aide-table">
          <thead><tr><th>Niveau</th><th>Ce qu’on y travaille</th></tr></thead>
          <tbody>
            <tr><td>1 · Premiers morceaux</td><td>Moins d’une octave, noires et blanches</td></tr>
            <tr><td>2 · Premières croches</td><td>Une octave, croches et notes pointées</td></tr>
            <tr><td>3 · Les deux mains</td><td>Plus d’une octave, une vraie main gauche</td></tr>
            <tr><td>4 · Rythmes précis</td><td>Doubles croches, silences, passages d’une main à l’autre</td></tr>
            <tr><td>5 · Pièces complètes</td><td>Des morceaux entiers</td></tr>
          </tbody>
        </table>
        <p>
          Tous les morceaux sont <strong>libres de droits</strong> (chansons traditionnelles, compositeurs morts depuis plus de 70 ans).
          Les partitions ont été écrites pour l’application et <strong>vérifiées contre une source publique</strong>, indiquée en bas de chaque page,
          avec les adaptations faites (transposition, extrait…).
        </p>
        <h2>Clé de sol, ou sol + fa</h2>
        <ul>
          <li><strong>𝄞 Clé de sol</strong> : la mélodie seule, à la main droite.</li>
          <li><strong>𝄞 + 𝄢 Sol + fa</strong> : la mélodie et la main gauche, sur deux portées. Quand la main gauche a été simplifiée, la page le dit.</li>
        </ul>
        <p>Votre choix est retenu pour tous les morceaux.</p>
        <h2>La partition</h2>
        <p>
          Elle occupe toute la largeur de la page, quatre mesures par ligne (trois pour les mesures à 3/8), avec le numéro de la première mesure
          de chaque ligne. Si le morceau dépasse l’écran, faites défiler la page : la barre de commandes reste en haut.
          Les dièses et bémols sont écrits devant chaque note (pas d’armure pour l’instant).
        </p>
        <h2>🪶 Version facile</h2>
        <p>
          Sur chaque morceau (réserve, Ma réserve, import MIDI, mélodie d’exercice), le sélecteur <strong>Originale · 🪶 Facile · 🪶🪶 Très facile</strong>
          simplifie la partition avec des règles musicales (sans IA) — pour essayer une version plus facile avant l’original.
        </p>
        <ul>
          <li><strong>Facile</strong> — la musique reste la même : <em>transposition</em> dans la tonalité la plus simple (do majeur, ou la mineur pour un morceau mineur ; la tonalité d’origine est détectée automatiquement) ;
            <em> main gauche</em> réduite à une basse par mesure ; <em>accords</em> de la main droite réduits à leur note du haut ; notes hors de votre <em>zone</em> de lecture rapprochées d’une octave.</li>
          <li><strong>Très facile</strong> — en plus, le rythme est simplifié : rythmes <em>pointés</em> redressés (noire pointée + croche → deux noires), <em>doubles croches</em> allégées (la note principale de chaque paire), notes <em>répétées</em> fusionnées en une note plus longue.</li>
        </ul>
        <p>
          L’encadré liste exactement ce qui a été simplifié ; <strong>Choisir les simplifications</strong> permet de décocher une règle. Écoute, jeu, correction et
          étoiles fonctionnent sur la version facile ; ses résultats sont enregistrés à part de ceux de l’original. Votre choix de version est retenu pour tous les morceaux.
        </p>
        <h2>Écouter avant de jouer</h2>
        <ul>
          <li><strong>🔊 Écouter</strong> joue le morceau avec le son de piano de l’application, dans la version choisie. La note jouée <strong>s’allume en orange</strong> et <strong>la page suit toute seule</strong> la ligne en cours.</li>
          <li>Le curseur <strong>Tempo</strong> (de 50 % à 120 %) ralentit ou accélère l’écoute ; le tempo du morceau à la noire est indiqué à côté. Il se règle avant de lancer l’écoute.</li>
          <li><strong>⏹ Arrêter</strong> coupe l’écoute à tout moment.</li>
        </ul>
        <h2>La vidéo</h2>
        <p>
          <strong>▶ Chercher sur YouTube</strong> ouvre une recherche du morceau au piano, pour l’entendre joué par d’autres.
          Quand une vidéo précise a été choisie et vérifiée pour un morceau, le bouton devient <strong>Voir sur YouTube</strong>,
          et <strong>Afficher la vidéo ici</strong> la montre dans la page (elle demande une connexion Internet).
        </p>
        <h2>Trouver un morceau à sa portée</h2>
        <p>En haut de la liste :</p>
        <ul>
          <li><strong>Ma zone : de … à …</strong> — seuls les morceaux dont toutes les notes tiennent dans cette zone s’affichent.</li>
          <li><strong>Longueur maximale</strong> — en nombre de notes (20, 40, 60, 100, 150).</li>
        </ul>
        <p>Les filtres regardent la partition telle qu’elle est écrite, dans la version choisie (en sol + fa, la main gauche compte). <strong>Effacer les filtres</strong> remet toute la réserve. Les étoiles de chaque carte sont votre meilleur résultat sur ce morceau.</p>
        <h2>Adapter le morceau</h2>
        <ul>
          <li><strong>Octave ↓ / ↑</strong> : tout le morceau (partition, écoute et jeu) une octave plus bas ou plus haut.</li>
          <li><strong>Extrait</strong> : les 8, 16 ou 32 premières notes de la main droite (et la main gauche jusque-là), ou tout le morceau.</li>
        </ul>
        <h2>Jouer le morceau</h2>
        <p><strong>🎹 Jouer</strong> fait apparaître un piano, collé en bas de l’écran, qui couvre toute l’étendue du morceau. Vous jouez à la souris, au doigt, au clavier d’ordinateur ou sur un clavier MIDI (un arrangeur branché en USB compte comme clavier MIDI). Choisissez puis cliquez sur <strong>Commencer ▶</strong> :</p>
        <ul>
          <li><strong>Suivi — Attendre ma note</strong> : la note à jouer est en orange ; la partition n’avance que quand vous la jouez juste. Pas de chrono : idéal pour déchiffrer.</li>
          <li><strong>Suivi — En rythme</strong> : le métronome compte une mesure (le premier clic est plus aigu), puis la partition avance au tempo choisi. Chaque note doit tomber à son moment : à moins de 0,12 s elle est « à l’heure », jusqu’à 0,3 s (ou une demi-noire si c’est plus court) elle est acceptée, au-delà elle est manquée.</li>
          <li><strong>Je joue</strong> (version sol + fa) : <em>les deux mains</em>, <em>la main droite</em> (l’application joue la gauche), ou <em>la main gauche</em> (l’application joue la droite). En « Attendre ma note », l’autre main sonne quand vous jouez la note du même moment.</li>
        </ul>
        <p>
          Pendant la partie : une note juste passe au <strong>vert</strong> sur la partition ; une mauvaise touche s’allume en <strong>rouge</strong> et la bonne en <strong>jaune</strong> ;
          les notes jouées ensemble (deux mains, accord) doivent toutes être jouées ; une note liée ne se rejoue pas. La page suit la ligne en cours.
          <strong> ⏹ Arrêter la partie</strong> abandonne sans rien enregistrer.
        </p>
        <p>
          <strong>🙈 Masquer le piano virtuel</strong> (dans la barre du bas) cache le piano à l’écran sans quitter le jeu : idéal quand vous jouez sur votre vrai clavier branché.
          La barre garde <strong>Commencer ▶</strong>, le défilement et les compteurs ; <strong>🎹 Afficher le piano virtuel</strong> le fait revenir. <strong>✕ Quitter le jeu</strong>, en haut, ferme tout.
        </p>
        <h2>Faire défiler la partition</h2>
        <p>
          <strong>📜 Faire défiler</strong> fait monter la partition toute seule, au rythme du morceau : la ligne à jouer reste entière sous le haut de l’écran, la précédente juste au-dessus.
          Le curseur <strong>Vitesse</strong> (de 25 à 150 % du tempo du morceau, la noire est indiquée) se règle même pendant le défilement ; <strong>⏸ Pause</strong> l’arrête.
          Le défilement part de l’endroit où vous êtes : remontez au début avant de lancer. Si vous faites défiler à la main, il repart de là. Hors du jeu, le bouton
          <strong> 📜 Faire défiler la partition</strong> ouvre la même barre, pour lire en jouant librement.
        </p>
        <h2>✋ M’attendre si je me trompe</h2>
        <p>
          Dans la barre du bas, l’interrupteur <strong>✋ M’attendre si je me trompe</strong> (à régler avant <strong>Commencer ▶</strong>) fait patienter l’application :
          sur une fausse note, ou si vous n’avez pas encore joué la note quand la partition y arrive, le défilement s’arrête et la note à jouer reste en orange.
          Dès que vous jouez la bonne note, tout repart. En mode <strong>En rythme</strong>, le métronome et la main jouée par l’application s’arrêtent aussi, puis repartent
          au tempo à partir de votre note (les fausses notes comptent toujours comme erreurs, mais rien n’est compté « manqué »). Sur « non », le défilement ne vous attend jamais.
        </p>
        <h2>Le résultat</h2>
        <p>
          À la fin : les étoiles (95, 80 et 60 % de précision, comme la lecture de notes), la précision (justes divisées par justes + erreurs + manquées),
          en rythme la part des notes à l’heure, la durée et les notes à retravailler. Les notes restent colorées sur la partition pour voir où étaient les fautes.
          Le meilleur résultat est retenu pour chaque morceau, chaque version, chaque suivi et chaque main ; il fait partie de l’export de la progression.
        </p>
        <h2>🧭 Que jouer ?</h2>
        <p>
          La carte <strong>Que jouer ?</strong> propose des morceaux selon votre niveau : <strong>les notes que vous lisez</strong> (reprises de votre Lecture de notes),
          <strong> les rythmes que vous connaissez</strong>, <strong>une main ou deux</strong>, et les <strong>genres</strong> qui vous plaisent (classique, traditionnel,
          chansons enfantines, chants israéliens, chanson, musiques de film, jazz et ragtime — aucun coché = tous). Votre niveau estimé est le plus faible entre vos rythmes et l’étendue de votre zone.
        </p>
        <ul>
          <li><strong>✅ À votre portée</strong>, puis <strong>🚀 Un petit défi</strong> (un niveau au-dessus). Les morceaux de votre réserve viennent en premier.</li>
          <li>Dans la réserve (ou dans « Ma réserve » sous le même titre) : <strong>▶ Jouer maintenant</strong>.</li>
          <li>Libre de droits mais pas encore dans la réserve : trois boutons <strong>🔎</strong> cherchent son MIDI sur <strong>Mutopia Project</strong>, <strong>piano-midi.de</strong> et <strong>Kunst der Fuge</strong> (sites gratuits ; Kunst der Fuge limite à 5 fichiers par jour). Téléchargez le fichier puis importez-le. Vous pouvez aussi demander à Claude de l’ajouter à la réserve.</li>
          <li>Œuvre protégée (chanson, film…) : il n’existe pas de MIDI gratuit fiable. Achetez le fichier ou la partition, puis importez-le.</li>
        </ul>
        <p>Pour les morceaux hors réserve, la difficulté et l’étendue indiquées sont des <strong>estimations</strong> (celles des arrangements faciles courants).</p>
        <h2>🎲 Mélodies d’exercice</h2>
        <p>
          La carte <strong>Mélodies d’exercice</strong>, en haut de la liste, invente des mélodies à volonté — sans IA, avec des règles de musique simples :
          elles restent dans la gamme et dans votre zone, avancent surtout par notes voisines, respirent toutes les 4 mesures (sur une note de l’accord de dominante)
          et finissent sur la tonique, approchée par une note voisine. La main gauche joue une basse par mesure (accords I, IV ou V).
        </p>
        <p>Réglages : <strong>tonalité</strong> (do, sol ou fa majeur), <strong>zone</strong> de notes, <strong>nombre de mesures</strong> (4, 8 ou 16), <strong>mesure</strong> (2/4, 3/4, 4/4), <strong>rythmes</strong> (noires et blanches, + croches, + notes pointées) et <strong>intervalles</strong> (notes voisines, petits sauts, sauts jusqu’à la quinte). Ils sont retenus.</p>
        <ul>
          <li><strong>🎲 Nouvelle mélodie</strong> en tire une autre. Chaque mélodie a un <strong>numéro</strong> : le même numéro avec les mêmes réglages redonne exactement la même mélodie.</li>
          <li>La mélodie s’écoute et se joue <strong>exactement comme un morceau</strong> : version sol ou sol + fa, tempo, octave, extrait, suivi, main.</li>
          <li>Si la zone est trop étroite (il faut au moins 5 notes de la gamme, dont la tonique), un message le dit.</li>
        </ul>
        <h2>⭐ Ma réserve</h2>
        <p>
          Donnez un titre à une mélodie qui vous plaît et cliquez sur <strong>Garder dans ma réserve</strong> : elle apparaît dans la section « Ma réserve »
          de la liste, avec ses étoiles, et suit les mêmes filtres. Sur sa page, <strong>🗑 Retirer de ma réserve</strong> la supprime (après confirmation).
          Ma réserve est enregistrée dans le navigateur et fait partie de l’export de la progression : envoyez ce fichier à Claude pour faire entrer une mélodie dans la réserve officielle.
        </p>
        <p>
          <strong>Une vidéo d’exemple :</strong> un morceau importé a un bouton <strong>▶ Chercher sur YouTube</strong> (recherche d’après son titre).
          Quand vous avez trouvé la bonne interprétation, copiez son adresse (bouton « Partager » de YouTube), puis sur la page du morceau cliquez sur
          <strong>📌 Lier une vidéo</strong> et collez-la : le bouton devient <strong>▶ Voir sur YouTube</strong> et vous pouvez <strong>Afficher la vidéo ici</strong>,
          sous la partition. La vidéo se change ou se retire à tout moment. Une mélodie d’exercice étant inventée, elle n’a pas de recherche, mais vous pouvez aussi lui lier une vidéo.
        </p>
        <h2>📥 Importer un fichier MIDI</h2>
        <p>
          Pour travailler <strong>vos propres morceaux</strong>, à partir d’un fichier MIDI (.mid) qui vous appartient : la carte <strong>Importer un fichier MIDI</strong>
          lit le fichier <strong>dans votre navigateur</strong> — il n’est envoyé nulle part et n’est jamais publié.
        </p>
        <ul>
          <li><strong>Main droite / Main gauche</strong> : choisissez la piste de chaque main. Avec deux pistes, la plus aiguë va d’office à la main droite ; avec une seule piste, elle est coupée à Do3 (les notes plus graves vont à la main gauche). « Aucune » laisse la main gauche vide.</li>
          <li><strong>Précision</strong> : les notes sont arrondies à la double croche, ou à la croche pour une partition plus simple à lire (utile pour un fichier joué « à la main », un peu irrégulier).</li>
          <li>La mesure et le tempo du fichier sont repris (2/4, 3/4, 4/4, 3/8, 6/8 ; sinon 4/4, avec un avertissement). Une note qui dépasse la barre de mesure est coupée et liée ; des notes qui commencent ensemble forment un accord.</li>
        </ul>
        <p>Le morceau s’affiche, s’écoute et se joue comme les autres. Donnez-lui un titre et cliquez sur <strong>Garder dans ma réserve</strong> pour le retrouver dans « Ma réserve ».</p>
        <h2>Ajouter un morceau</h2>
        <p>
          Demandez-le à Claude dans une conversation (« ajoute tel morceau à la réserve ») : il vérifie que l’œuvre est libre de droits,
          écrit les deux versions, choisit le niveau, teste et publie. Le morceau apparaît après un rechargement de la page.
        </p>
        <Astuce>Pour apprendre un morceau : l’écouter au ralenti, le jouer main par main en « Attendre ma note », puis les deux mains, puis en rythme.</Astuce>
      </>
    ),
  },
  {
    id: 'oreille',
    icone: '👂',
    titre: 'L’Oreille musicale',
    resume: 'Reconnaître les notes à leur son : le Do de référence, les cinq exercices, les façons de répondre, le parcours guidé, les progrès.',
    contenu: (
      <>
        <p>
          L’<strong>Oreille musicale</strong> apprend à reconnaître une note en l’entendant. On commence par très peu de notes, bien différentes, et on en ajoute une
          quand les précédentes sont reconnues sans hésiter.
        </p>
        <h2>Le Do de référence</h2>
        <p>
          Avant la question, l’application joue un <strong>Do</strong> (le Do du milieu du clavier). Vous reconnaissez alors la note mystère <em>par rapport</em> à ce Do :
          c’est l’<strong>oreille relative</strong>, celle de presque tous les musiciens. L’oreille absolue (reconnaître une note sans repère) est rare et difficile à acquérir adulte ;
          l’option « Jamais (défi) » permet tout de même de s’y essayer.
        </p>
        <h2>Les cinq exercices</h2>
        <ul>
          <li><strong>↕️ Plus haut ou plus bas ?</strong> Deux notes : laquelle est la plus aiguë ? Le tout premier pas.</li>
          <li><strong>🎯 Quelle note ?</strong> Une note (ou deux, ou trois jouées ensemble) : retrouvez-la.</li>
          <li><strong>📏 Quel intervalle ?</strong> Deux notes, l’une après l’autre ou ensemble : quelle distance les sépare ? La correction rappelle une chanson pour s’en souvenir (la quarte de la Marseillaise, la quinte de « Ah vous dirai-je »…).</li>
          <li><strong>🎨 Majeur ou mineur ?</strong> Un accord : lumineux (majeur), sombre (mineur), tendu (diminué) ou flottant (augmenté) ?</li>
          <li><strong>✍️ Dictée musicale</strong> : une petite mélodie de 2 à 6 notes, à rejouer dans l’ordre.</li>
        </ul>
        <h2>Les réglages</h2>
        <ul>
          <li><strong>Les notes</strong> : touchez les touches du petit piano pour les ajouter ou les retirer (◀ ▶ pour changer d’octave), ou choisissez un groupe tout prêt (Do et Sol, gamme de Do, touches noires, les 12 notes…).</li>
          <li><strong>Combien de notes à la fois</strong>, la <strong>longueur de la dictée</strong>, les <strong>intervalles</strong> et leur <strong>sens</strong>, les <strong>accords</strong>.</li>
          <li><strong>La durée du son</strong> (de 0,4 à 3 secondes) et le nombre de <strong>réécoutes</strong> permises.</li>
          <li><strong>Le Do de référence</strong> : avant chaque question, seulement au début, ou jamais.</li>
          <li><strong>Répondre avec</strong> : le <strong>piano</strong> (celui de l’écran, votre clavier connecté ou le clavier de l’ordinateur) ou des <strong>boutons</strong> Do, Ré, Mi… Au piano, l’option « Retrouver aussi la bonne octave » rend l’exercice plus exigeant.</li>
        </ul>
        <Astuce>Les réglages sont retenus pour la prochaine fois.</Astuce>
        <h2>Pendant la séance</h2>
        <p>
          La question se joue d’elle-même. <K>Espace</K> (ou 🔊 Réécouter) la fait réentendre, <K>Entrée</K> passe à la suivante. Après chaque réponse, la correction
          montre les notes sur la portée (vertes si justes, orange sinon), fait <strong>réentendre la bonne réponse</strong> et, en cas d’erreur, <strong>la vôtre puis la bonne</strong> pour comparer.
          À la fin, le résultat liste les questions manquées, chacune avec un bouton 🔊.
        </p>
        <h2>Le parcours guidé</h2>
        <p>
          Dix étapes, de « Do et Sol » jusqu’aux 12 notes. Une étape est réussie avec <strong>17 bonnes réponses sur les 20 dernières</strong> ; la note suivante s’ajoute alors.
          Les points sous le titre montrent les étapes faites, la jauge votre réussite récente (le trait doré marque le seuil).
        </p>
        <h2>Mes progrès</h2>
        <p>La réussite par note, les notes que vous confondez (« Ré pris pour Mi »), la réussite par exercice et les dernières séances. Tout est inclus dans l’export de la progression (page Statistiques).</p>
      </>
    ),
  },
  {
    id: 'chantiers',
    icone: '🏗️',
    titre: 'Mes chantiers',
    resume: 'Apprendre une œuvre niveau par niveau : importer la partition, les fiches de niveau, le critère de passage, le carnet de bord.',
    contenu: (
      <>
        <p>Un <strong>chantier</strong>, c’est une œuvre que vous voulez vraiment maîtriser. Claude la découpe en niveaux, du tout premier pas (écouter, comprendre) jusqu’au niveau « Concert ».</p>
        <h2>Commencer : importer la partition</h2>
        <p>
          Sur la page du chantier, cliquez sur <strong>Choisir le fichier MIDI…</strong> et choisissez le fichier indiqué. L’application vérifie qu’il a bien la structure attendue
          (nombre de mesures, premières notes) ; sinon elle explique ce qui ne va pas. Les notes restent uniquement dans votre navigateur.
          Pour une œuvre du domaine public comme le Menuet en sol, la partition est déjà dans le chantier : il n’y a rien à importer.
        </p>
        <h2>Une fiche par niveau</h2>
        <ul>
          <li><strong>Ce qui est nouveau</strong>, l’<strong>échauffement</strong>, la <strong>marche à suivre</strong>, les <strong>conseils</strong> (doigtés proposés) et les <strong>pièges</strong> ;</li>
          <li>la <strong>partition du niveau</strong> : uniquement le passage à travailler, parfois simplifié (par exemple une basse par mesure) ; elle s’ouvre déjà réglée (main, mode, tempo) ;</li>
          <li>tous les outils des Morceaux : écouter, jouer avec correction, extrait, tempo, version facile ;</li>
          <li>certains niveaux utilisent une <strong>partition allégée</strong> : la <em>mélodie seule</em> à la main droite (la voix du dessus, sans les voix d’accompagnement) et/ou la <em>basse seule</em> à la main gauche ; un encadré le signale ;</li>
          <li>un <strong>« Le saviez-vous ? »</strong> raconte l’œuvre, son histoire et ce qui la rend belle.</li>
        </ul>
        <p>Les notes trop graves ou trop aiguës pour un clavier de 61 touches (comme le Korg Pa700) sont jouées une octave plus haut ou plus bas.</p>
        <p>Chantiers disponibles : <strong>la Passacaille</strong> de Haendel (15 niveaux), <strong>l’Air</strong> de Bach (28 niveaux, phrase par phrase : basse, mélodie, deux mains allégées, vraie partition), <strong>Les Anges dans nos campagnes</strong> (20 niveaux, couplets et refrains main par main, puis à deux mains), <strong>Les Anges — la grande version</strong> en fa majeur (20 niveaux : un tour complet appris à fond, puis les trois autres tours et leurs variantes) et le <strong>Menuet en sol</strong> (20 niveaux, phrase par phrase ; sa partition originale est intégrée : rien à importer).</p>
        <h2>Passer au niveau suivant</h2>
        <p>
          Chaque niveau indique son <strong>critère</strong>, par exemple « 90 % de réussite, deux mains, mode Rythme, tempo 70 % ». Dès qu’une partie le remplit, le niveau est réussi
          et le suivant s’ouvre. Jouer plus vite, ou en mode Rythme quand l’Attente suffit, compte aussi ; la version facile, non.
          Un niveau fermé (🔒) reste consultable : vous pouvez lire sa fiche et vous y entraîner.
        </p>
        <h2>Le carnet de bord</h2>
        <p>La page du chantier montre votre avancement, le niveau en cours, une <strong>séance du jour</strong> d’environ 25 minutes (échauffement, niveau en cours, révision), vos meilleurs résultats par niveau et vos dernières parties. Tout est inclus dans l’export de la progression.</p>
        <p className="muted">Pour un nouveau chantier, demandez à Claude : « Prépare-moi un chantier pour… ».</p>
      </>
    ),
  },
  {
    id: 'audio-midi',
    icone: '🎙️',
    titre: 'Audio → MIDI',
    resume: 'Transformer l’enregistrement d’un pianiste en partition et en fichier MIDI : transcription, pulsation, nettoyage, résultat.',
    contenu: (
      <>
        <p>La rubrique <strong>Audio → MIDI</strong> écoute l’enregistrement d’un pianiste (mp3, wav, m4a, ogg…) et en tire une partition à travailler dans l’application et un fichier MIDI à télécharger. Tout se passe dans votre navigateur : l’enregistrement n’est envoyé nulle part.</p>
        <h2>1. L’enregistrement</h2>
        <ul>
          <li>Choisissez un fichier, puis <strong>🎹 Transcrire</strong>. Le modèle de reconnaissance (Onsets and Frames, de Google Magenta, environ 60 Mo) est téléchargé la première fois, puis gardé par le navigateur.</li>
          <li>La transcription prend en général moins de temps que l’enregistrement lui-même (souvent la moitié), selon l’ordinateur. Elle se fait en arrière-plan : la page reste utilisable. Pour un premier essai, transcrivez les 30 premières secondes.</li>
          <li>Les meilleurs résultats : <strong>piano seul</strong>, enregistrement net, peu de réverbération. Une voix, un orchestre ou une batterie font beaucoup d’erreurs.</li>
          <li>La dernière transcription est gardée : le bouton <strong>↩️ Reprendre</strong> la retrouve sans tout recalculer.</li>
        </ul>
        <h2>2. La pulsation et les mesures</h2>
        <ul>
          <li>Un pianiste joue avec souplesse (rubato) : l’application suit les temps un par un et cale les notes dessus.</li>
          <li>L’application propose elle-même la <strong>mesure</strong> (3/4 ou 4/4) et le premier temps ; pour une 2/4 ou une 6/8, choisissez-la vous-même. Si la partition paraît deux fois trop lente ou trop rapide (des noires à la place des croches), utilisez <strong>÷ 2</strong> ou <strong>× 2</strong>.</li>
          <li>Si les barres de mesure tombent un temps trop tôt ou trop tard, décalez le <strong>premier temps</strong> avec ◀ ▶.</li>
          <li>Le plus sûr : <strong>👆 Taper la pulsation en écoutant</strong>, sur chaque temps, du premier son à la fin (bouton ou barre d’espace). Vos tapes sont recalées sur les notes les plus proches.</li>
        </ul>
        <h2>3. Nettoyer</h2>
        <ul>
          <li>Les curseurs écartent les notes <strong>trop faibles</strong> ou <strong>trop courtes</strong> (souvent des erreurs), et règlent le <strong>partage des mains</strong>.</li>
          <li><strong>Durées</strong> : « comme sur une partition » arrête chaque note à la note suivante de la même main (le modèle entend la pédale et allonge les notes) ; « comme jouées » garde ce qu’il a entendu.</li>
          <li>Dans le dessin des notes, <strong>cliquez sur une fausse note</strong> pour la supprimer ; cliquez de nouveau pour la remettre.</li>
        </ul>
        <h2>4. Le résultat</h2>
        <p>La partition s’affiche comme un morceau : écoutez-la, jouez-la, comparez avec l’enregistrement. <strong>⭐ Garder dans ma réserve</strong> la range avec vos morceaux ; <strong>⬇️ Télécharger le fichier MIDI</strong> l’emporte vers votre clavier ou un autre logiciel.</p>
        <p className="muted">Aucune transcription n’est parfaite : les notes répétées très vite peuvent être fusionnées, et les durées des notes sont moins sûres que leurs débuts. Vérifiez toujours à l’oreille. Pour un usage personnel uniquement.</p>
      </>
    ),
  },
  {
    id: 'glossaire',
    icone: '📖',
    titre: 'Le glossaire',
    resume: 'Près de 400 termes de musique, la recherche, les filtres, le mot du jour, les exemples à écouter et les cartes de révision.',
    contenu: (
      <>
        <p>Le <strong>Glossaire</strong> réunit les termes de la musique, des plus courants (noire, crescendo) aux plus rares (hémiole, tierce picarde). Ce n’est pas un dictionnaire : chaque fiche donne une idée claire en quelques secondes, avec un exemple.</p>
        <h2>Trouver un terme</h2>
        <ul>
          <li><strong>La recherche</strong> fonctionne sans accents et avec les abréviations des partitions : « becarre », « rit. », « D.C. », « sfz »…</li>
          <li><strong>L’index alphabétique</strong>, le filtre par <strong>thème</strong> (notation, rythme, tempo, nuances, harmonie, formes, instruments, jazz, piano…) et par <strong>niveau</strong> (courant, intermédiaire, rare).</li>
          <li>Le <strong>mot du jour</strong> en haut de la page : un terme moins courant à découvrir chaque jour.</li>
        </ul>
        <h2>La fiche d’un terme</h2>
        <p>
          Définition, exemple, origine du mot (pour les termes italiens, allemands…), et « Voir aussi ». Quand c’est possible, l’exemple est écrit sur une petite portée :
          le bouton <strong>▶ Écouter l’exemple</strong> le joue (les exemples de tempo, de nuances ou d’articulation se jouent à la bonne vitesse, de plus en plus fort, ou piqué…).
          Sinon, un lien d’écoute renvoie à une œuvre célèbre. Dans la liste, 🎵 signale les termes avec un exemple à écouter.
        </p>
        <h2>Réviser</h2>
        <p>Le bouton <strong>🃏 Réviser en cartes</strong> présente les termes de la liste affichée (avec vos filtres), dans le désordre : le terme d’abord, la définition quand on touche la carte.</p>
        <h2>Partout dans l’application</h2>
        <p>Sous les fiches de la Culture musicale et des Chantiers, la ligne <strong>📖 Dans le glossaire</strong> propose les termes rencontrés dans le texte.</p>
      </>
    ),
  },
  {
    id: 'culture',
    icone: '🎻',
    titre: 'La culture musicale',
    resume: 'Un compositeur par jour, l’histoire de la musique en cartes de 5 minutes, le vrai et la légende, le quiz et la série.',
    contenu: (
      <>
        <p>La rubrique <strong>Culture</strong> raconte les grands musiciens de toutes les musiques — classique, jazz, chanson, rock, reggae, musiques du monde, musique de film — et l’histoire de la musique.</p>
        <h2>Le compositeur du jour</h2>
        <p>
          Chaque jour, l’application propose un nouveau musicien (le même toute la journée, un autre le lendemain), en alternant les époques et les styles.
          Sa fiche raconte <strong>sa vie</strong>, <strong>son combat</strong> (surdité, exil, pauvreté, racisme…), ses <strong>anecdotes</strong>, des œuvres <strong>à écouter</strong>,
          et, quand il y en a, les morceaux de la réserve à <strong>jouer</strong> (Beethoven → Ode à la joie, Lettre à Élise…).
        </p>
        <h2>Le vrai et la légende</h2>
        <p>Chaque anecdote porte une étiquette :</p>
        <ul>
          <li>✅ <strong>Attesté</strong> — rapporté par des documents ou des témoins de l’époque ;</li>
          <li>❓ <strong>Discuté</strong> — récit tardif, versions qui divergent ou hypothèse ;</li>
          <li>🎭 <strong>Légende</strong> — histoire célèbre mais démentie (Salieri empoisonneur de Mozart, Stravinsky arrêté à Boston…).</li>
        </ul>
        <p>Les sources sont citées en bas de chaque fiche.</p>
        <h2>L’histoire de la musique</h2>
        <p>
          La <strong>frise</strong> range les cartes par époque, de l’Antiquité à aujourd’hui, avec les musiciens de chaque époque. Une carte se lit en 5 minutes :
          le récit, un encadré <strong>À retenir</strong>, deux écoutes, et les liens vers les fiches des musiciens.
        </p>
        <h2>Quiz, lectures et série</h2>
        <p>
          Chaque fiche et chaque carte se terminent par un <strong>petit quiz</strong> de deux questions, avec l’explication de la réponse.
          Le bouton <strong>J’ai lu ✓</strong> coche la fiche ; l’accueil compte vos lectures et votre <strong>série</strong> de jours d’affilée (🔥).
          Ces informations font partie de l’export de la progression.
        </p>
        <p className="muted">La rubrique s’enrichit par lots : demandez à Claude d’ajouter des musiciens ou des cartes.</p>
      </>
    ),
  },
  {
    id: 'statistiques',
    icone: '📈',
    titre: 'Statistiques et sauvegarde',
    resume: 'La carte des erreurs, les records, l’historique, la révision ciblée, et comment ne rien perdre.',
    contenu: (
      <>
        <p>La page <strong>Statistiques</strong> rassemble tout ce que vos séances de lecture de notes ont enregistré.</p>
        <h2>Carte des erreurs</h2>
        <p>
          Un piano complet dont les touches se colorent en <strong>rouge</strong> selon la fréquence de vos erreurs sur chaque note :
          plus la touche est rouge, plus la note est souvent ratée. En dessous, la liste « À retravailler » donne ces notes avec leur taux d’erreur.
        </p>
        <h2>Records</h2>
        <p>Votre meilleure séance pour chaque configuration, avec sa précision et son temps de réaction moyen.</p>
        <h2>Séances récentes</h2>
        <p>Les 30 dernières séances : date, réglages, précision et temps de réaction.</p>
        <h2>Comment marche la révision ciblée</h2>
        <p>
          Chaque note reçoit un poids selon votre taux d’erreur sur elle : une note jamais ratée garde le poids 1 ; une note toujours ratée monte jusqu’à 10,
          et revient donc jusqu’à dix fois plus souvent. Le bouton <strong>🎯 Révision ciblée</strong> de l’écran Lecture de notes utilise ces poids.
        </p>
        <h2>Sauvegarder et transférer sa progression</h2>
        <ul>
          <li><strong>⬇ Exporter ma progression</strong> : télécharge un fichier avec toutes vos séances, statistiques et leçons.</li>
          <li><strong>⬆ Importer une progression</strong> : recharge un tel fichier, par exemple sur un autre ordinateur ou après avoir vidé le navigateur.</li>
        </ul>
        <Attention>La progression vit dans le navigateur. Vider ses données ou changer d’appareil la fait disparaître : exportez-la régulièrement.</Attention>
      </>
    ),
  },
  {
    id: 'raccourcis',
    icone: '⌨️',
    titre: 'Raccourcis clavier',
    resume: 'Toutes les touches utiles, en un coup d’œil.',
    contenu: (
      <>
        <h2>Partout où il y a un piano</h2>
        <table className="aide-table">
          <tbody>
            <tr><td><K>Q</K> à <K>M</K></td><td>Touches blanches (Do, Ré, Mi…)</td></tr>
            <tr><td><K>Z</K> <K>E</K> <K>T</K> <K>Y</K> <K>U</K> <K>O</K> <K>P</K></td><td>Touches noires</td></tr>
            <tr><td><K>←</K> <K>→</K></td><td>Octave plus bas / plus haut</td></tr>
          </tbody>
        </table>
        <h2>Pendant une séance de lecture de notes</h2>
        <table className="aide-table">
          <tbody>
            <tr><td><K>Entrée</K> ou <K>Espace</K></td><td>Démarrer</td></tr>
            <tr><td><K>Échap</K></td><td>Pause / reprendre (ou fermer le panneau de réglages s’il est ouvert)</td></tr>
            <tr><td><K>R</K></td><td>Recommencer la séance depuis le début</td></tr>
            <tr><td><K>C</K></td><td>Ouvrir / fermer le panneau de réglages</td></tr>
            <tr><td><K>V</K></td><td>Mode flash : revoir la note (+1 erreur)</td></tr>
          </tbody>
        </table>
        <h2>Dans une leçon</h2>
        <table className="aide-table">
          <tbody>
            <tr><td><K>←</K> <K>→</K></td><td>Écran précédent / suivant (sur les écrans sans piano)</td></tr>
          </tbody>
        </table>
        <Astuce>Les raccourcis R, C et V ne jouent aucune note : ils ne gênent pas le jeu au clavier.</Astuce>
      </>
    ),
  },
  {
    id: 'questions',
    icone: '❓',
    titre: 'Questions fréquentes',
    resume: 'Les petits soucis courants et leur solution.',
    contenu: (
      <>
        <h2>En mode défilant, les notes s’accumulent et tout semble s’emballer</h2>
        <p>
          Le défilement garde un rythme fixe : si vous jouez moins vite que lui, les notes s’empilent. Baissez la vitesse, ou cochez
          <strong> Attendre ma note</strong> ou <strong>Vitesse adaptative</strong> (voir <Link to="/aide/modes">Les trois modes</Link>).
        </p>
        <h2>Je n’entends aucun son</h2>
        <p>Le son démarre après votre premier clic ou votre première touche. Vérifiez aussi le volume de l’appareil et que l’onglet n’est pas mis en sourdine.</p>
        <h2>Mon clavier MIDI n’est pas reconnu</h2>
        <p>Utilisez Chrome, Edge ou Firefox (Safari ne gère pas le MIDI), branchez le clavier, et acceptez la demande d’accès MIDI si le navigateur la pose.</p>
        <h2>Les touches de mon clavier ne jouent pas la note attendue</h2>
        <p>Regardez la ligne sous le piano : « Q = Do3 » indique l’octave du clavier. Changez-la avec <K>←</K> <K>→</K>. Si une case de réglage est sélectionnée, cliquez d’abord sur la portée.</p>
        <h2>Une nouvelle fonction n’apparaît pas</h2>
        <p>L’application se met à jour toute seule, mais garde parfois l’ancienne version au premier chargement : rechargez la page une ou deux fois.</p>
        <h2>Ma progression a disparu</h2>
        <p>Elle est enregistrée dans le navigateur : un autre navigateur, une navigation privée ou un nettoyage des données ne la retrouvent pas. Si vous l’avez exportée, importez le fichier depuis la page Statistiques.</p>
        <h2>Pourquoi le Do central s’appelle-t-il Do3 ?</h2>
        <p>C’est la numérotation française des octaves. En notation anglo-saxonne, la même note s’appelle C4.</p>
      </>
    ),
  },
];
