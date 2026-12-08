import { beats, measureBeats } from '../theory/duration';
import { midiToPitch, pitchName, pitchToMidi, type Pitch } from '../theory/pitch';
import { decomposer } from './importMidi';
import { dureesMesures, parseVoix, type Evenement } from './notation';
import type { Morceau } from './types';

/**
 * « Version facile » : des règles musicales, sans IA.
 * Niveau 1 (la musique reste la même) : transposer, main gauche réduite, accords réduits, zone.
 * Niveau 2 (le rythme change un peu) : pointés redressés, doubles croches allégées, notes répétées fusionnées.
 */
export interface Regles {
  transposer: boolean;
  mainGauche: boolean;
  accords: boolean;
  zone: boolean;
  pointes: boolean;
  doubles: boolean;
  repetees: boolean;
}
export const REGLES_FACILE: Regles = { transposer: true, mainGauche: true, accords: true, zone: true, pointes: false, doubles: false, repetees: false };
export const REGLES_TRES_FACILE: Regles = { ...REGLES_FACILE, pointes: true, doubles: true, repetees: true };
export const LIBELLES: Record<keyof Regles, { titre: string; niveau: 1 | 2 }> = {
  transposer: { titre: 'Transposer dans une tonalité facile (do majeur ou la mineur)', niveau: 1 },
  mainGauche: { titre: 'Main gauche : une basse par mesure', niveau: 1 },
  accords: { titre: 'Accords de la main droite : la note du haut', niveau: 1 },
  zone: { titre: 'Rapprocher d’une octave les notes hors de ma zone', niveau: 1 },
  pointes: { titre: 'Redresser les rythmes pointés', niveau: 2 },
  doubles: { titre: 'Alléger les doubles croches', niveau: 2 },
  repetees: { titre: 'Fusionner les notes répétées', niveau: 2 },
};

/** Événement de travail : en doubles croches (unités) dans sa mesure. */
export interface Ev { mesure: number; debut: number; duree: number; notes: Pitch[]; lie: boolean }

export const U = 4; // unités (doubles croches) par noire
const FIGURE_SIMPLE = new Set([1, 2, 3, 4, 6, 8, 12, 16]);

export function versEv(e: Evenement): Ev {
  return { mesure: e.mesure, debut: Math.round(e.debut * U), duree: Math.round(beats(e.duree) * U), notes: e.notes, lie: e.lie };
}

/** Réécrit une voix : notes et silences, mesures complètes, longues durées en figures liées. */
export function ecrireVoix(ev: Ev[], longueurs: number[]): string {
  return longueurs.map((len, k) => {
    const dansMesure = ev.filter((e) => e.mesure === k).sort((a, b) => a.debut - b.debut);
    const out: string[] = [];
    let t = 0;
    const poser = (texte: string | null, duree: number, lie: boolean) => {
      const figs = decomposer(duree);
      figs.forEach((f, i) => {
        if (texte === null) out.push(`-:${f}`);
        else out.push(`${texte}:${f}${i < figs.length - 1 || lie ? '~' : ''}`);
      });
    };
    for (const e of dansMesure) {
      if (e.debut > t) poser(null, e.debut - t, false);
      const duree = Math.min(e.duree, len - e.debut);
      if (duree <= 0) continue;
      poser(e.notes.length ? e.notes.map((p) => pitchName(p)).join('+') : null, duree, e.notes.length > 0 && e.lie);
      t = e.debut + duree;
    }
    if (t < len) poser(null, len - t, false);
    return out.join(' ');
  }).join(' | ');
}

const PROFILS = {
  majeur: [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88],
  mineur: [6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17],
};

/** Tonalité la plus probable (Krumhansl–Kessler), notes pondérées par leur durée. */
export function detecterTonalite(m: Morceau): { tonique: number; mode: 'majeur' | 'mineur' } {
  const h = new Array(12).fill(0);
  for (const v of [m.mainDroite, m.mainGauche]) {
    for (const e of parseVoix(v, m.chiffrage, m.levee)) for (const p of e.notes) h[((pitchToMidi(p) % 12) + 12) % 12] += beats(e.duree);
  }
  const moy = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
  const corr = (a: number[], b: number[]) => {
    const ma = moy(a), mb = moy(b);
    let n = 0, da = 0, db = 0;
    for (let i = 0; i < 12; i++) { n += (a[i] - ma) * (b[i] - mb); da += (a[i] - ma) ** 2; db += (b[i] - mb) ** 2; }
    return n / Math.sqrt(da * db || 1);
  };
  let best = { tonique: 0, mode: 'majeur' as 'majeur' | 'mineur', r: -Infinity };
  for (const mode of ['majeur', 'mineur'] as const) {
    for (let t = 0; t < 12; t++) {
      const r = corr(h, PROFILS[mode].map((_, i) => PROFILS[mode][(i - t + 12) % 12]));
      if (r > best.r + 1e-9) best = { tonique: t, mode, r };
    }
  }
  return { tonique: best.tonique, mode: best.mode };
}

const NOMS_TON = ['do', 'do♯', 'ré', 'mi♭', 'mi', 'fa', 'fa♯', 'sol', 'la♭', 'la', 'si♭', 'si'];

export function simplifier(m: Morceau, r: Regles, zone: { de: number; a: number }): { morceau: Morceau; appliquees: string[] } {
  const appliquees: string[] = [];
  const longueurs = dureesMesures(parseVoix(m.mainDroite, m.chiffrage, m.levee)).map((_, i) =>
    Math.round((i === 0 && m.levee ? m.levee : measureBeats(m.chiffrage)) * U));
  let d = parseVoix(m.mainDroite, m.chiffrage, m.levee).map(versEv);
  let g = parseVoix(m.mainGauche, m.chiffrage, m.levee).map(versEv);
  const respell = (ev: Ev[], f: (midi: number) => number) =>
    ev.map((e) => ({ ...e, notes: e.notes.map((p) => midiToPitch(f(pitchToMidi(p)), 'sharp')) }));

  // --- Niveau 1 ---
  if (r.transposer) {
    const ton = detecterTonalite(m);
    const cible = ton.mode === 'majeur' ? 0 : 9;
    const base = ((cible - ton.tonique) % 12 + 12) % 12;
    if (base !== 0) {
      const notesD = d.flatMap((e) => e.notes.map(pitchToMidi));
      const centre = (zone.de + zone.a) / 2;
      const moyD = notesD.length ? notesD.reduce((a, b) => a + b, 0) / notesD.length : centre;
      const decalage = [base, base - 12].sort((x, y) => Math.abs(moyD + x - centre) - Math.abs(moyD + y - centre))[0];
      d = respell(d, (x) => x + decalage);
      g = respell(g, (x) => x + decalage);
      appliquees.push(`Transposé de ${NOMS_TON[ton.tonique]} ${ton.mode} en ${ton.mode === 'majeur' ? 'do majeur' : 'la mineur'} (${decalage > 0 ? '+' : ''}${decalage} demi-tons)`);
    }
  }
  if (r.accords && d.some((e) => e.notes.length > 1)) {
    d = d.map((e) => (e.notes.length > 1 ? { ...e, notes: [e.notes.reduce((a, b) => (pitchToMidi(b) > pitchToMidi(a) ? b : a))] } : e));
    appliquees.push('Accords de la main droite réduits à la note du haut');
  }
  if (r.mainGauche && g.some((e) => e.notes.length)) {
    const nouvelle: Ev[] = [];
    longueurs.forEach((len, k) => {
      const premier = g.filter((e) => e.mesure === k && e.notes.length).sort((a, b) => a.debut - b.debut)[0];
      if (!premier) return;
      const basse = premier.notes.reduce((a, b) => (pitchToMidi(b) < pitchToMidi(a) ? b : a));
      nouvelle.push({ mesure: k, debut: 0, duree: len, notes: [basse], lie: false });
    });
    g = nouvelle;
    appliquees.push('Main gauche réduite à une basse par mesure');
  }
  if (r.zone && zone.a - zone.de >= 12) {
    let n = 0;
    d = d.map((e) => ({
      ...e,
      notes: e.notes.map((p) => {
        let x = pitchToMidi(p);
        if (x >= zone.de && x <= zone.a) return p;
        while (x > zone.a) x -= 12;
        while (x < zone.de) x += 12;
        if (x > zone.a) return p; // impossible de rentrer : on laisse
        n++;
        return midiToPitch(x, 'sharp');
      }),
    }));
    if (n) appliquees.push(`${n} note${n > 1 ? 's' : ''} rapprochée${n > 1 ? 's' : ''} d’une octave pour tenir dans votre zone`);
  }

  // --- Niveau 2 (dans une mesure, jamais sur des notes liées) ---
  const parMesure = (ev: Ev[], f: (liste: Ev[]) => Ev[]) =>
    longueurs.flatMap((_, k) => f(ev.filter((e) => e.mesure === k).sort((a, b) => a.debut - b.debut)));
  const libre = (e: Ev, prec?: Ev) => !e.lie && !(prec && prec.lie);

  if (r.pointes) {
    let n = 0;
    d = parMesure(d, (l) => {
      const out = l.map((e) => ({ ...e }));
      for (let i = 0; i + 1 < out.length; i++) {
        const a = out[i], b = out[i + 1];
        if (a.notes.length && b.notes.length && libre(a, out[i - 1]) && libre(b, a)
          && a.duree % 3 === 0 && b.duree * 3 === a.duree && b.debut === a.debut + a.duree) {
          const moitie = (a.duree + b.duree) / 2;
          a.duree = moitie; b.debut = a.debut + moitie; b.duree = moitie; n++;
        }
      }
      return out;
    });
    if (n) appliquees.push(`${n} rythme${n > 1 ? 's' : ''} pointé${n > 1 ? 's' : ''} redressé${n > 1 ? 's' : ''}`);
  }
  if (r.doubles) {
    let n = 0;
    d = parMesure(d, (l) => {
      const out: Ev[] = [];
      for (let i = 0; i < l.length; i++) {
        const a = l[i], b = l[i + 1];
        if (b && a.duree === 1 && b.duree === 1 && a.debut % 2 === 0 && b.debut === a.debut + 1
          && a.notes.length && libre(a, l[i - 1]) && libre(b, a)) {
          out.push({ ...a, duree: 2 }); i++; n++;
        } else out.push(a);
      }
      return out;
    });
    if (n) appliquees.push(`Doubles croches allégées (${n} note${n > 1 ? 's' : ''} de passage retirée${n > 1 ? 's' : ''})`);
  }
  if (r.repetees) {
    let n = 0;
    d = parMesure(d, (l) => {
      const out: Ev[] = [];
      for (const e of l) {
        const p = out[out.length - 1];
        const meme = p && p.notes.length === 1 && e.notes.length === 1 && pitchToMidi(p.notes[0]) === pitchToMidi(e.notes[0]);
        if (meme && p.debut + p.duree === e.debut && libre(e, p) && FIGURE_SIMPLE.has(p.duree + e.duree)) {
          p.duree += e.duree; n++;
        } else out.push({ ...e });
      }
      return out;
    });
    if (n) appliquees.push(`${n} note${n > 1 ? 's' : ''} répétée${n > 1 ? 's' : ''} fusionnée${n > 1 ? 's' : ''}`);
  }

  const cle = (Object.keys(r) as (keyof Regles)[]).filter((k) => r[k]).map((k) => k[0]).join('');
  return {
    morceau: {
      ...m,
      id: `${m.id}~facile-${cle || 'aucune'}`,
      titre: m.titre,
      mainDroite: ecrireVoix(d, longueurs),
      mainGauche: ecrireVoix(g, longueurs),
      ...(r.mainGauche ? { accompagnement: 'simplifiée, une basse par mesure.' } : {}),
    },
    appliquees,
  };
}
