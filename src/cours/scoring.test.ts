import { stars, mergeProgress, type LessonProgress } from './scoring';

it('étoiles', () => expect([0.95, 0.9, 0.89, 0.7, 0.5, 0.49, 0].map(stars)).toEqual([3, 3, 2, 2, 1, 0, 0]));

const p: LessonProgress = { id: '1.1', etat: 'terminee', meilleurScore: 0.9, etoiles: 3, dernierEcran: 4, misAJour: 1 };
it('ne baisse jamais le meilleur score', () => {
  const r = mergeProgress(p, { id: '1.1', meilleurScore: 0.6, etoiles: 1 });
  expect(r.etoiles).toBe(3);
  expect(r.meilleurScore).toBe(0.9);
});
it('création', () => expect(mergeProgress(undefined, { id: '2.1', etat: 'commencee', dernierEcran: 2 }))
  .toMatchObject({ id: '2.1', etat: 'commencee', meilleurScore: 0, etoiles: 0, dernierEcran: 2 }));
it('une leçon terminée ne redevient pas « commencée » ni « acquise »', () => {
  expect(mergeProgress(p, { id: '1.1', etat: 'commencee', dernierEcran: 1 }).etat).toBe('terminee');
  expect(mergeProgress(p, { id: '1.1', etat: 'acquise' }).etat).toBe('terminee');
});
it('« acquise » cède la place à « terminée » une fois la série faite', () => {
  const acq = mergeProgress(undefined, { id: '1.2', etat: 'acquise' });
  expect(mergeProgress(acq, { id: '1.2', etat: 'commencee' }).etat).toBe('acquise');
  expect(mergeProgress(acq, { id: '1.2', etat: 'terminee', meilleurScore: 0.8, etoiles: 2 }).etat).toBe('terminee');
});
