/**
 * Trouver la pulsation d'un enregistrement transcrit : tempo, temps (un instant par temps, qui suit le rubato),
 * et premier temps de la mesure.
 */
export interface NoteBrute { debut: number; fin: number; midi: number; velocite: number }

/** Attaques regroupées (notes jouées ensemble à moins de 35 ms) avec leur poids. */
export function attaques(notes: NoteBrute[]): { t: number; poids: number; grave: number }[] {
  const tri = [...notes].sort((a, b) => a.debut - b.debut);
  const out: { t: number; poids: number; grave: number }[] = [];
  for (const n of tri) {
    const der = out[out.length - 1];
    const poids = 0.5 + n.velocite / 127;
    if (der && n.debut - der.t < 0.035) {
      der.poids += poids;
      der.grave = Math.min(der.grave, n.midi);
    } else out.push({ t: n.debut, poids, grave: n.midi });
  }
  return out;
}

/** Score d'une période (en secondes) : les attaques tombent-elles sur une grille de cette période ? */
function scorePeriode(a: { t: number; poids: number }[], p: number): { score: number; phase: number } {
  let meilleur = { score: -1, phase: 0 };
  const sigma = Math.min(0.05, p / 8);
  for (let k = 0; k < 24; k++) {
    const phase = (k / 24) * p;
    let s = 0;
    for (const x of a) {
      const r = (((x.t - phase) % p) + p) % p;
      const d = Math.min(r, p - r);
      s += x.poids * Math.exp(-(d * d) / (2 * sigma * sigma));
    }
    if (s > meilleur.score) meilleur = { score: s, phase };
  }
  return meilleur;
}

/**
 * Tempo global le plus probable (noires par minute, entre 40 et 200).
 * Les sous-divisions (croches) collent aussi à la grille : on préfère la plus lente des périodes qui explique
 * presque aussi bien les attaques, puis on la ramène dans une zone de tempo raisonnable.
 */
export function estimerTempo(notes: NoteBrute[]): number {
  const a = attaques(notes);
  if (a.length < 4) return 90;
  const total = a.reduce((s, x) => s + x.poids, 0);
  const cand: { bpm: number; score: number }[] = [];
  // fenêtres de 10 s (pas de 5 s) : chaque fenêtre a sa propre phase, ce qui tolère le rubato
  const fin = a[a.length - 1].t;
  const fenetres: (typeof a)[] = [];
  for (let d = a[0].t; d < fin; d += 5) fenetres.push(a.filter((x) => x.t >= d && x.t < d + 10));
  for (let bpm = 40; bpm <= 200; bpm += 1) {
    const score = fenetres.reduce((s, f) => s + (f.length ? scorePeriode(f, 60 / bpm).score : 0), 0) / Math.max(1, fenetres.length / 2);
    // préférence douce pour les tempos courants (autour de 100)
    const prior = Math.exp(-((Math.log2(bpm / 100)) ** 2) / (2 * 0.9 ** 2));
    cand.push({ bpm, score: (score / total) * (0.6 + 0.4 * prior) });
  }
  cand.sort((x, y) => y.score - x.score);
  let { bpm, score } = cand[0];
  // une période deux (ou trois) fois plus lente qui explique presque aussi bien les attaques → c'est sans doute elle, la noire
  // (les croches tombent aussi sur la grille rapide)
  while (bpm > 120) {
    const lent = [2, 3].map((k) => cand.find((c) => Math.abs(c.bpm - bpm / k) <= 1)).filter((c): c is { bpm: number; score: number } => !!c && c.bpm >= 50)
      .sort((x, y) => y.score - x.score)[0];
    if (!lent || lent.score < 0.6 * score) break;
    ({ bpm, score } = lent);
  }
  return bpm;
}

/**
 * Suit les temps un par un : chaque temps attendu se cale sur une attaque proche s'il y en a une,
 * et le tempo s'ajuste doucement (rubato). Renvoie les instants des temps, du premier son à la fin.
 */
export function suivreTemps(notes: NoteBrute[], bpm: number): number[] {
  const a = attaques(notes);
  if (!a.length) return [];
  const fin = Math.max(...notes.map((n) => n.fin));
  let p = 60 / bpm;
  const { phase } = scorePeriode(a, p);
  // premier temps : la première attaque proche de la grille
  let t = a[0].t;
  const ecart = ((((t - phase) % p) + p) % p);
  if (Math.min(ecart, p - ecart) > p / 4) t = a[0].t; // pas de meilleur repère : on part de la première note
  const temps = [t];
  while (t < fin) {
    const attendu = t + p;
    const fenetre = a.filter((x) => Math.abs(x.t - attendu) <= 0.3 * p);
    let suivant = attendu;
    if (fenetre.length) {
      const choix = fenetre.reduce((m, x) => (x.poids / (1 + Math.abs(x.t - attendu) * 20) > m.poids / (1 + Math.abs(m.t - attendu) * 20) ? x : m));
      suivant = choix.t;
    }
    p = Math.min(60 / 30, Math.max(60 / 240, 0.7 * p + 0.3 * (suivant - t)));
    t = suivant;
    temps.push(t);
  }
  return temps;
}

/** Les tapes de l'utilisateur, recalées sur l'attaque la plus proche (à 80 ms près). */
export function tempsDepuisTapes(tapes: number[], notes: NoteBrute[]): number[] {
  const a = attaques(notes);
  const tri = [...tapes].sort((x, y) => x - y);
  return tri.map((t) => {
    const proche = a.filter((x) => Math.abs(x.t - t) <= 0.08).sort((x, y) => Math.abs(x.t - t) - Math.abs(y.t - t))[0];
    return proche ? proche.t : t;
  });
}

/** Le temps qui commence la mesure : celui où la basse frappe le plus souvent (parmi les `parMesure` possibles). */
export function premierTemps(notes: NoteBrute[], temps: number[], parMesure: number): number {
  if (parMesure <= 1 || temps.length < parMesure) return 0;
  const a = attaques(notes);
  const scores = Array.from({ length: parMesure }, () => 0);
  temps.forEach((t, i) => {
    const x = a.find((y) => Math.abs(y.t - t) < 0.06);
    if (x) scores[i % parMesure] += x.poids * (x.grave < 60 ? 2 : 1) * (x.grave < 52 ? 1.5 : 1);
  });
  return scores.indexOf(Math.max(...scores));
}
