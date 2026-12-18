import { ANGES } from './anges';
import { chantierParId } from './catalogue';
import { morceauParId } from '../morceaux/reserve';

it('20 niveaux numérotés de 0 à 19, du chantier « Les Anges dans nos campagnes »', () => {
  expect(ANGES.niveaux.length).toBe(20);
  ANGES.niveaux.forEach((n, i) => expect(n.numero).toBe(i));
  expect(chantierParId('anges-gloria')).toBe(ANGES);
});

it('progression : passages dans les 37 mesures, critères de plus en plus exigeants, concert à 100 %', () => {
  for (const n of ANGES.niveaux.slice(1)) {
    expect(n.passage!.de).toBeGreaterThanOrEqual(1);
    expect(n.passage!.a).toBeLessThanOrEqual(37);
    expect(n.passage!.de).toBeLessThanOrEqual(n.passage!.a);
    expect(n.critere).not.toBeNull();
    expect(n.saviezVous!.length).toBeGreaterThan(40);
  }
  expect(ANGES.niveaux[0].passage).toBeNull();
  expect(ANGES.niveaux.at(-1)).toMatchObject({ passage: { de: 1, a: 37 }, critere: { tempoPct: 100, mode: 'rythme', mains: 'deux' } });
  // chaque section est travaillée main par main avant les deux mains
  expect(ANGES.niveaux.slice(1, 4).map((n) => n.critere!.mains)).toEqual(['droite', 'gauche', 'deux']);
  expect(ANGES.niveaux.slice(4, 7).map((n) => n.critere!.mains)).toEqual(['droite', 'gauche', 'deux']);
});

it('vérification du fichier : refuse un autre morceau ; import à la double croche', () => {
  expect(ANGES.fichier!.verifier(morceauParId('menuet-en-sol')!).length).toBeGreaterThan(0);
  expect(ANGES.fichier!.import).toEqual({ grille: 'dc', combler: 1 });
});
