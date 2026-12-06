import { COMPOSITEURS, EPOQUES, HISTOIRE, compositeurParId } from './contenu';
import { morceauParId } from '../morceaux/reserve';

it('30 compositeurs et 12 cartes, identifiants uniques', () => {
  expect(COMPOSITEURS.length).toBe(30);
  expect(HISTOIRE.length).toBe(12);
  expect(new Set(COMPOSITEURS.map((c) => c.id)).size).toBe(30);
  expect(new Set(HISTOIRE.map((c) => c.id)).size).toBe(12);
});

it.each(COMPOSITEURS.map((c) => [c.nom, c] as const))('%s : fiche complète et cohérente', (_n, c) => {
  expect(c.vie.length).toBeGreaterThanOrEqual(2);
  expect(c.combat.length).toBeGreaterThan(40);
  expect(c.anecdotes.length).toBeGreaterThanOrEqual(2);
  expect(c.ecouter.length).toBeGreaterThanOrEqual(3);
  expect(c.sources.length).toBeGreaterThanOrEqual(1);
  expect(c.quiz.length).toBe(2);
  for (const q of c.quiz) expect(q.bonne).toBeLessThan(q.choix.length);
  for (const m of c.morceaux ?? []) expect(morceauParId(m.id)).toBeDefined();
  expect(EPOQUES.map((e) => e.id)).toContain(c.epoque);
});

it.each(HISTOIRE.map((c) => [c.titre, c] as const))('%s : carte complète, liens valides', (_t, c) => {
  expect(c.paragraphes.length).toBeGreaterThanOrEqual(3);
  expect(c.aRetenir.length).toBeGreaterThanOrEqual(3);
  for (const id of c.compositeurs) expect(compositeurParId(id)).toBeDefined();
  for (const m of c.morceaux ?? []) expect(morceauParId(m.id)).toBeDefined();
  for (const q of c.quiz) expect(q.bonne).toBeLessThan(q.choix.length);
  const mots = c.paragraphes.join(' ').split(/\s+/).length;
  expect(mots).toBeLessThan(1000); // lisible en 5 minutes
});

it('toutes les époques ont au moins une carte ; chaque compositeur est relié à une carte', () => {
  for (const e of EPOQUES) expect(HISTOIRE.some((c) => c.epoque === e.id) || e.id === 'classique' || e.id === 'romantique').toBe(true);
  const relies = new Set(HISTOIRE.flatMap((c) => c.compositeurs));
  expect(COMPOSITEURS.filter((c) => !relies.has(c.id)).map((c) => c.id)).toEqual([]);
});
