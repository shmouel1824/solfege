import { beats, parseDuree, dureeName, measureBeats, FIGURE_NAMES, REST_NAMES } from './duration';

it('durées en temps (noire = 1)', () => {
  expect(beats({ figure: 'ronde' })).toBe(4);
  expect(beats({ figure: 'blanche' })).toBe(2);
  expect(beats({ figure: 'croche' })).toBe(0.5);
  expect(beats({ figure: 'double-croche' })).toBe(0.25);
  expect(beats({ figure: 'blanche', pointee: true })).toBe(3);
  expect(beats({ figure: 'noire', pointee: true })).toBe(1.5);
});
it('lecture des durées', () => {
  expect(beats(parseDuree('soupir'))).toBe(1);
  expect(parseDuree('demi-soupir')).toEqual({ figure: 'croche', silence: true });
  expect(parseDuree('blanche.')).toEqual({ figure: 'blanche', pointee: true });
  expect(parseDuree('quart de soupir')).toEqual({ figure: 'double-croche', silence: true });
  expect(parseDuree('pause')).toEqual({ figure: 'ronde', silence: true });
  expect(() => parseDuree('quadruple')).toThrow('Durée invalide : quadruple');
});
it('noms français', () => {
  expect(dureeName({ figure: 'noire', pointee: true })).toBe('noire pointée');
  expect(dureeName({ figure: 'blanche', silence: true })).toBe('demi-pause');
  expect(dureeName({ figure: 'croche', silence: true, pointee: true })).toBe('demi-soupir pointé');
  expect(FIGURE_NAMES['double-croche']).toBe('double croche');
  expect(REST_NAMES.noire).toBe('soupir');
});
it('temps par mesure', () => {
  expect(measureBeats('2/4')).toBe(2);
  expect(measureBeats('3/4')).toBe(3);
  expect(measureBeats('4/4')).toBe(4);
});
it('lit aussi les noms complets « pointée / pointé »', () => {
  expect(parseDuree('noire pointée')).toEqual({ figure: 'noire', pointee: true });
  expect(parseDuree('demi-soupir pointé')).toEqual({ figure: 'croche', silence: true, pointee: true });
  for (const s of ['blanche pointée', 'soupir pointé', 'pause pointée']) expect(dureeName(parseDuree(s))).toBe(s);
});
