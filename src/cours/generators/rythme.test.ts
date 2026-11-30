import { RHYTHM_GENERATORS, noiresText, noiresPhrase } from './rythme';
import { checkInvariants } from './testkit';
import { seededRng } from '../../exercise/testRng';
import { beats, measureBeats, parseDuree, type Chiffrage } from '../../theory/duration';

describe.each(Object.entries(RHYTHM_GENERATORS))('%s', (_id, gen) => {
  it('respecte les invariants', () => checkInvariants(gen));
});
it('invariants avec silences et pointées', () => {
  checkInvariants(RHYTHM_GENERATORS['figure-nom'], { silences: true, pointees: true });
  checkInvariants(RHYTHM_GENERATORS['figure-duree'], { pointees: true });
});

it('noiresText', () => {
  expect([0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6].map(noiresText)).toEqual(['un quart', 'une demie', 'trois quarts', '1', '1 et demie', '2', '3', '4', '6']);
});
it('figure-duree : le bon choix correspond à la durée de la figure', () => {
  for (let s = 1; s <= 300; s++) {
    const q = RHYTHM_GENERATORS['figure-duree'](seededRng(s), { pointees: true });
    if (q.reponse.type !== 'choix') throw new Error();
    const d = parseDuree(q.portee!.notes[0].duree!);
    expect(q.reponse.choix[q.reponse.correct]).toBe(noiresText(beats(d)));
  }
});
it('mesure-temps : une seule figure complète la mesure', () => {
  for (let s = 1; s <= 500; s++) {
    const q = RHYTHM_GENERATORS['mesure-temps'](seededRng(s));
    if (q.reponse.type !== 'choix') throw new Error();
    if (!q.enonce.startsWith('Quelle figure complète')) continue;
    const shown = q.portee!.notes.reduce((t, n) => t + beats(parseDuree(n.duree!)), 0);
    const total = measureBeats(q.portee!.chiffrage as Chiffrage);
    const fits = q.reponse.choix.filter((c) => shown + beats(parseDuree(c)) === total);
    expect(fits).toEqual([q.reponse.choix[q.reponse.correct]]);
  }
});
it('point-liaison : la bonne réponse est la somme des durées', () => {
  for (let s = 1; s <= 300; s++) {
    const q = RHYTHM_GENERATORS['point-liaison'](seededRng(s));
    if (q.reponse.type !== 'choix') throw new Error();
    const sum = q.portee!.notes.reduce((t, n) => t + beats(parseDuree(n.duree!)), 0);
    expect(q.reponse.choix[q.reponse.correct]).toBe(noiresText(sum));
  }
});
it('comparer-durees : la réponse suit les durées', () => {
  for (let s = 1; s <= 300; s++) {
    const q = RHYTHM_GENERATORS['comparer-durees'](seededRng(s));
    if (q.reponse.type !== 'choix') throw new Error();
    const [a, b] = q.portee!.notes.map((n) => beats(parseDuree(n.duree!)));
    const expected = a > b ? 'la 1re' : b > a ? 'la 2de' : 'elles durent autant';
    expect(q.reponse.choix[q.reponse.correct]).toBe(expected);
  }
});

it('noiresPhrase : français correct dans les explications', () => {
  expect([0.25, 0.5, 0.75, 1, 1.5, 2, 2.5, 3, 6].map(noiresPhrase)).toEqual([
    'un quart de noire', 'une demi-noire', 'trois quarts de noire', 'une noire', 'une noire et demie', '2 noires', '2 noires et demie', '3 noires', '6 noires',
  ]);
});
it('les explications ne contiennent pas « demie noire » et commencent par une majuscule', () => {
  for (const g of Object.values(RHYTHM_GENERATORS)) for (let s = 1; s <= 200; s++) {
    const q = g(seededRng(s), { silences: true, pointees: true });
    expect(q.explication).not.toMatch(/demie noire|et demie noires/);
    expect(q.explication[0]).toBe(q.explication[0].toUpperCase());
  }
});
