import { ANGES_FA } from './anges-fa';
import { chantierParId } from './catalogue';
import { morceauParId } from '../morceaux/reserve';

it('20 niveaux numérotés de 0 à 19, chantier « Les Anges — la grande version »', () => {
  expect(ANGES_FA.niveaux.length).toBe(20);
  ANGES_FA.niveaux.forEach((n, i) => expect(n.numero).toBe(i));
  expect(chantierParId('anges-fa-grande-version')).toBe(ANGES_FA);
});

it('progression : passages dans les 89 mesures, critères qui montent, concert à 100 %', () => {
  for (const n of ANGES_FA.niveaux.slice(1)) {
    expect(n.passage!.de).toBeGreaterThanOrEqual(1);
    expect(n.passage!.a).toBeLessThanOrEqual(89);
    expect(n.passage!.de).toBeLessThanOrEqual(n.passage!.a);
    expect(n.critere).not.toBeNull();
    expect(n.saviezVous!.length).toBeGreaterThan(40);
  }
  expect(ANGES_FA.niveaux[0].passage).toBeNull();
  expect(ANGES_FA.niveaux.at(-1)).toMatchObject({ passage: { de: 1, a: 89 }, critere: { tempoPct: 100, mode: 'rythme', mains: 'deux' } });
  // couplet : mélodie seule, mélodie en accords, main gauche, deux mains
  expect(ANGES_FA.niveaux.slice(1, 5).map((n) => n.critere!.mains)).toEqual(['droite', 'droite', 'gauche', 'deux']);
  expect(ANGES_FA.niveaux[1].alleger).toEqual({ droite: 'melodie' });
  // refrain : main droite, main gauche, puis deux mains
  expect(ANGES_FA.niveaux.slice(5, 9).map((n) => n.critere!.mains)).toEqual(['droite', 'droite', 'gauche', 'deux']);
  const tempos = ANGES_FA.niveaux.slice(15).map((n) => n.critere!.tempoPct);
  expect(tempos).toEqual([...tempos].sort((a, b) => a - b));
  // les « Le saviez-vous ? » ne se répètent pas
  const sv = ANGES_FA.niveaux.map((n) => n.saviezVous);
  expect(new Set(sv).size).toBe(sv.length);
});

it('vérification du fichier : refuse un autre morceau ; import à la double croche', () => {
  expect(ANGES_FA.fichier!.verifier(morceauParId('menuet-en-sol')!).length).toBeGreaterThan(0);
  expect(ANGES_FA.fichier!.import).toEqual({ grille: 'dc', combler: 1, couper: true });
});
