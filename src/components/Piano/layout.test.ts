import { keyLayout, visibleRange, isBlack } from './layout';

it('isBlack', () => {
  expect(isBlack(61)).toBe(true);
  expect(isBlack(60)).toBe(false);
});
it('une octave Do..Si a 7 touches blanches', () => {
  expect(keyLayout(60, 71, 700).filter((k) => !k.black)).toHaveLength(7);
});
it('le clavier complet a 88 touches et occupe toute la largeur', () => {
  const keys = keyLayout(21, 108, 1040);
  expect(keys).toHaveLength(88);
  const whites = keys.filter((k) => !k.black);
  expect(whites).toHaveLength(52);
  expect(whites[whites.length - 1].x + whites[whites.length - 1].width).toBeCloseTo(1040);
});
it('arrondit une borne noire à la touche blanche voisine', () => {
  const keys = keyLayout(61, 70, 700);
  expect(keys[0].midi).toBe(60);
  expect(keys[keys.length - 1].midi).toBe(71);
});
describe('visibleRange', () => {
  it('ne bouge pas si la cible est visible', () => expect(visibleRange(64, 1, [60, 71], [21, 108])).toEqual([60, 71]));
  it('se décale sur l’octave de la cible', () => expect(visibleRange(76, 1, [60, 71], [21, 108])).toEqual([72, 83]));
  it('reste dans la borne basse', () => expect(visibleRange(22, 2, [60, 83], [21, 108])[0]).toBe(21));
  it('reste dans la borne haute', () => expect(visibleRange(108, 1, [60, 71], [21, 108])[1]).toBe(108));
  it('largeur 0 = clavier complet', () => expect(visibleRange(60, 0, [60, 71], [21, 108])).toEqual([21, 108]));
});
