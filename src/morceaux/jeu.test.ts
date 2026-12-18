import { creerJeu, jeuReducer, etapesDe, momentDe, resultat, type Jeu } from './jeu';
import { miseEnPage } from './mise-en-page';
import { morceauParId } from './reserve';

const partition = (id: string, version: 'sol' | 'sol-fa', maxNotes?: number) => miseEnPage(morceauParId(id)!, version, { maxNotes });
const jouer = (j: Jeu, midi: number, now = 0) => jeuReducer(j, { type: 'note', midi, now });

describe('étapes', () => {
  it('sol + fa, deux mains : chaque moment regroupe les deux mains à jouer', () => {
    const e = etapesDe(partition('menuet-en-sol', 'sol-fa'), 'deux');
    expect(e[0].attendus.sort()).toEqual([55, 74]);
    expect(e[0].auto).toEqual([]);
  });
  it('main droite : l’application joue la gauche', () => {
    const e = etapesDe(partition('menuet-en-sol', 'sol-fa'), 'droite');
    expect(e[0].attendus).toEqual([74]);
    expect(e[0].auto).toEqual([55]);
  });
  it('main gauche : l’application joue la droite', () => {
    const e = etapesDe(partition('menuet-en-sol', 'sol-fa'), 'gauche');
    expect(e[0].attendus).toEqual([55]);
    expect(e[0].auto).toEqual([74]);
    expect(e[1].attendus).toEqual([]); // 2e croche de la main droite : l'application seule
  });
});

describe('attendre ma note', () => {
  const debut = () => creerJeu(partition('au-clair-de-la-lune', 'sol', 8), 'deux', 'attente', 600);
  it('note juste : on avance ; mauvaise note : erreur, on attend toujours', () => {
    let j = debut();
    j = jouer(j, 60);
    expect(j.index).toBe(1);
    expect(j.justes).toBe(1);
    j = jouer(j, 64);
    expect(j.erreurs).toBe(1);
    expect(j.index).toBe(1);
    expect(j.dernier).toEqual({ midi: 64, juste: false, attendu: 60 });
  });
  it('fin du morceau après la dernière note ; résultat', () => {
    let j = debut();
    for (const m of [60, 60, 60, 62, 64, 62, 60, 64]) j = jouer(j, m, 1000);
    expect(j.fini).toBe(true);
    const r = resultat(j, 5000);
    expect(r.precision).toBe(1);
    expect(r.etoiles).toBe(3);
  });
  it('deux mains : l’étape n’avance que quand toutes les notes sont jouées', () => {
    let j = creerJeu(partition('menuet-en-sol', 'sol-fa'), 'deux', 'attente', 545);
    j = jouer(j, 74);
    expect(j.index).toBe(0);
    j = jouer(j, 55);
    expect(j.index).toBe(1);
    expect(j.justes).toBe(2);
  });
  it('rejouer une note déjà jouée de l’étape n’est pas une erreur', () => {
    let j = creerJeu(partition('menuet-en-sol', 'sol-fa'), 'deux', 'attente', 545);
    j = jouer(j, 74);
    j = jouer(j, 74);
    expect(j.erreurs).toBe(0);
  });
  it('les étapes sans note pour l’élève sont passées toutes seules', () => {
    let j = creerJeu(partition('menuet-en-sol', 'sol-fa'), 'gauche', 'attente', 545);
    j = jouer(j, 55); // Sol2 blanche : étape 0, puis les croches de la droite passent seules
    expect(j.etapes[j.index].attendus).toEqual([57]); // La2, 3e temps
  });
});

describe('en rythme', () => {
  const msNoire = 600;
  const debut = () => jeuReducer(creerJeu(partition('au-clair-de-la-lune', 'sol', 8), 'deux', 'rythme', msNoire), { type: 'demarrer', now: 0 });
  // décompte d'une mesure de 4 noires : la 1re note tombe à 2400 ms
  it('note à l’heure, note en retard mais acceptée', () => {
    let j = debut();
    j = jouer(j, 60, 2400 + 50);
    expect(j.justes).toBe(1);
    expect(j.alHeure).toBe(1);
    j = jouer(j, 60, 3000 + 200);
    expect(j.justes).toBe(2);
    expect(j.alHeure).toBe(1);
  });
  it('note trop tard : manquée ; le temps passe tout seul', () => {
    let j = debut();
    j = jeuReducer(j, { type: 'tick', now: 2400 + 400 });
    expect(j.manquees).toBe(1);
    expect(j.index).toBe(1);
  });
  it('mauvaise note : erreur', () => {
    let j = debut();
    j = jouer(j, 65, 2400);
    expect(j.erreurs).toBe(1);
  });
  it('fin : après la dernière étape et sa marge', () => {
    let j = debut();
    j = jeuReducer(j, { type: 'tick', now: 2400 + 10 * msNoire + 400 });
    expect(j.fini).toBe(true);
    expect(j.manquees).toBe(8);
    expect(resultat(j, 9000).precision).toBe(0);
  });
});

describe('en rythme, « m’attendre si je me trompe »', () => {
  const msNoire = 600;
  const debut = () => jeuReducer(creerJeu(partition('au-clair-de-la-lune', 'sol', 8), 'deux', 'rythme', msNoire, true), { type: 'demarrer', now: 0 });
  it('en retard : le jeu s’arrête au lieu de compter la note manquée, puis repart au tempo dès la bonne note', () => {
    let j = debut();
    j = jeuReducer(j, { type: 'tick', now: 2400 + 400 });
    expect(j.enPause).toBe(true);
    expect(j.manquees).toBe(0);
    expect(j.index).toBe(0);
    j = jeuReducer(j, { type: 'tick', now: 9000 }); // le temps passe : rien ne bouge
    expect(j.index).toBe(0);
    j = jouer(j, 60, 9000);
    expect(j.enPause).toBe(false);
    expect(j.justes).toBe(1);
    // la note suivante est attendue une noire plus tard
    expect(momentDe(j, j.index)).toBe(9000 + msNoire);
    j = jouer(j, 60, 9600);
    expect(j.justes).toBe(2);
    expect(j.alHeure).toBe(1);
  });
  it('mauvaise note : erreur comptée et arrêt ; une autre mauvaise note ne fait pas repartir', () => {
    let j = debut();
    j = jouer(j, 65, 2400);
    expect(j.erreurs).toBe(1);
    expect(j.enPause).toBe(true);
    j = jeuReducer(j, { type: 'tick', now: 5000 });
    expect(j.manquees).toBe(0);
    j = jouer(j, 64, 5000);
    expect(j.erreurs).toBe(2);
    expect(j.enPause).toBe(true);
    j = jouer(j, 60, 6000);
    expect(j.enPause).toBe(false);
    expect(j.index).toBe(1);
  });
  it('sans l’option : comportement habituel (la note manquée est comptée)', () => {
    let j = jeuReducer(creerJeu(partition('au-clair-de-la-lune', 'sol', 8), 'deux', 'rythme', msNoire), { type: 'demarrer', now: 0 });
    j = jeuReducer(j, { type: 'tick', now: 2400 + 400 });
    expect(j.enPause).toBeFalsy();
    expect(j.manquees).toBe(1);
  });
});
