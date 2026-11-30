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
    expect(c.press(67, 90)).toBe('attente');
    expect(c.settle(151)).toBe('juste');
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

describe('ensemble : la fenêtre reste ouverte 150 ms', () => {
  it('une note étrangère jouée en dernier rend l’accord faux', () => {
    const c = createDefiChecker([60, 64, 67], 'ensemble', true);
    c.press(60, 0); c.press(64, 30);
    expect(c.press(67, 60)).toBe('attente');
    expect(c.press(69, 90)).toBe('faux');
  });
  it('l’accord complet est validé à la fin de la fenêtre', () => {
    const c = createDefiChecker([60, 64, 67], 'ensemble', true);
    c.press(60, 0); c.press(64, 30); c.press(67, 60);
    expect(c.settle(100)).toBeNull();
    expect(c.settle(151)).toBe('juste');
  });
  it('settle sans accord complet ne valide rien', () => {
    const c = createDefiChecker([60, 64, 67], 'ensemble', true);
    c.press(60, 0);
    expect(c.settle(200)).toBeNull();
  });
});
