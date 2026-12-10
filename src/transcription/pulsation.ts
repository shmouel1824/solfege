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
 * Les temps, du premier son à la fin, choisis tous ensemble (programmation dynamique, méthode d'Ellis) :
 * la suite de temps qui tombe le plus souvent sur des attaques fortes, en gardant un tempo régulier
 * qui peut varier doucement (rubato). Une erreur locale ne fait pas dérailler la suite.
 */
export function suivreTemps(notes: NoteBrute[], bpm: number): number[] {
  const a = attaques(notes);
  if (!a.length) return [];
  const fin = Math.max(...notes.map((n) => n.fin));
  const P = 60 / bpm;
  const dt = 0.01;
  const N = Math.ceil((fin + P) / dt) + 1;
  // force des attaques, à 10 ms près (étalée sur ± 30 ms)
  const force = new Float64Array(N);
  for (const [j, x] of a.entries()) {
    const i0 = Math.round(x.t / dt);
    // une note suivie d'un long silence d'attaques (accent de durée) tombe souvent sur un temps
    const apres = (a[j + 1]?.t ?? x.t + P) - x.t;
    const agogique = 1 + Math.min(1, apres / P);
    for (let k = -3; k <= 3; k++) { const i = i0 + k; if (i >= 0 && i < N) force[i] += x.poids * agogique * Math.exp(-(k * k) / 4); }
  }
  const score = new Float64Array(N);
  const prec = new Int32Array(N).fill(-1);
  const moyenne = a.reduce((s, x) => s + x.poids, 0) / a.length;
  const raideur = 5 * moyenne; // pénalité quand l'écart entre deux temps s'éloigne de la période
  const debut = Math.round(a[0].t / dt);
  const cout = 0.3 * moyenne; // chaque temps « coûte » : pas de temps ajouté sans attaque qui le justifie
  for (let i = 0; i < N; i++) {
    const p = P / dt;
    let best = 0, arg = -1;
    for (let j = Math.round(i - 1.4 * p); j <= Math.round(i - 0.7 * p); j++) {
      if (j < debut || j < 0) continue;
      const r = Math.log((i - j) / p);
      const s = score[j] - raideur * r * r;
      if (arg < 0 || s > best) { best = s; arg = j; }
    }
    if (arg >= 0 && i * dt - a[0].t > 0.7 * p * dt) { score[i] = force[i] - cout + best; prec[i] = arg; } else score[i] = i >= debut - 3 ? force[i] : -1e9;
  }
  // le dernier temps : le meilleur score dans la dernière période
  const pf = P / dt;
  const iFin = Math.min(N - 1, Math.round(fin / dt));
  let i = iFin;
  for (let j = Math.max(0, Math.round(iFin - pf)); j <= iFin; j++) if (score[j] > score[i]) i = j;
  const temps: number[] = [];
  while (i >= 0) { temps.push(i * dt); i = prec[i]; }
  temps.reverse();
  // à la toute fin, la suite choisie tend à ajouter un temps pour gagner une dernière attaque : on refait
  // les deux derniers temps pas à pas, à la période locale, en se calant sur l'attaque la plus proche
  if (temps.length > 4) temps.length -= 2;
  while (temps[temps.length - 1] < fin) {
    const n = temps.length;
    const ecarts = temps.slice(Math.max(1, n - 4)).map((x, k) => x - temps[Math.max(1, n - 4) + k - 1]).sort((u, v) => u - v);
    const p = Math.min(1.4 * P, Math.max(0.7 * P, ecarts[Math.floor(ecarts.length / 2)] ?? P));
    const attendu = temps[n - 1] + p;
    const proche = a.filter((x) => Math.abs(x.t - attendu) <= 0.25 * p).sort((x, y) => Math.abs(x.t - attendu) - Math.abs(y.t - attendu))[0];
    temps.push(proche ? proche.t : attendu);
  }
  // recaler chaque temps sur l'attaque toute proche (précision des 10 ms)
  return temps.map((t) => { const x = a.find((y) => Math.abs(y.t - t) < 0.025); return x ? x.t : t; });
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

/**
 * Pour chaque temps : a-t-il l'air d'un premier temps de mesure ? La note la plus grave des environs y tombe
 * (`fenetre` temps de part et d'autre), et la basse y change par rapport au temps précédent.
 */
export function forceDesTemps(notes: NoteBrute[], temps: number[], fenetre: number): number[] {
  const tri = [...notes].sort((a, b) => a.debut - b.debut);
  const basses = temps.map((t, i) => {
    const fin = temps[i + 1] ?? t + (t - (temps[i - 1] ?? t - 0.5));
    let b = Infinity;
    for (const n of tri) { if (n.debut >= fin - 0.04) break; if (n.debut >= t - 0.04) b = Math.min(b, n.midi); }
    return b;
  });
  return temps.map((_, i) => {
    const b = basses[i];
    if (!Number.isFinite(b)) return 0;
    const autour = basses.slice(Math.max(0, i - fenetre + 1), i + fenetre);
    const minimum = Math.min(...autour);
    let s = b === minimum ? 1 : b - minimum <= 2 ? 0.5 : 0;
    const avant = basses.slice(Math.max(0, i - fenetre), i).filter(Number.isFinite).pop();
    if (avant !== undefined && avant % 12 !== b % 12) s += 0.5;
    return s;
  });
}

function phases(force: number[], parMesure: number): number[] {
  const somme = Array.from({ length: parMesure }, () => 0);
  const nb = Array.from({ length: parMesure }, () => 0);
  force.forEach((s, i) => { somme[i % parMesure] += s; nb[i % parMesure]++; });
  return somme.map((s, k) => s / Math.max(1, nb[k]));
}

/** Le temps qui commence la mesure (parmi les `parMesure` possibles). */
export function premierTemps(notes: NoteBrute[], temps: number[], parMesure: number): number {
  if (parMesure <= 1 || temps.length < parMesure) return 0;
  const p = phases(forceDesTemps(notes, temps, parMesure), parMesure);
  return p.indexOf(Math.max(...p));
}

/**
 * Tout en une fois : tempo (noires par minute), temps, mesure et premier temps.
 * La mesure proposée est 3/4 ou 4/4 : la 2/4 se lit très bien en 4/4, et la 6/8 se choisit à la main
 * (elle ne se distingue pas sûrement d'une 3/4 ou d'une 2/4 rapide à l'écoute des seules attaques).
 */
export function analyserPulsation(notes: NoteBrute[], tempo?: number): { chiffrage: '3/4' | '4/4'; bpm: number; temps: number[]; premier: number } {
  const bpm = tempo ?? estimerTempo(notes);
  const temps = suivreTemps(notes, bpm);
  if (temps.length < 8) return { chiffrage: '4/4', bpm, temps, premier: 0 };
  // la mesure dont le premier temps se distingue le mieux des autres temps
  const contraste = (L: number) => {
    const p = phases(forceDesTemps(notes, temps, L), L);
    const k = p.indexOf(Math.max(...p));
    const autres = p.filter((_, j) => j !== k);
    return p[k] - autres.reduce((s, x) => s + x, 0) / autres.length;
  };
  const c3 = contraste(3), c4 = contraste(4);
  const L = c3 >= 0.15 && c3 > 0.8 * c4 ? 3 : 4;
  return { chiffrage: L === 3 ? '3/4' : '4/4', bpm, temps, premier: premierTemps(notes, temps, L) };
}
