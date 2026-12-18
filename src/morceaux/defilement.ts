/**
 * Défilement automatique de la partition, au rythme de la musique : chaque ligne passe sous les yeux au moment
 * où on la joue. Le temps (en noires) est converti en position verticale, ligne par ligne.
 */

/** Le temps (en noires) où commence chaque ligne ; une ligne sans note reprend le temps de la précédente. */
export function debutsDesLignes(moments: { temps: number; ligne: number }[], nbLignes: number): number[] {
  const debuts = Array.from({ length: nbLignes }, () => Infinity);
  for (const m of moments) if (m.ligne < nbLignes) debuts[m.ligne] = Math.min(debuts[m.ligne], m.temps);
  let prec = 0;
  return debuts.map((d) => (prec = Number.isFinite(d) ? Math.max(d, prec) : prec));
}

/**
 * Position verticale (dans la page) qui correspond au temps `t` : on avance d'une ligne à la suivante au fil du temps.
 * `ys` : haut de chaque ligne ; `yFin` : bas de la dernière ; `total` : durée du morceau en noires.
 */
export function positionAuTemps(t: number, debuts: number[], ys: number[], total: number, yFin: number): number {
  if (!debuts.length) return 0;
  if (t <= debuts[0]) return ys[0];
  for (let i = 0; i < debuts.length; i++) {
    const t1 = debuts[i + 1] ?? total;
    const y1 = ys[i + 1] ?? yFin;
    if (t < t1) return ys[i] + ((t - debuts[i]) / Math.max(1e-6, t1 - debuts[i])) * (y1 - ys[i]);
  }
  return yFin;
}

/** L'inverse : le temps (en noires) qui correspond à une position de la page. */
export function tempsALaPosition(y: number, debuts: number[], ys: number[], total: number, yFin: number): number {
  if (!debuts.length || y <= ys[0]) return debuts[0] ?? 0;
  for (let i = 0; i < debuts.length; i++) {
    const y1 = ys[i + 1] ?? yFin;
    const t1 = debuts[i + 1] ?? total;
    if (y < y1) return debuts[i] + ((y - ys[i]) / Math.max(1e-6, y1 - ys[i])) * (t1 - debuts[i]);
  }
  return total;
}
