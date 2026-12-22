/**
 * Oreille musicale : progrès enregistrés sur l'appareil (réussite par note, notes confondues, séances)
 * et parcours guidé, où une nouvelle note s'ajoute quand les précédentes sont bien reconnues.
 */
import { classe, nomClasse, type ExerciceId, type ReglagesOreille } from './oreille';

export interface ProgresOreille {
  /** Par nom de note (0 = Do … 11 = Si) : réponses justes / total, pour « Quelle note ? » et la dictée. */
  parNote: Record<number, { ok: number; total: number }>;
  /** « 2>4 » : on attendait Ré (2), on a répondu Mi (4). */
  confusions: Record<string, number>;
  parExercice: Partial<Record<ExerciceId, { ok: number; total: number }>>;
  seances: { date: string; exercice: ExerciceId; ok: number; total: number; parcours?: number }[];
  /** Parcours guidé : étape atteinte et derniers résultats à cette étape. */
  parcours: { etape: number; recents: boolean[] };
}

const CLE = 'solfege.oreille.progres';
const clone = <T,>(x: T): T => JSON.parse(JSON.stringify(x));
export const progresVide = (): ProgresOreille => ({ parNote: {}, confusions: {}, parExercice: {}, seances: [], parcours: { etape: 0, recents: [] } });

export function lireProgres(): ProgresOreille {
  try {
    return normaliserProgres(JSON.parse(localStorage.getItem(CLE) ?? 'null'));
  } catch {
    return progresVide();
  }
}

/** Pour l'export de la progression (page Statistiques). */
export const exporterOreille = (): ProgresOreille => lireProgres();

/** Import : un objet mal formé est ignoré. */
export function importerOreille(x: unknown): void {
  if (!x || typeof x !== 'object' || Array.isArray(x)) return;
  ecrireProgres(normaliserProgres(x));
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function normaliserProgres(p: any): ProgresOreille {
  try {
    if (!p || typeof p !== 'object') return progresVide();
    const v = progresVide();
    return {
      parNote: p.parNote && typeof p.parNote === 'object' ? p.parNote : v.parNote,
      confusions: p.confusions && typeof p.confusions === 'object' ? p.confusions : v.confusions,
      parExercice: p.parExercice && typeof p.parExercice === 'object' ? p.parExercice : v.parExercice,
      seances: Array.isArray(p.seances) ? p.seances.slice(-30) : v.seances,
      parcours: p.parcours && Number.isInteger(p.parcours.etape) && Array.isArray(p.parcours.recents)
        ? { etape: Math.min(ETAPES.length - 1, Math.max(0, p.parcours.etape)), recents: p.parcours.recents.slice(-TAILLE_FENETRE) }
        : v.parcours,
    };
  } catch {
    return progresVide();
  }
}

export function ecrireProgres(p: ProgresOreille): void {
  try { localStorage.setItem(CLE, JSON.stringify(p)); } catch { /* stockage indisponible */ }
}

/** Enregistre une réponse. `paires` : (note attendue, note donnée) ; la donnée peut manquer. */
export function noterReponse(p: ProgresOreille, exercice: ExerciceId, juste: boolean, paires: [number, number | undefined][] = []): ProgresOreille {
  const n: ProgresOreille = clone(p);
  const e = n.parExercice[exercice] ?? { ok: 0, total: 0 };
  n.parExercice[exercice] = { ok: e.ok + (juste ? 1 : 0), total: e.total + 1 };
  for (const [attendue, donnee] of paires) {
    const c = classe(attendue);
    const bien = donnee !== undefined && classe(donnee) === c;
    const s = n.parNote[c] ?? { ok: 0, total: 0 };
    n.parNote[c] = { ok: s.ok + (bien ? 1 : 0), total: s.total + 1 };
    if (!bien && donnee !== undefined) {
      const k = `${c}>${classe(donnee)}`;
      n.confusions[k] = (n.confusions[k] ?? 0) + 1;
    }
  }
  return n;
}

export function noterSeance(p: ProgresOreille, exercice: ExerciceId, ok: number, total: number, etape?: number, date = new Date()): ProgresOreille {
  const n: ProgresOreille = clone(p);
  n.seances = [...n.seances, { date: date.toISOString(), exercice, ok, total, ...(etape !== undefined ? { parcours: etape } : {}) }].slice(-30);
  return n;
}

/** Les confusions les plus fréquentes, en clair : « Ré pris pour Mi (3 fois) ». */
export function confusionsPrincipales(p: ProgresOreille, n = 4): { attendue: number; donnee: number; fois: number; texte: string }[] {
  return Object.entries(p.confusions)
    .map(([k, fois]) => { const [a, d] = k.split('>').map(Number); return { attendue: a, donnee: d, fois, texte: `${nomClasse(a)} pris pour ${nomClasse(d)}` }; })
    .filter((c) => c.fois > 0)
    .sort((a, b) => b.fois - a.fois)
    .slice(0, n);
}

// ——— Parcours guidé ———

export interface Etape { titre: string; notes: number[]; conseil: string }

/** Une nouvelle note à chaque étape, en partant des repères les plus stables (Do et Sol). */
export const ETAPES: Etape[] = [
  { titre: 'Do et Sol', notes: [60, 67], conseil: 'Do, le point de départ ; Sol, la quinte, sonne « ouvert ». Comparez chaque note au Do de référence.' },
  { titre: 'Ajoutons Mi', notes: [60, 64, 67], conseil: 'Do-Mi-Sol : l’accord parfait. Mi est au milieu, à une tierce du Do.' },
  { titre: 'Ajoutons Ré', notes: [60, 62, 64, 67], conseil: 'Ré est tout près du Do : un petit pas, comme « Frè-re » dans Frère Jacques.' },
  { titre: 'Ajoutons Fa', notes: [60, 62, 64, 65, 67], conseil: 'Fa est juste au-dessus de Mi (un demi-ton) : il a envie de redescendre vers Mi.' },
  { titre: 'Ajoutons La', notes: [60, 62, 64, 65, 67, 69], conseil: 'La est un ton au-dessus de Sol : chantez « Sol-La » pour le retrouver.' },
  { titre: 'Ajoutons Si', notes: [60, 62, 64, 65, 67, 69, 71], conseil: 'Si, la sensible, est tout près du Do aigu : il donne envie de monter jusqu’au Do.' },
  { titre: 'La gamme et le Do aigu', notes: [60, 62, 64, 65, 67, 69, 71, 72], conseil: 'Toute la gamme de Do. Le Do aigu « ressemble » au Do grave : c’est l’octave.' },
  { titre: 'Une touche noire : Fa♯', notes: [60, 62, 64, 65, 66, 67, 69, 71, 72], conseil: 'Fa♯ est coincé entre Fa et Sol : il sonne tendu, il « tire » vers Sol.' },
  { titre: 'Une autre : Si♭', notes: [60, 62, 64, 65, 66, 67, 69, 70, 71, 72], conseil: 'Si♭ est un peu « bluesy » : un demi-ton sous le Si.' },
  { titre: 'Les 12 notes', notes: Array.from({ length: 13 }, (_, i) => 60 + i), conseil: 'Toutes les notes de l’octave : le défi complet. Prenez votre temps et comparez toujours au Do.' },
];

export const TAILLE_FENETRE = 20;
export const SEUIL = 0.85;

/** Réglages d'une séance du parcours. */
export function reglagesParcours(etape: number, base: Pick<ReglagesOreille, 'reponse' | 'duree'>): ReglagesOreille {
  const e = ETAPES[Math.min(ETAPES.length - 1, Math.max(0, etape))];
  return {
    exercice: 'note', notes: e.notes, octaveExacte: false, simultanees: 1, longueur: 3, intervalles: [3, 4, 5, 7, 12], sens: 'montant',
    accords: ['majeur', 'mineur'], duree: base.duree, reecoutes: -1, reference: 'chaque', reponse: base.reponse, questions: 10,
  };
}

/** Réussite récente à l'étape (sur les 20 dernières réponses) et passage à l'étape suivante. */
export function avancerParcours(p: ProgresOreille, juste: boolean): { progres: ProgresOreille; monte: boolean } {
  const n: ProgresOreille = clone(p);
  n.parcours.recents = [...n.parcours.recents, juste].slice(-TAILLE_FENETRE);
  const r = n.parcours.recents;
  const monte = r.length >= TAILLE_FENETRE && r.filter(Boolean).length / r.length >= SEUIL && n.parcours.etape < ETAPES.length - 1;
  if (monte) n.parcours = { etape: n.parcours.etape + 1, recents: [] };
  return { progres: n, monte };
}

export const reussiteRecente = (p: ProgresOreille) => {
  const r = p.parcours.recents;
  return { justes: r.filter(Boolean).length, total: r.length };
};
