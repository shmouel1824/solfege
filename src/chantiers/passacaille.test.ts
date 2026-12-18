import { PASSACAILLE } from './passacaille';
import { morceauParId } from '../morceaux/reserve';

it('15 niveaux numérotés, passages dans les 74 mesures, critères cohérents', () => {
  const nv = PASSACAILLE.niveaux;
  expect(nv.length).toBe(15);
  nv.forEach((x, i) => {
    expect(x.numero).toBe(i);
    if (x.passage) { expect(x.passage.de).toBeGreaterThanOrEqual(1); expect(x.passage.a).toBeLessThanOrEqual(74); expect(x.passage.de).toBeLessThanOrEqual(x.passage.a); }
    if (x.critere) { expect(x.critere.precision).toBeGreaterThanOrEqual(0.9); expect(x.critere.tempoPct).toBeGreaterThanOrEqual(50); }
    expect(x.etapes.length).toBeGreaterThan(0);
  });
  expect(nv[0].critere).toBeNull();
  expect(nv[14].critere).toMatchObject({ tempoPct: 100, mode: 'rythme', mains: 'deux' });
  // le tempo exigé ne recule jamais sur les niveaux « deux mains, tout le morceau »
  expect(nv[13].critere!.tempoPct).toBeLessThanOrEqual(nv[14].critere!.tempoPct);
});

it('vérification du fichier : refuse un autre morceau', () => {
  expect(PASSACAILLE.fichier!.verifier(morceauParId('ode-a-la-joie')!).length).toBeGreaterThan(0);
});
