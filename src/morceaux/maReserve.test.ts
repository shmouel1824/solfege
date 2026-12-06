import { garder, lireMaReserve, persoParId, retirer } from './maReserve';
import { genererMelodie, REGLAGES_GENERATEUR } from './generateur';

beforeEach(() => localStorage.clear());

it('garder, retrouver, renommer, retirer', () => {
  const m = genererMelodie(REGLAGES_GENERATEUR, 12);
  const g = garder(m, '  Ma première mélodie ');
  expect(g.id).toBe(`perso-${m.id}`);
  expect(g.titre).toBe('Ma première mélodie');
  expect(persoParId(g.id)?.mainDroite).toBe(m.mainDroite);
  garder(g, 'Nouveau titre'); // même mélodie : remplacée, pas dupliquée
  expect(lireMaReserve()).toHaveLength(1);
  expect(lireMaReserve()[0].titre).toBe('Nouveau titre');
  retirer(g.id);
  expect(lireMaReserve()).toEqual([]);
});

it('titre vide : on garde le titre d’origine ; données abîmées ignorées', () => {
  expect(garder(genererMelodie(REGLAGES_GENERATEUR, 3), '   ').titre).toMatch(/n° 3/);
  localStorage.setItem('solfege.morceaux.perso', JSON.stringify([{ id: 'x' }, 'n’importe quoi']));
  expect(lireMaReserve()).toEqual([]);
});
