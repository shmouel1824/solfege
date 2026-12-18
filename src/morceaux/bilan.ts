import type { ModeJeu } from './jeu';

/**
 * Les mesures où se sont concentrées les fautes (fausses notes et notes manquées), les plus fautives d'abord,
 * rangées ensuite dans l'ordre. `parId` : nombre de fautes par tête de note (celle du moment fautif).
 */
export function mesuresAFaire(
  parId: Record<string, number>,
  moments: { ids: string[]; mesure: number }[],
  max = 3,
): number[] {
  const mesureDe = new Map<string, number>();
  for (const m of moments) for (const id of m.ids) mesureDe.set(id, m.mesure);
  const fautes = new Map<number, number>();
  for (const [id, n] of Object.entries(parId)) {
    const mes = mesureDe.get(id);
    if (mes !== undefined && n > 0) fautes.set(mes, (fautes.get(mes) ?? 0) + n);
  }
  return [...fautes.entries()].sort((a, b) => b[1] - a[1] || a[0] - b[0]).slice(0, max).map(([m]) => m).sort((a, b) => a - b);
}

/** Le prochain pas conseillé, d'après le résultat de la partie. */
export function prochainPas(r: {
  precision: number; rythme?: number; mode: ModeJeu; tempoPct: number; mains: 'deux' | 'droite' | 'gauche'; facile: boolean; mesures: number[];
}): string[] {
  const out: string[] = [];
  const lesMesures = r.mesures.length ? `${r.mesures.length > 1 ? 'les mesures' : 'la mesure'} ${r.mesures.join(', ')}` : '';
  if (r.precision >= 0.95) {
    if (r.mode === 'attente') out.push('Les notes sont sûres : passez en mode « En rythme », à 60 % du tempo pour commencer.');
    else if (r.rythme !== undefined && r.rythme < 0.75) out.push('Toutes les notes sont justes, mais pas toujours à l’heure : comptez à voix haute et rejouez au même tempo.');
    else if (r.tempoPct < 100) out.push(`Bravo ! Montez le tempo à ${Math.min(120, r.tempoPct + 10)} %.`);
    else if (r.mains !== 'deux') out.push('Bravo ! Essayez maintenant les deux mains ensemble.');
    else if (r.facile) out.push('Bravo ! Essayez maintenant la partition originale.');
    else out.push('Magnifique ! Jouez-le pour quelqu’un, ou enregistrez-vous pour l’écouter.');
  } else if (r.precision >= 0.8) {
    out.push(lesMesures
      ? `Presque ! Travaillez ${lesMesures} seules, lentement, trois fois, puis rejouez tout le morceau.`
      : 'Presque ! Rejouez au même tempo en visant les notes justes plutôt que la vitesse.');
    if (r.rythme !== undefined && r.rythme < 0.6) out.push('Le rythme est encore fragile : comptez à voix haute, ou baissez le tempo de 10 %.');
  } else {
    if (r.mode === 'rythme') out.push(`Baissez le tempo (essayez ${Math.max(50, r.tempoPct - 20)} %) ou repassez en « Attendre ma note » pour déchiffrer tranquillement.`);
    else if (r.mains === 'deux') out.push('Travaillez une main à la fois (réglage « Je joue »), puis rassemblez-les.');
    else out.push('Prenez un extrait plus court (8 ou 16 notes) jusqu’à ce qu’il soit facile.');
    if (lesMesures) out.push(`Commencez par ${lesMesures} : ce sont elles qui coûtent le plus de fautes.`);
    if (!r.facile) out.push('La version 🪶 Facile peut aider à apprendre les notes principales d’abord.');
  }
  return out;
}
