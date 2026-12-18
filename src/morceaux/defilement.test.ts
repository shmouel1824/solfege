import { debutsDesLignes, positionAuTemps, tempsALaPosition } from './defilement';

it('début de chaque ligne, et une ligne vide reprend le temps de la précédente', () => {
  expect(debutsDesLignes([{ temps: 0, ligne: 0 }, { temps: 3, ligne: 0 }, { temps: 12, ligne: 1 }, { temps: 24, ligne: 3 }], 4)).toEqual([0, 12, 12, 24]);
});

it('temps → position, ligne après ligne, et retour', () => {
  const debuts = [0, 12, 24], ys = [100, 300, 500], total = 36, yFin = 700;
  expect(positionAuTemps(0, debuts, ys, total, yFin)).toBe(100);
  expect(positionAuTemps(6, debuts, ys, total, yFin)).toBe(200);
  expect(positionAuTemps(30, debuts, ys, total, yFin)).toBe(600);
  expect(positionAuTemps(40, debuts, ys, total, yFin)).toBe(700);
  for (const t of [0, 5, 12.5, 30]) expect(tempsALaPosition(positionAuTemps(t, debuts, ys, total, yFin), debuts, ys, total, yFin)).toBeCloseTo(t);
  expect(tempsALaPosition(50, debuts, ys, total, yFin)).toBe(0);
  expect(tempsALaPosition(900, debuts, ys, total, yFin)).toBe(36);
});
