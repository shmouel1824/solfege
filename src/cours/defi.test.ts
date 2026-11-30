import { createDefiChecker } from './defi';

describe('une', () => {
  it('octave exacte', () => expect(createDefiChecker([60], 'une', true).press(72, 0)).toBe('faux'));
  it('nom seulement', () => expect(createDefiChecker([60], 'une', false).press(72, 0)).toBe('juste'));
  it('une note parmi plusieurs acceptées', () => expect(createDefiChecker([61, 64], 'une', true).press(64, 0)).toBe('juste'));
});
describe('suite', () => {
  it('dans l’ordre', () => {
    const c = createDefiChecker([60, 62, 64], 'suite', true);
    expect(c.press(60, 0)).toBe('attente');
    expect(c.press(62, 300)).toBe('attente');
    expect(c.press(64, 600)).toBe('juste');
  });
  it('une note fausse', () => {
    const c = createDefiChecker([60, 62, 64], 'suite', true);
    c.press(60, 0);
    expect(c.press(63, 200)).toBe('faux');
    expect(c.press(60, 300)).toBe('attente'); // on recommence
  });
});
describe('ensemble', () => {
  it('accord joué ensemble', () => {
    const c = createDefiChecker([60, 64, 67], 'ensemble', true);
    c.press(60, 0); c.press(64, 40);
    expect(c.press(67, 90)).toBe('juste');
  });
  it('arpège lent : jouer ensemble', () => {
    const c = createDefiChecker([60, 64, 67], 'ensemble', true);
    c.press(60, 0);
    expect(c.press(64, 400)).toBe('ensemble-requis');
  });
  it('note étrangère', () => {
    const c = createDefiChecker([60, 64, 67], 'ensemble', true);
    c.press(60, 0); c.press(64, 30);
    expect(c.press(66, 60)).toBe('faux');
  });
  it('reset', () => {
    const c = createDefiChecker([60, 64], 'ensemble', true);
    c.press(60, 0); c.reset();
    expect(c.press(64, 50)).toBe('attente');
  });
});
