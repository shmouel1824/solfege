import { render } from '@testing-library/react';
import { Staff, type StaffNote } from './Staff';
import type { Duree } from '../../theory/duration';
import { parsePitch } from '../../theory/pitch';

const n = (id: string, note: string, x: number, duree?: Duree, extra: Partial<StaffNote> = {}): StaffNote =>
  ({ id, pitch: parsePitch(note), x, state: 'idle', duree, ...extra });
const draw = (notes: StaffNote[], props: Record<string, unknown> = {}) =>
  render(<Staff layout="sol" width={600} notes={notes} {...props} />).container;

it('sans durée, le rendu de la lecture de notes ne change pas', () => {
  const c = draw([n('a', 'Ré♯3', 200)]);
  expect(c.innerHTML).toMatchSnapshot();
});
it('noire : tête noire et hampe', () => {
  const c = draw([n('a', 'Si3', 120, { figure: 'noire' })]);
  expect(c.textContent).toContain('');
  expect(c.querySelectorAll('.stem')).toHaveLength(1);
});
it('ronde : tête de ronde sans hampe', () => {
  const c = draw([n('a', 'Si3', 120, { figure: 'ronde' })]);
  expect(c.textContent).toContain('');
  expect(c.querySelectorAll('.stem')).toHaveLength(0);
});
it('blanche : tête blanche', () => expect(draw([n('a', 'Si3', 120, { figure: 'blanche' })]).textContent).toContain(''));
it('croche : crochet vers le haut sous la 3e ligne, vers le bas au-dessus', () => {
  expect(draw([n('a', 'Do3', 120, { figure: 'croche' })]).textContent).toContain('');
  expect(draw([n('a', 'Fa4', 120, { figure: 'croche' })]).textContent).toContain('');
  expect(draw([n('a', 'Do3', 120, { figure: 'double-croche' })]).textContent).toContain('');
});
it('silence : glyphe du soupir, sans tête de note', () => {
  const c = draw([n('a', 'Si3', 120, { figure: 'noire', silence: true })]);
  expect(c.textContent).toContain('');
  expect(c.textContent).not.toContain('');
});
it('point d’augmentation', () => expect(draw([n('a', 'Si3', 120, { figure: 'blanche', pointee: true })]).textContent).toContain(''));
it('chiffrage 3/4', () => {
  const t = draw([], { chiffrage: '3/4' }).textContent!;
  expect(t).toContain('');
  expect(t).toContain('');
});
it('barres et liaisons', () => {
  const c = draw([n('a', 'Si3', 120, { figure: 'noire' }), n('b', 'Si3', 200, { figure: 'noire' })], { barlines: [300], ties: [['a', 'b']] });
  expect(c.querySelectorAll('line.barline')).toHaveLength(1);
  expect(c.querySelectorAll('path.tie')).toHaveLength(1);
});
it('étiquette et mise en avant', () => {
  const c = draw([n('a', 'Do3', 120, undefined, { label: 'Do3', highlight: true })]);
  expect(c.textContent).toContain('Do3');
  expect(c.querySelector('.note--highlight')).not.toBeNull();
});
