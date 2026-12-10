import { Midi } from '@tonejs/midi';
import type { Chiffrage } from '../theory/duration';
import type { NoteBrute } from './pulsation';

export type ChiffrageTranscription = Extract<Chiffrage, '2/4' | '3/4' | '4/4' | '6/8'>;

export interface ReglagesQuantification {
  chiffrage: ChiffrageTranscription;
  /** Instants des temps (secondes) : noires, ou noires pointées en 6/8. */
  temps: number[];
  /** Indice (dans `temps`) du premier temps d'une mesure. */
  premier: number;
  grille: 'c' | 'dc';
  /** Note la plus grave de la main droite (MIDI). */
  separation: number;
  /** Notes plus faibles que ce seuil (0–127) ignorées. */
  velociteMin: number;
  /** Notes plus courtes que ce seuil (secondes) ignorées. */
  dureeMin: number;
  /** Indices des notes supprimées à la main. */
  exclues: Set<number>;
}

const PPQ = 480;
export const tempsParMesure = (c: ChiffrageTranscription) => (c === '6/8' ? 2 : Number(c[0]));
const ticksParTemps = (c: ChiffrageTranscription) => (c === '6/8' ? PPQ * 1.5 : PPQ);

/** Position d'un instant en temps (nombre réel), en suivant les temps (rubato compris). */
export function positionEnTemps(t: number, temps: number[]): number {
  const n = temps.length;
  if (n < 2) return 0;
  if (t <= temps[0]) return (t - temps[0]) / (temps[1] - temps[0]);
  if (t >= temps[n - 1]) return n - 1 + (t - temps[n - 1]) / (temps[n - 1] - temps[n - 2]);
  let lo = 0, hi = n - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (temps[m] <= t) lo = m; else hi = m; }
  return lo + (t - temps[lo]) / (temps[lo + 1] - temps[lo]);
}

/** Tempo médian des temps, en noires par minute. */
export function tempoMedian(temps: number[], c: ChiffrageTranscription): number {
  const ecarts = temps.slice(1).map((t, i) => t - temps[i]).sort((a, b) => a - b);
  if (!ecarts.length) return 90;
  const med = ecarts[Math.floor(ecarts.length / 2)];
  return (60 / med) * (c === '6/8' ? 1.5 : 1);
}

/** Les notes gardées après filtres et suppressions. */
export function notesGardees(notes: NoteBrute[], r: Pick<ReglagesQuantification, 'velociteMin' | 'dureeMin' | 'exclues'>): number[] {
  return notes.map((_, i) => i).filter((i) => !r.exclues.has(i) && notes[i].velocite >= r.velociteMin && notes[i].fin - notes[i].debut >= r.dureeMin);
}

/**
 * Notes brutes → fichier MIDI propre : notes calées sur la grille des temps (le rubato disparaît),
 * deux pistes (main droite, main gauche), tempo et mesure indiqués.
 */
export function quantifier(notes: NoteBrute[], r: ReglagesQuantification): { data: Uint8Array; tempo: number; mesures: number } {
  const parMesure = tempsParMesure(r.chiffrage);
  const tpt = ticksParTemps(r.chiffrage);
  const pas = r.grille === 'c' ? PPQ / 2 : PPQ / 4;
  const gardees = notesGardees(notes, r);
  // décalage : le premier temps choisi devient le début d'une mesure ; s'il y a des notes avant (levée), on ajoute des mesures devant
  const debutMin = Math.min(...gardees.map((i) => positionEnTemps(notes[i].debut, r.temps)), r.premier);
  const avant = Math.max(0, Math.ceil((r.premier - debutMin - 0.25) / parMesure));
  const origine = r.premier - avant * parMesure;
  const enTicks = (t: number) => Math.round(((positionEnTemps(t, r.temps) - origine) * tpt) / pas) * pas;

  const midi = new Midi();
  midi.header.setTempo(Math.round(tempoMedian(r.temps, r.chiffrage)));
  midi.header.timeSignatures.push({ ticks: 0, timeSignature: r.chiffrage === '6/8' ? [6, 8] : [parMesure, 4] });
  midi.header.update();
  const droite = midi.addTrack();
  droite.name = 'Main droite';
  const gauche = midi.addTrack();
  gauche.name = 'Main gauche';
  let finMax = 0;
  for (const i of gardees) {
    const n = notes[i];
    const debut = Math.max(0, enTicks(n.debut));
    const fin = Math.max(debut + pas, enTicks(n.fin));
    finMax = Math.max(finMax, fin);
    (n.midi >= r.separation ? droite : gauche).addNote({ midi: n.midi, ticks: debut, durationTicks: fin - debut, velocity: Math.min(1, Math.max(0.1, n.velocite / 127)) });
  }
  return { data: midi.toArray(), tempo: Math.round(tempoMedian(r.temps, r.chiffrage)), mesures: Math.ceil(finMax / (tpt * parMesure)) };
}
