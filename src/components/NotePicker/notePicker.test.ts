import { notesAffichees, plageEntre } from './notePicker';
import { pitchName } from '../../theory/pitch';

const base = { low: 60, high: 67, layout: 'sol' as const, accidentals: 'aucune' as const };

it('grand système de Do1 à Do5 : notes naturelles, le Do3 proposé sur les deux portées', () => {
  const n = notesAffichees(base);
  expect(n[0].midi).toBe(36);
  expect(n[n.length - 1].midi).toBe(84);
  expect(n.filter((x) => x.midi === 60).map((x) => x.clef)).toEqual(['fa', 'sol']);
  expect(n.every((x) => x.pitch.alter === 0)).toBe(true);
  expect(n.filter((x) => x.midi < 60).every((x) => x.clef === 'fa')).toBe(true);
});

it('avec des altérations, les notes altérées apparaissent aussi', () => {
  const n = notesAffichees({ ...base, accidentals: 'simples' });
  const noms = n.filter((x) => x.midi >= 60 && x.midi <= 62).map((x) => pitchName(x.pitch));
  expect(noms).toEqual(expect.arrayContaining(['Do3', 'Do♯3', 'Ré♭3', 'Ré3']));
});

it('la zone s’élargit à la plage actuelle (niveau Virtuose)', () => {
  const n = notesAffichees({ ...base, low: 21, high: 108, layout: 'grand' });
  expect(n[0].midi).toBe(21);
  expect(n[n.length - 1].midi).toBe(108);
});

it('clé d’ut : une seule portée', () => {
  const n = notesAffichees({ ...base, layout: 'ut3' });
  expect(new Set(n.map((x) => x.clef))).toEqual(new Set(['ut3']));
});

it('plage entre deux clics, dans n’importe quel ordre ; la clé suit les portées cliquées', () => {
  const n = notesAffichees(base);
  const sol = (m: number) => n.find((x) => x.midi === m && x.clef === 'sol')!;
  const fa = (m: number) => n.find((x) => x.midi === m && x.clef === 'fa')!;
  expect(plageEntre(sol(72), sol(60), 'sol')).toEqual({ low: 60, high: 72, layout: 'sol' });
  expect(plageEntre(fa(43), fa(60), 'sol')).toEqual({ low: 43, high: 60, layout: 'fa' });
  expect(plageEntre(fa(43), sol(72), 'sol')).toEqual({ low: 43, high: 72, layout: 'grand' });
  expect(plageEntre(sol(60), sol(64), 'ut3')).toEqual({ low: 60, high: 64, layout: 'ut3' });
});
