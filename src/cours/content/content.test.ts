import { LESSONS, LEVELS, lessonById } from './index';
import { validateLesson } from '../validate';
import { GENERATORS } from '../generators';
import { createDefiChecker } from '../defi';
import { parsePitch, pitchToMidi } from '../../theory/pitch';

const ids = Object.keys(GENERATORS);
const midi = (n: string) => pitchToMidi(parsePitch(n));

describe.each([1, 2] as const)('niveau %i', (niveau) => {
  const lessons = LESSONS.filter((l) => l.niveau === niveau);
  it('4 leçons dans l’ordre', () => expect(lessons.map((l) => l.id)).toEqual([1, 2, 3, 4].map((i) => `${niveau}.${i}`)));
  it.each(lessons.map((l) => [l.id, l] as const))('%s : contenu valide', (_id, l) => expect(validateLesson(l, ids)).toEqual([]));
  it.each(lessons.map((l) => [l.id, l] as const))('%s : chaque défi est résoluble', (_id, l) => {
    for (const e of l.ecrans) if (e.defi) {
      const c = createDefiChecker(e.defi.attendu.map(midi), e.defi.mode, e.defi.octaveExacte ?? true);
      const verdicts = e.defi.mode === 'une' ? [c.press(midi(e.defi.attendu[0]), 0)] : e.defi.attendu.map((n, i) => c.press(midi(n), i * 10));
      expect(verdicts[verdicts.length - 1]).toBe('juste');
    }
  });
  it.each(lessons.map((l) => [l.id, l] as const))('%s : notes citées valides et anecdotes sourcées', (_id, l) => {
    for (const e of l.ecrans) for (const t of [e.texte, e.defi?.consigne, e.qcm?.explication]) {
      for (const m of (t ?? '').matchAll(/\b(Do|Ré|Mi|Fa|Sol|La|Si)[♯♭]?-?\d\b/g)) expect(() => parsePitch(m[0])).not.toThrow();
    }
    expect(l.savoirPlus.length).toBeGreaterThanOrEqual(1);
    for (const a of l.savoirPlus) expect(a.source.length).toBeGreaterThan(10);
  });
});

it('au moins 2 défis dans les leçons 1.2, 1.3, 2.1 et 2.2', () => {
  for (const id of ['1.2', '1.3', '2.1', '2.2']) expect(lessonById(id)!.ecrans.filter((e) => e.defi).length).toBeGreaterThanOrEqual(2);
});
it('1.3 : « Joue le Do central » attend Do3', () => {
  expect(lessonById('1.3')!.ecrans.some((e) => e.defi?.consigne.includes('Do central') && e.defi.attendu[0] === 'Do3')).toBe(true);
});
it('2.2 : demi-ton au-dessus de Mi3 = Fa3, et Do♯3 / Ré♭3 = même touche', () => {
  const l = lessonById('2.2')!;
  expect(l.ecrans.some((e) => e.defi?.consigne.includes('demi-ton au-dessus de Mi3') && midi(e.defi.attendu[0]) === 65)).toBe(true);
  expect(l.ecrans.some((e) => e.defi && /Do♯3/.test(e.defi.consigne) && /Ré♭3/.test(e.defi.consigne) && e.defi.attendu.every((n) => midi(n) === 61))).toBe(true);
});
it('niveaux', () => expect(LEVELS.map((l) => l.titre)).toEqual(['Les bases', 'Altérations et rythme']));
