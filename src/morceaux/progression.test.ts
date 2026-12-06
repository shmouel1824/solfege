import { cleResultat, correspond, enregistrerResultat, etoilesDuMorceau, lireResultats, notesDuMorceau } from './progression';
import { morceauParId } from './reserve';

beforeEach(() => localStorage.clear());

it('meilleur résultat : gardé, compté, battu seulement par mieux', () => {
  const k = cleResultat('frere-jacques', 'sol', 'attente', 'deux');
  expect(enregistrerResultat(k, { precision: 0.8, etoiles: 2 }, 1)).toBe(true);
  expect(enregistrerResultat(k, { precision: 0.7, etoiles: 1 }, 2)).toBe(false);
  expect(lireResultats()[k]).toEqual({ precision: 0.8, etoiles: 2, date: 1, fois: 2 });
  expect(enregistrerResultat(k, { precision: 1, etoiles: 3 }, 3)).toBe(true);
  expect(etoilesDuMorceau('frere-jacques')).toBe(3);
  expect(etoilesDuMorceau('menuet-en-sol')).toBe(0);
});

it('clé de sol seule : la main n’entre pas dans la clé', () => {
  expect(cleResultat('x', 'sol', 'rythme', 'gauche')).toBe(cleResultat('x', 'sol', 'rythme', 'deux'));
  expect(cleResultat('x', 'sol-fa', 'rythme', 'gauche')).not.toBe(cleResultat('x', 'sol-fa', 'rythme', 'deux'));
});

it('filtres : zone de notes et longueur', () => {
  const clair = morceauParId('au-clair-de-la-lune')!; // Sol2 à Mi3, 33 notes
  expect(notesDuMorceau(clair, 'sol')).toHaveLength(33);
  expect(correspond(clair, 'sol', { de: 55, a: 64 })).toBe(true);
  expect(correspond(clair, 'sol', { de: 60, a: 67 })).toBe(false);
  expect(correspond(clair, 'sol', { maxNotes: 30 })).toBe(false);
  expect(correspond(clair, 'sol-fa', { de: 55, a: 64 })).toBe(false); // la main gauche descend plus bas
});
