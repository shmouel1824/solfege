import { porteeToStaff } from './portee';

it('espace les notes régulièrement à partir de x = 90', () => {
  const r = porteeToStaff({ layout: 'sol', notes: [{ note: 'Do3' }, { note: 'Ré3' }, { note: 'Mi3' }] }, 600);
  const xs = r.notes.map((n) => n.x);
  expect(xs[0]).toBeGreaterThanOrEqual(90);
  expect(xs[1]).toBeGreaterThan(xs[0]);
  expect(xs[2] - xs[1]).toBeCloseTo(xs[1] - xs[0]);
  expect(xs[2]).toBeLessThan(600);
});
it('barres et liaisons', () => {
  const r = porteeToStaff({ layout: 'sol', notes: [{ note: 'Do3', duree: 'noire' }, { note: 'Do3', duree: 'noire' }, { note: 'Mi3', duree: 'blanche' }], barres: [1], liaisons: [[0, 1]] }, 600);
  expect(r.barlines).toHaveLength(1);
  expect(r.barlines[0]).toBeGreaterThan(r.notes[1].x);
  expect(r.barlines[0]).toBeLessThan(r.notes[2].x);
  expect(r.ties).toEqual([['n0', 'n1']]);
  expect(r.notes[2].duree).toEqual({ figure: 'blanche' });
});
it('étiquettes et mise en avant', () => {
  const r = porteeToStaff({ layout: 'sol', notes: [{ note: 'Sol3', etiquette: 'Sol', enAvant: true }] }, 600);
  expect(r.notes[0]).toMatchObject({ label: 'Sol', highlight: true, state: 'idle' });
});
it('une barre finale reste sur la portée', () => {
  const r = porteeToStaff({ layout: 'sol', notes: ['noire', 'noire', 'noire', 'noire', 'blanche', 'blanche'].map((d) => ({ note: 'Si3', duree: d })), chiffrage: '4/4', barres: [3, 5] }, 640);
  expect(Math.max(...r.barlines)).toBeLessThanOrEqual(640 - 2);
  expect(r.barlines[1]).toBeGreaterThan(r.notes[5].x + 14);
});
