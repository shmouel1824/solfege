const BLACK = new Set([1, 3, 6, 8, 10]);
export function isBlack(midi: number): boolean {
  return BLACK.has(((midi % 12) + 12) % 12);
}

export interface KeyRect { midi: number; x: number; width: number; black: boolean }

/** Géométrie des touches ; une borne noire est étendue à la touche blanche voisine. */
export function keyLayout(low: number, high: number, totalWidth: number): KeyRect[] {
  if (isBlack(low)) low -= 1;
  if (isBlack(high)) high += 1;
  let whites = 0;
  for (let m = low; m <= high; m++) if (!isBlack(m)) whites++;
  const ww = totalWidth / whites;
  const bw = ww * 0.6;
  const keys: KeyRect[] = [];
  let wi = 0;
  for (let m = low; m <= high; m++) {
    if (isBlack(m)) keys.push({ midi: m, x: wi * ww - bw / 2, width: bw, black: true });
    else keys.push({ midi: m, x: wi++ * ww, width: ww, black: false });
  }
  return keys;
}

/**
 * Plage affichée pour un piano de `widthOctaves` octaves (0 = clavier complet).
 * Ne bouge pas si la cible est déjà visible ; sinon se cale sur l'octave (Do..Si) de la cible.
 */
export function visibleRange(
  target: number, widthOctaves: number, current: [number, number], bounds: [number, number],
): [number, number] {
  if (widthOctaves <= 0) return [bounds[0], bounds[1]];
  if (target >= current[0] && target <= current[1] && current[1] - current[0] + 1 === widthOctaves * 12) return current;
  const span = widthOctaves * 12;
  let low = Math.floor(target / 12) * 12 - Math.floor((widthOctaves - 1) / 2) * 12;
  let high = low + span - 1;
  if (low < bounds[0]) { low = bounds[0]; high = Math.min(bounds[1], low + span - 1); }
  if (high > bounds[1]) { high = bounds[1]; low = Math.max(bounds[0], high - span + 1); }
  return [low, high];
}
