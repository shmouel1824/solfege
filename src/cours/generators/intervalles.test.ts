import { INTERVAL_GENERATORS, arrivalName } from './intervalles';
import { checkInvariants, midiOf } from './testkit';
import { seededRng } from '../../exercise/testRng';

describe.each(Object.entries(INTERVAL_GENERATORS))('%s', (_id, gen) => {
  it('respecte les invariants', () => checkInvariants(gen));
});
it('enharmonies rares : invariants', () => checkInvariants(INTERVAL_GENERATORS.enharmonie, { rares: true }));

const parse = (enonce: string) => {
  const m = enonce.match(/Joue (un demi-ton|un ton) (au-dessus|au-dessous) de (\S+)\./);
  if (!m) throw new Error(enonce);
  return { size: m[1] === 'un ton' ? 2 : 1, dir: m[2] === 'au-dessus' ? 1 : -1, start: midiOf(m[3]) };
};
it.each(['demi-ton', 'ton'] as const)('%s : la bonne distance, dans le bon sens', (id) => {
  for (let s = 1; s <= 500; s++) {
    const q = INTERVAL_GENERATORS[id](seededRng(s));
    const { size, dir, start } = parse(q.enonce);
    expect(size).toBe(id === 'ton' ? 2 : 1);
    if (q.reponse.type !== 'piano') throw new Error();
    expect(q.reponse.attendu).toEqual([start + dir * size]);
  }
});
it('orthographe de la note d’arrivée', () => {
  expect(arrivalName('Mi3', 1, 1)).toBe('Fa3');
  expect(arrivalName('Si3', 1, 1)).toBe('Do4');
  expect(arrivalName('Do3', 1, 1)).toBe('Do♯3');
  expect(arrivalName('Fa3', 1, -1)).toBe('Mi3');
  expect(arrivalName('Ré3', 1, -1)).toBe('Ré♭3');
  expect(arrivalName('Mi3', 2, 1)).toBe('Fa♯3');
  expect(arrivalName('Do3', 2, -1)).toBe('Si♭2');
  expect(arrivalName('Do3', 2, 1)).toBe('Ré3');
});
it('l’explication nomme la note d’arrivée sans Mi♯', () => {
  for (let s = 1; s <= 500; s++) {
    const q = INTERVAL_GENERATORS['demi-ton'](seededRng(s));
    if (q.enonce === 'Joue un demi-ton au-dessus de Mi3.') {
      expect(q.explication).toContain('Fa3');
      expect(q.explication).not.toContain('Mi♯');
    }
  }
});
it('enharmonie : une seule bonne réponse, même touche, autre lettre', () => {
  for (const params of [undefined, { rares: true }]) {
    for (let s = 1; s <= 500; s++) {
      const q = INTERVAL_GENERATORS.enharmonie(seededRng(s), params);
      const asked = q.enonce.match(/Quel autre nom pour (\S+) \?/)![1];
      if (q.reponse.type !== 'choix') throw new Error();
      const pc = (n: string) => ((midiOf(`${n}3`) % 12) + 12) % 12;
      const same = q.reponse.choix.filter((c) => pc(c) === pc(asked));
      expect(same).toEqual([q.reponse.choix[q.reponse.correct]]);
      expect(same[0].slice(0, 2)).not.toBe(asked.slice(0, 2));
    }
  }
});
