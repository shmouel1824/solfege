import { critereRempli, estOuvert, garderSource, lireEtat, marquerReussi, niveauCourant, noterPartie, oublierSource, exporterChantiers, importerChantiers } from './etat';
import { morceauParId } from '../morceaux/reserve';
import type { Critere } from './types';

beforeEach(() => localStorage.clear());
const c: Critere = { mode: 'rythme', tempoPct: 70, precision: 0.9, mains: 'deux' };
const p = { precision: 0.92, tempoPct: 70, mode: 'rythme' as const, mains: 'deux' as const, facile: false };

it('critère : précision, tempo, mode, mains, pas en version facile', () => {
  expect(critereRempli(c, p)).toBe(true);
  expect(critereRempli(c, { ...p, precision: 0.89 })).toBe(false);
  expect(critereRempli(c, { ...p, tempoPct: 65 })).toBe(false);
  expect(critereRempli(c, { ...p, tempoPct: 85 })).toBe(true);
  expect(critereRempli(c, { ...p, mode: 'attente' })).toBe(false);
  expect(critereRempli(c, { ...p, mains: 'droite' })).toBe(false);
  expect(critereRempli(c, { ...p, facile: true })).toBe(false);
  const g: Critere = { ...c, mode: 'attente', mains: 'gauche' };
  expect(critereRempli(g, { ...p, mains: 'gauche' })).toBe(true);
  expect(critereRempli(g, { ...p, mains: 'deux' })).toBe(true);    // les deux mains, c'est plus difficile : ça compte
  expect(critereRempli(g, { ...p, mains: 'droite' })).toBe(false);
});

it('parties : meilleur résultat, journal, niveau réussi, niveau courant et ouverture', () => {
  noterPartie('x', 1, c, { ...p, precision: 0.8 }, 1);
  let e = lireEtat('x');
  expect(e.reussis).toEqual([]);
  expect(e.meilleurs[1]).toEqual({ precision: 0.8, tempoPct: 70 });
  const r = noterPartie('x', 1, c, p, 2);
  expect(r.reussi).toBe(true);
  e = lireEtat('x');
  expect(e.reussis).toEqual([1]);
  expect(e.journal.length).toBe(2);
  expect(niveauCourant(e, 5)).toBe(0);
  marquerReussi('x', 0);
  e = lireEtat('x');
  expect(niveauCourant(e, 5)).toBe(2);
  expect(estOuvert(e, 2)).toBe(true);
  expect(estOuvert(e, 3)).toBe(false);
});

it('source importée : gardée, oubliée ; export / import', () => {
  garderSource('x', morceauParId('au-clair-de-la-lune')!);
  expect(lireEtat('x').source?.id).toBe('au-clair-de-la-lune');
  const sauvegarde = exporterChantiers();
  oublierSource('x');
  expect(lireEtat('x').source).toBeUndefined();
  importerChantiers(sauvegarde);
  expect(lireEtat('x').source?.id).toBe('au-clair-de-la-lune');
});
