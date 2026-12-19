import { LESSONS, LEVELS, lessonById } from './index';
import { validateLesson } from '../validate';
import { GENERATORS } from '../generators';
import { createDefiChecker } from '../defi';
import { parsePitch, pitchToMidi } from '../../theory/pitch';

const ids = Object.keys(GENERATORS);
const midi = (n: string) => pitchToMidi(parsePitch(n));

describe.each([1, 2, 3, 4] as const)('niveau %i', (niveau) => {
  const lessons = LESSONS.filter((l) => l.niveau === niveau);
  it('4 leçons dans l’ordre', () => expect(lessons.map((l) => l.id)).toEqual([1, 2, 3, 4].map((i) => `${niveau}.${i}`)));
  it.each(lessons.map((l) => [l.id, l] as const))('%s : contenu valide', (_id, l) => expect(validateLesson(l, ids)).toEqual([]));
  it.each(lessons.map((l) => [l.id, l] as const))('%s : chaque défi est résoluble', (_id, l) => {
    for (const e of l.ecrans) if (e.defi) {
      const c = createDefiChecker(e.defi.attendu.map(midi), e.defi.mode, e.defi.octaveExacte ?? true);
      const verdicts = e.defi.mode === 'une' ? [c.press(midi(e.defi.attendu[0]), 0)] : e.defi.attendu.map((n, i) => c.press(midi(n), i * 10));
      if (e.defi.mode === 'ensemble') verdicts.push(c.settle(1000) ?? 'attente');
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

it('au moins 2 défis dans les leçons 1.2, 1.3, 2.1, 2.2, 3.1 à 3.4, 4.1 et 4.2', () => {
  for (const id of ['1.2', '1.3', '2.1', '2.2', '3.1', '3.2', '3.3', '3.4', '4.1', '4.2']) expect(lessonById(id)!.ecrans.filter((e) => e.defi).length).toBeGreaterThanOrEqual(2);
});
it('1.3 : « Joue le Do central » attend Do3', () => {
  expect(lessonById('1.3')!.ecrans.some((e) => e.defi?.consigne.includes('Do central') && e.defi.attendu[0] === 'Do3')).toBe(true);
});
it('2.2 : demi-ton au-dessus de Mi3 = Fa3, et Do♯3 / Ré♭3 = même touche', () => {
  const l = lessonById('2.2')!;
  expect(l.ecrans.some((e) => e.defi?.consigne.includes('demi-ton au-dessus de Mi3') && midi(e.defi.attendu[0]) === 65)).toBe(true);
  expect(l.ecrans.some((e) => e.defi && /Do♯3/.test(e.defi.consigne) && /Ré♭3/.test(e.defi.consigne) && e.defi.attendu.every((n) => midi(n) === 61))).toBe(true);
});
it('niveaux', () => expect(LEVELS.map((l) => l.titre)).toEqual(['Les bases', 'Altérations et rythme', 'Intervalles et gammes', 'Accords et expression']));

it('aucune mise en forme mal fermée (astérisques visibles)', () => {
  for (const l of LESSONS) {
    const texts = [...l.ecrans.flatMap((e) => [e.texte, e.defi?.consigne]), ...l.savoirPlus.map((a) => a.texte)];
    for (const t of texts) if (t) expect(t.replace(/\*\*[^*]+\*\*/g, '').replace(/\*[^*]+\*/g, ''), `${l.id} : ${t}`).not.toContain('*');
  }
});

describe('on n’interroge que sur ce qui a été appris', () => {
  const order = LESSONS.map((l) => l.id);
  const before = (id: string, ref: string) => order.indexOf(id) < order.indexOf(ref);
  it('pas de note pointée avant la leçon 2.4', () => {
    for (const l of LESSONS.filter((x) => before(x.id, '2.4'))) {
      for (const e of l.ecrans) {
        const d = [...(e.portee?.notes ?? []).map((n) => n.duree ?? ''), ...(e.ecoute?.rythme ?? [])].join(' ');
        expect(d, `${l.id}/${e.id}`).not.toMatch(/\.|pointé/);
      }
      for (const g of l.serie.generateurs) expect(g.params?.pointees, `${l.id} ${g.id}`).toBeFalsy();
    }
  });
  it('pas d’enharmonie avant la leçon 2.2', () => {
    for (const l of LESSONS.filter((x) => before(x.id, '2.2'))) expect(l.serie.generateurs.map((g) => g.id)).not.toContain('enharmonie');
  });
});

describe('exactitude des formulations', () => {
  it('le La4 n’est pas « juste au-dessus » du Do4', () => {
    const e = lessonById('1.3')!.ecrans.find((x) => x.id === 'defi-la4')!;
    expect(e.defi!.explication).not.toMatch(/juste au-dessus/);
  });
  it('Guido : ce sont les phrases de l’hymne qui montent, pas « chaque vers »', () => {
    const a = lessonById('1.2')!.savoirPlus[0];
    expect(a.texte).not.toMatch(/chaque vers/);
  });
  it('quand une écoute joue des notes (1 temps chacune), la portée n’affiche pas d’autres durées', () => {
    for (const l of LESSONS) for (const e of l.ecrans) {
      if (e.ecoute?.notes && !e.ecoute.durees && e.portee) for (const n of e.portee.notes) expect([undefined, 'noire'], `${l.id}/${e.id}`).toContain(n.duree);
    }
  });
});

describe('niveaux 3 et 4 : justesse musicale', () => {
  const defi = (id: string, ecran: string) => lessonById(id)!.ecrans.find((e) => e.id === ecran)!.defi!;
  it('gammes jouées : Sol majeur avec Fa♯, Ré majeur avec Fa♯ et Do♯, La mineur harmonique avec Sol♯', () => {
    expect(defi('3.2', 'defi-sol').attendu.map(midi)).toEqual([67, 69, 71, 72, 74, 76, 78, 79]);
    expect(defi('3.3', 'defi-gamme-re').attendu.map(midi)).toEqual([62, 64, 66, 67, 69, 71, 73, 74]);
    expect(defi('3.4', 'defi-la-harmonique').attendu.map(midi)).toEqual([69, 71, 72, 74, 76, 77, 80, 81]);
  });
  it('accords : Do majeur (4-3 demi-tons), La mineur (3-4), degrés IV et V de Do', () => {
    const ecarts = (ns: string[]) => ns.map(midi).slice(1).map((m, i) => m - midi(ns[i]));
    expect(ecarts(defi('4.1', 'defi-do').attendu)).toEqual([4, 3]);
    expect(ecarts(defi('4.1', 'defi-la-mineur').attendu)).toEqual([3, 4]);
    expect(defi('4.2', 'defi-iv').attendu).toEqual(['Fa3', 'La3', 'Do4']);
    expect(defi('4.2', 'defi-v').attendu).toEqual(['Sol3', 'Si3', 'Ré4']);
  });
  it('une écoute avec durées en a autant que de notes, et la portée affiche les mêmes durées', () => {
    for (const l of LESSONS) for (const e of l.ecrans) if (e.ecoute?.durees && e.portee?.notes.every((n) => n.duree)) {
      expect(e.portee.notes.map((n) => n.duree), `${l.id}/${e.id}`).toEqual(e.ecoute.durees);
    }
  });
});
