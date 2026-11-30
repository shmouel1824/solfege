import { validateLesson, sentenceCount } from './validate';
import type { Lesson, Ecran } from './types';

const ids = ['nommer-note'];
const ecran = (id: string, extra: Partial<Ecran> = {}): Ecran => ({ id, texte: 'Une phrase.', ...extra });
const lesson = (ecrans: Ecran[], extra: Partial<Lesson> = {}): Lesson => ({
  id: 'x', niveau: 1, titre: 'T', resume: 'R', ecrans,
  serie: { generateurs: [{ id: 'nommer-note' }] },
  savoirPlus: [{ titre: 'A', texte: 'B.', source: 'Une source sérieuse' }],
  ...extra,
});
const five = [ecran('a'), ecran('b'), ecran('c'), ecran('d')];

it('compte les phrases', () => expect(sentenceCount('Une phrase. Deux ! Trois ?')).toBe(3));
it('leçon correcte', () => expect(validateLesson(lesson([...five, ecran('e')]), ids)).toEqual([]));
it('trop de phrases', () =>
  expect(validateLesson(lesson([...five, ecran('e1', { texte: 'Un. Deux. Trois. Quatre.' })]), ids)).toContain('Écran e1 : plus de 3 phrases.'));
it('note hors du piano', () =>
  expect(validateLesson(lesson([...five, ecran('e2', { defi: { consigne: 'Joue.', mode: 'une', attendu: ['Do8'] } })]), ids))
    .toContain('Écran e2 : note hors du piano (Do8).'));
it('note illisible', () =>
  expect(validateLesson(lesson([...five, ecran('e2', { piano: { de: 'Do3', a: 'H9' } })]), ids)).toContain('Écran e2 : note invalide (H9).'));
it('réponse de QCM hors bornes', () =>
  expect(validateLesson(lesson([...five, ecran('e3', { qcm: { question: 'Q ?', choix: ['a', 'b'], correct: 2, explication: 'E.' } })]), ids))
    .toContain('Écran e3 : réponse correcte invalide.'));
it('choix en double', () =>
  expect(validateLesson(lesson([...five, ecran('e3', { qcm: { question: 'Q ?', choix: ['a', 'a'], correct: 0, explication: 'E.' } })]), ids))
    .toContain('Écran e3 : choix en double.'));
it('identifiants en double', () =>
  expect(validateLesson(lesson([...five, ecran('a')]), ids)).toContain('Identifiant d’écran en double : a.'));
it('générateur inconnu', () =>
  expect(validateLesson(lesson([...five, ecran('e')], { serie: { generateurs: [{ id: 'xyz' as never }] } }), ids)).toContain('Générateur inconnu : xyz.'));
it('défi et QCM sur le même écran', () =>
  expect(validateLesson(lesson([...five, ecran('e4', {
    defi: { consigne: 'Joue.', mode: 'une', attendu: ['Do3'] },
    qcm: { question: 'Q ?', choix: ['a', 'b'], correct: 0, explication: 'E.' },
  })]), ids)).toContain('Écran e4 : un défi et un QCM sur le même écran.'));
it('nombre d’écrans', () => expect(validateLesson(lesson(five), ids)).toContain('La leçon doit avoir 5 à 9 écrans.'));
it('anecdote obligatoire', () =>
  expect(validateLesson(lesson([...five, ecran('e')], { savoirPlus: [] }), ids)).toContain('Il faut au moins une anecdote.'));
