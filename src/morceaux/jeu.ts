import { measureBeats } from '../theory/duration';
import type { Partition } from './mise-en-page';

/** Qui joue quoi en sol + fa. */
export type Mains = 'deux' | 'droite' | 'gauche';
/** Attendre chaque note, ou jouer en rythme avec un métronome. */
export type ModeJeu = 'attente' | 'rythme';

export interface Etape {
  temps: number;
  /** Notes que l'élève doit jouer. */
  attendus: number[];
  /** Notes jouées par l'application (l'autre main). */
  auto: number[];
  /** Têtes de notes de la partition, par note jouée par l'élève. */
  ids: { midi: number; id: string }[];
  /** Toutes les têtes du moment (pour l'affichage). */
  tousIds: string[];
  ligne: number;
}

export interface Jeu {
  mode: ModeJeu;
  msParNoire: number;
  /** Durée du décompte (une mesure), en ms. */
  decompteMs: number;
  etapes: Etape[];
  /** Étape en cours (la prochaine à jouer). */
  index: number;
  /** Notes déjà jouées de l'étape en cours. */
  joues: number[];
  justes: number;
  erreurs: number;
  manquees: number;
  /** En rythme : notes jouées à ±120 ms. */
  alHeure: number;
  /** En rythme : moment du « top départ » (début du décompte). */
  demarreA?: number;
  /** Première note (attente) ou démarrage (rythme). */
  debutA?: number;
  fini: boolean;
  statuts: Record<string, 'ok' | 'err'>;
  parNote: Record<number, { ok: number; err: number }>;
  /** Fautes (fausses notes et notes manquées) par étape, repérée par la première tête de note du moment. */
  fautes?: Record<string, number>;
  /** En rythme : « m'attendre si je me trompe » — une faute ou un retard met le jeu en pause jusqu'à la bonne note. */
  attendre?: boolean;
  /** En pause (option `attendre`) : le temps est arrêté, rien n'est compté comme manqué. */
  enPause?: boolean;
  dernier?: { midi: number; juste: boolean; attendu?: number };
  seq: number;
}

export type ActionJeu =
  | { type: 'note'; midi: number; now: number }
  | { type: 'tick'; now: number }
  | { type: 'demarrer'; now: number };

/** Fenêtre « à l'heure » et fenêtre d'acceptation, en ms. */
export const A_L_HEURE_MS = 120;
export const toleranceMs = (msParNoire: number) => Math.min(300, msParNoire / 2);

export function etapesDe(p: Partition, mains: Mains): Etape[] {
  const parTemps = new Map<number, Etape>();
  for (const mo of p.moments) {
    const main = mo.ids[0][0] as 'd' | 'g';
    const eleve = mains === 'deux' || (mains === 'droite' && main === 'd') || (mains === 'gauche' && main === 'g');
    let e = parTemps.get(mo.temps);
    if (!e) { e = { temps: mo.temps, attendus: [], auto: [], ids: [], tousIds: [], ligne: mo.ligne }; parTemps.set(mo.temps, e); }
    e.tousIds.push(...mo.ids);
    if (mo.lieeAvant) continue; // note liée : on ne la rejoue pas
    mo.midis.forEach((midi, k) => {
      if (eleve) { e!.attendus.push(midi); e!.ids.push({ midi, id: mo.ids[k] }); } else e!.auto.push(midi);
    });
  }
  return [...parTemps.values()].sort((a, b) => a.temps - b.temps);
}

const prochaine = (etapes: Etape[], from: number) => {
  let i = from;
  while (i < etapes.length && etapes[i].attendus.length === 0) i++;
  return i;
};

export function creerJeu(p: Partition, mains: Mains, mode: ModeJeu, msParNoire: number, attendre = false): Jeu {
  const etapes = etapesDe(p, mains);
  const chiffrage = p.lignes[0]?.chiffrage ?? '4/4';
  const index = mode === 'attente' ? prochaine(etapes, 0) : 0;
  return {
    mode, msParNoire, decompteMs: measureBeats(chiffrage) * msParNoire, etapes, index, joues: [],
    justes: 0, erreurs: 0, manquees: 0, alHeure: 0, fini: index >= etapes.length,
    statuts: {}, parNote: {}, seq: 0, ...(attendre && mode === 'rythme' ? { attendre: true } : {}),
  };
}

/** Moment (ms) où l'étape doit être jouée, en rythme. */
export const momentDe = (j: Jeu, i: number) => (j.demarreA ?? 0) + j.decompteMs + j.etapes[i].temps * j.msParNoire;

function compter(j: Jeu, midi: number, ok: boolean): Record<number, { ok: number; err: number }> {
  const c = j.parNote[midi] ?? { ok: 0, err: 0 };
  return { ...j.parNote, [midi]: ok ? { ...c, ok: c.ok + 1 } : { ...c, err: c.err + 1 } };
}

/** L'étape en cours est terminée (ou abandonnée) : on note les manquées et on passe à la suivante. */
function fauter(j: Jeu, n = 1): Record<string, number> {
  const cle = j.etapes[j.index]?.tousIds[0];
  return cle === undefined || n <= 0 ? j.fautes ?? {} : { ...j.fautes, [cle]: (j.fautes?.[cle] ?? 0) + n };
}

function cloturer(j: Jeu, manquer: boolean): Jeu {
  const e = j.etapes[j.index];
  let s = j;
  if (manquer) {
    const restants = e.ids.filter((x) => !j.joues.includes(x.midi));
    const statuts = { ...s.statuts };
    let parNote = s.parNote;
    for (const r of restants) { statuts[r.id] = 'err'; parNote = compter({ ...s, parNote }, r.midi, false); }
    s = { ...s, statuts, parNote, manquees: s.manquees + restants.length, fautes: fauter(s, restants.length) };
  }
  const index = s.mode === 'attente' ? prochaine(s.etapes, s.index + 1) : s.index + 1;
  return { ...s, index, joues: [], fini: index >= s.etapes.length };
}

function avancerTemps(j: Jeu, now: number): Jeu {
  if (j.mode !== 'rythme' || j.demarreA === undefined) return j;
  const tol = toleranceMs(j.msParNoire);
  if (j.enPause) return j;
  let s = j;
  // « m'attendre » : une étape à jouer dont le moment est passé arrête le temps (les étapes sans note pour l'élève passent)
  if (s.attendre) {
    while (!s.fini && momentDe(s, s.index) + tol < now) {
      if (s.etapes[s.index].attendus.some((m) => !s.joues.includes(m))) return { ...s, enPause: true, seq: s.seq + 1 };
      s = cloturer(s, false);
    }
    return s;
  }
  while (!s.fini && momentDe(s, s.index) + tol < now) {
    s = cloturer(s, true);
  }
  return s;
}

function bonneNote(j: Jeu, midi: number, now: number): Jeu {
  const e = j.etapes[j.index];
  const id = e.ids.find((x) => x.midi === midi && !j.joues.includes(midi))!.id;
  const alHeure = j.mode === 'rythme' && Math.abs(now - momentDe(j, j.index)) <= A_L_HEURE_MS ? 1 : 0;
  const s: Jeu = {
    ...j, joues: [...j.joues, midi], justes: j.justes + 1, alHeure: j.alHeure + alHeure,
    statuts: { ...j.statuts, [id]: 'ok' }, parNote: compter(j, midi, true),
    dernier: { midi, juste: true }, seq: j.seq + 1, debutA: j.debutA ?? now,
  };
  return e.attendus.every((m) => s.joues.includes(m)) ? cloturer(s, false) : s;
}

export function jeuReducer(j: Jeu, a: ActionJeu): Jeu {
  switch (a.type) {
    case 'demarrer':
      return { ...j, demarreA: a.now, debutA: a.now };
    case 'tick':
      return avancerTemps(j, a.now);
    case 'note': {
      if (j.fini || (j.mode === 'rythme' && j.demarreA === undefined)) return j;
      let s = avancerTemps(j, a.now);
      if (s.fini) return s;
      const e = s.etapes[s.index];
      if (s.joues.includes(a.midi) && e.attendus.includes(a.midi)) return s; // déjà jouée : rien
      const dansEtape = e.attendus.includes(a.midi);
      if (s.attendre && s.enPause && dansEtape) {
        // reprise : le temps repart de cette note, jouée « à son moment »
        const demarreA = a.now - s.decompteMs - e.temps * s.msParNoire;
        const r = bonneNote({ ...s, enPause: false, demarreA }, a.midi, a.now);
        return { ...r, alHeure: s.alHeure }; // jouée après une attente : juste, mais pas « à l'heure »
      }
      if (s.mode === 'attente') {
        if (dansEtape) return bonneNote(s, a.midi, a.now);
      } else {
        const tol = toleranceMs(s.msParNoire);
        if (dansEtape && Math.abs(a.now - momentDe(s, s.index)) <= tol) return bonneNote(s, a.midi, a.now);
        // jouée un peu en avance pour l'étape suivante : l'étape en cours est perdue
        const n = s.index + 1;
        if (n < s.etapes.length && s.etapes[n].attendus.includes(a.midi) && Math.abs(a.now - momentDe(s, n)) <= tol) {
          s = cloturer(s, true);
          return bonneNote(s, a.midi, a.now);
        }
      }
      const attendu = e.attendus.find((m) => !s.joues.includes(m));
      return {
        ...s, ...(s.attendre ? { enPause: true } : {}), erreurs: s.erreurs + 1, parNote: attendu !== undefined ? compter(s, attendu, false) : s.parNote, fautes: fauter(s),
        dernier: { midi: a.midi, juste: false, attendu }, seq: s.seq + 1,
      };
    }
  }
}

export interface Resultat {
  precision: number;
  etoiles: 0 | 1 | 2 | 3;
  dureeMs: number;
  /** En rythme : part des notes justes jouées à l'heure. */
  rythme?: number;
  /** Notes les plus ratées. */
  faibles: { midi: number; err: number }[];
}

export function resultat(j: Jeu, now: number): Resultat {
  const total = j.justes + j.erreurs + j.manquees;
  const precision = total ? j.justes / total : 0;
  const etoiles = precision >= 0.95 ? 3 : precision >= 0.8 ? 2 : precision >= 0.6 ? 1 : 0;
  const faibles = Object.entries(j.parNote)
    .map(([midi, c]) => ({ midi: Number(midi), err: c.err }))
    .filter((x) => x.err > 0)
    .sort((a, b) => b.err - a.err)
    .slice(0, 5);
  return {
    precision, etoiles, dureeMs: Math.max(0, now - (j.debutA ?? now)), faibles,
    ...(j.mode === 'rythme' ? { rythme: j.justes ? j.alHeure / j.justes : 0 } : {}),
  };
}
