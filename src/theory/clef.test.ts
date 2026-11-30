import { staffStep, clefForPitch, CLEF_LABELS } from './clef';
import type { Pitch } from './pitch';
const P = (letter: number, octave: number, alter = 0) => ({ letter, alter, octave }) as Pitch;

describe('staffStep', () => {
  it('Mi3 sur la 1re ligne en clé de sol', () => expect(staffStep(P(2, 3), 'sol')).toBe(0));
  it('Fa4 sur la 5e ligne en clé de sol', () => expect(staffStep(P(3, 4), 'sol')).toBe(8));
  it('Do3 sur la 1re ligne supplémentaire en clé de sol', () => expect(staffStep(P(0, 3), 'sol')).toBe(-2));
  it('Sol1 sur la 1re ligne en clé de fa', () => expect(staffStep(P(4, 1), 'fa')).toBe(0));
  it('Do3 au-dessus de la clé de fa', () => expect(staffStep(P(0, 3), 'fa')).toBe(10));
  it('Do3 sur la 3e ligne en clé d’ut 3', () => expect(staffStep(P(0, 3), 'ut3')).toBe(4));
  it('Do3 sur la 4e ligne en clé d’ut 4', () => expect(staffStep(P(0, 3), 'ut4')).toBe(6));
  it('l’altération ne change pas la position', () => expect(staffStep(P(0, 3, 1), 'sol')).toBe(-2));
});

it('clefForPitch en grand système', () => {
  expect(clefForPitch(P(6, 2), 'grand')).toBe('fa');
  expect(clefForPitch(P(0, 3), 'grand')).toBe('sol');
  expect(clefForPitch(P(6, 2, 1), 'grand')).toBe('fa'); // Si♯2 reste écrit en clé de fa
  expect(clefForPitch(P(0, 1), 'sol')).toBe('sol');
  expect(CLEF_LABELS.grand).toBe('Grand système');
});
