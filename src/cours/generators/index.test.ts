import { GENERATORS, makeSerie, makePlacementTest } from './index';
import { seededRng } from '../../exercise/testRng';
import type { Lesson } from '../types';

const fake = (id: string, gen: Lesson['serie']['generateurs'][number]['id']): Lesson =>
  ({ id, niveau: 1, titre: id, resume: '', ecrans: [], serie: { generateurs: [{ id: gen }] }, savoirPlus: [] });
const NIVEAU_1_FACTICE = [fake('1.1', 'ligne-cle'), fake('1.2', 'nommer-note'), fake('1.3', 'jouer-octave'), fake('1.4', 'figure-nom')];

it('registre complet', () => {
  expect(Object.keys(GENERATORS).sort()).toEqual([
    'accord-nature', 'armure', 'comparer-durees', 'degre-accord', 'demi-ton', 'enharmonie', 'figure-duree', 'figure-nom',
    'intervalle-nom', 'jouer-accord', 'jouer-alteration', 'jouer-gamme', 'jouer-intervalle', 'jouer-note',
    'jouer-octave', 'ligne-cle', 'mesure-composee', 'mesure-temps', 'nommer-note', 'nuance-tempo', 'point-liaison', 'relative', 'ton',
  ]);
});
it('série de 10 questions, sans deux énoncés identiques de suite', () => {
  const s = makeSerie({ generateurs: [{ id: 'demi-ton' }, { id: 'ton' }] }, seededRng(1));
  expect(s).toHaveLength(10);
  for (let i = 1; i < s.length; i++) expect(s[i].enonce).not.toBe(s[i - 1].enonce);
  expect(makeSerie({ generateurs: [{ id: 'ton' }], nombre: 4 }, seededRng(2))).toHaveLength(4);
});
it('poids', () => {
  const s = makeSerie({ generateurs: [{ id: 'ton', poids: 9 }, { id: 'demi-ton', poids: 1 }], nombre: 200 }, seededRng(3));
  expect(s.filter((q) => q.generateur === 'ton').length).toBeGreaterThan(140);
});
it('test d’entrée : 12 questions, au moins 2 par leçon', () => {
  const t = makePlacementTest(NIVEAU_1_FACTICE, seededRng(2));
  expect(t).toHaveLength(12);
  for (const l of NIVEAU_1_FACTICE) expect(t.filter((q) => q.lessonId === l.id).length).toBeGreaterThanOrEqual(2);
});
