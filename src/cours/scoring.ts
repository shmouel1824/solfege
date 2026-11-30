export function stars(score: number): 0 | 1 | 2 | 3 {
  return score >= 0.9 ? 3 : score >= 0.7 ? 2 : score >= 0.5 ? 1 : 0;
}

export type LessonState = 'a-faire' | 'commencee' | 'terminee' | 'acquise';
export interface LessonProgress {
  id: string;
  etat: LessonState;
  meilleurScore: number;
  etoiles: 0 | 1 | 2 | 3;
  dernierEcran: number;
  misAJour: number;
}

/** Fusionne une mise à jour : le meilleur score et les étoiles ne baissent jamais ; « terminée » est définitif. */
export function mergeProgress(prev: LessonProgress | undefined, update: Partial<LessonProgress> & { id: string }): LessonProgress {
  const base: LessonProgress = prev ?? { id: update.id, etat: 'a-faire', meilleurScore: 0, etoiles: 0, dernierEcran: 0, misAJour: 0 };
  let etat = base.etat;
  if (update.etat === 'terminee') etat = 'terminee';
  else if (update.etat === 'acquise') etat = base.etat === 'terminee' ? 'terminee' : 'acquise';
  else if (update.etat === 'commencee') etat = base.etat === 'a-faire' ? 'commencee' : base.etat;
  return {
    id: base.id,
    etat,
    meilleurScore: Math.max(base.meilleurScore, update.meilleurScore ?? 0),
    etoiles: Math.max(base.etoiles, update.etoiles ?? 0) as 0 | 1 | 2 | 3,
    dernierEcran: update.dernierEcran ?? base.dernierEcran,
    misAJour: Date.now(),
  };
}
