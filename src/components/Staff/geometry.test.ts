import { ledgerSteps, stepToY, STEP_PX } from './geometry';
it('lignes supplémentaires', () => {
  expect(ledgerSteps(-2)).toEqual([-2]);
  expect(ledgerSteps(-5)).toEqual([-2, -4]);
  expect(ledgerSteps(12)).toEqual([10, 12]);
  expect(ledgerSteps(4)).toEqual([]);
  expect(ledgerSteps(9)).toEqual([]);
});
it('stepToY place la 5e ligne en haut', () => {
  expect(stepToY(8, 100)).toBe(100);
  expect(stepToY(0, 100)).toBe(100 + 8 * STEP_PX);
});
