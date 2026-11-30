/** Demi-interligne en pixels (un « pas » de portée). */
export const STEP_PX = 6;
/** Interligne (espace entre deux lignes). */
export const SPACE_PX = STEP_PX * 2;

/** Ordonnée d'un pas, la 5e ligne (pas 8) étant à staffTopY. */
export function stepToY(step: number, staffTopY: number): number {
  return staffTopY + (8 - step) * STEP_PX;
}

/** Pas des lignes supplémentaires nécessaires pour une note placée au pas donné. */
export function ledgerSteps(step: number): number[] {
  const out: number[] = [];
  for (let s = -2; s >= step; s -= 2) out.push(s);
  for (let s = 10; s <= step; s += 2) out.push(s);
  return out;
}
