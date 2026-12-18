import { mesuresAFaire, prochainPas } from './bilan';

it('mesures où se concentrent les fautes, les plus fautives, rangées dans l’ordre', () => {
  const moments = [
    { ids: ['d-0-0'], mesure: 1 }, { ids: ['d-1-0'], mesure: 2 }, { ids: ['d-2-0', 'd-2-1'], mesure: 3 }, { ids: ['g-0-0'], mesure: 5 },
  ];
  const fautes = { 'd-0-0': 0, 'd-1-0': 1, 'd-2-0': 2, 'g-0-0': 1 };
  expect(mesuresAFaire(fautes, moments)).toEqual([2, 3, 5]);
  expect(mesuresAFaire(fautes, moments, 1)).toEqual([3]);
  expect(mesuresAFaire({}, moments)).toEqual([]);
});

it('prochain pas : selon la précision, le mode, le tempo et les mains', () => {
  const base = { rythme: undefined, tempoPct: 100, mains: 'deux' as const, facile: false, mesures: [] as number[] };
  expect(prochainPas({ ...base, precision: 1, mode: 'attente' })[0]).toMatch(/En rythme/);
  expect(prochainPas({ ...base, precision: 0.97, mode: 'rythme', tempoPct: 70, rythme: 0.9 })[0]).toMatch(/80 %/);
  expect(prochainPas({ ...base, precision: 0.97, mode: 'rythme', rythme: 0.5 })[0]).toMatch(/à l’heure/);
  expect(prochainPas({ ...base, precision: 0.85, mode: 'attente', mesures: [3, 7] })[0]).toMatch(/les mesures 3, 7/);
  const bas = prochainPas({ ...base, precision: 0.5, mode: 'rythme', tempoPct: 80, mesures: [4] });
  expect(bas[0]).toMatch(/60 %/);
  expect(bas.join(' ')).toMatch(/la mesure 4/);
  expect(bas.join(' ')).toMatch(/Facile/);
});
