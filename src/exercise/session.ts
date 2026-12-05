import { pitchToMidi, type Pitch } from '../theory/pitch';
import { nextPitch, type Rng } from './generator';
import { settingsKey, type ReadingSettings } from './settings';

export interface SessionNote {
  id: string;
  pitch: Pitch;
  /** Temps actif (ms) à l'apparition. */
  spawnedAt: number;
  x: number;
  status: 'pending' | 'ok' | 'missed';
  /** Mode flash : la note est cachée quand elapsedMs dépasse cette valeur. */
  shownUntil?: number;
  /** Temps actif où la note est devenue la cible. */
  targetAt?: number;
  answeredAt?: number;
  errors: number;
}

export interface SessionState {
  settings: ReadingSettings;
  notes: SessionNote[];
  targetId: string | null;
  elapsedMs: number;
  paused: boolean;
  started: boolean;
  finished: boolean;
  correct: number;
  wrong: number;
  missed: number;
  lastFeedback: { midi: number; kind: 'ok' | 'err'; expected: number; seq: number } | null;
  /** Interne. */
  rng: Rng;
  weights?: Map<number, number>;
  lastTickAt: number;
  viewWidth: number;
  spawned: number;
  resolved: number;
  distanceSinceSpawn: number;
  history: SessionNote[];
  /** Vitesse, flash ou nombre de notes changés en cours de séance : pas de record. */
  adjusted: boolean;
  /** Mode flash : nombre de « Montre-moi la note » (chacun compte une erreur). */
  hints: number;
  /** Vitesse adaptative : multiplicateur de la vitesse choisie (1 sinon). */
  speedFactor: number;
}

export type SessionAction =
  | { type: 'start'; now: number; viewWidth?: number }
  | { type: 'answer'; midi: number; now: number }
  | { type: 'tick'; now: number; viewWidth: number }
  | { type: 'pause'; now: number }
  | { type: 'resume'; now: number }
  /** Recommencer : remplace la séance par une neuve (non démarrée). */
  | { type: 'reset'; fresh: SessionState }
  /** Réglages de confort changés en cours de séance (les autres clés sont ignorées). */
  | { type: 'adjust'; patch: Partial<ReadingSettings> }
  /** Mode flash : réafficher la note cible cachée (pénalité : une erreur). */
  | { type: 'reveal'; now: number };

/** Abscisse de sortie en mode défilant : en dessous, la note est manquée. */
export const MISS_X = 72;
/** « Attendre ma note » : la cible s'arrête ici, juste avant la zone manquée. */
export const WAIT_X = MISS_X + 40;
/** Distance (px) sur laquelle le tapis ralentit avant le point d'arrêt. */
const SLOW_ZONE = 120;
const FACTOR_MIN = 0.5;
const FACTOR_MAX = 1.5;

/** Vitesse réelle du défilement (vitesse choisie × facteur adaptatif). */
export function effectiveSpeed(st: SessionState): number {
  return Math.round(st.settings.speed * st.speedFactor);
}

function adapt(st: SessionState, mult: number): SessionState {
  if (!st.settings.adaptiveSpeed || st.settings.mode !== 'defilant') return st;
  return { ...st, speedFactor: Math.min(FACTOR_MAX, Math.max(FACTOR_MIN, st.speedFactor * mult)) };
}
const DEFAULT_VIEW = 800;

export function isCorrect(expected: Pitch, playedMidi: number, exactOctave: boolean): boolean {
  const e = pitchToMidi(expected);
  return exactOctave ? e === playedMidi : (((e - playedMidi) % 12) + 12) % 12 === 0;
}

export function scrollSpacing(speed: number): number {
  return Math.max(120, (240 * 60) / speed);
}

export function createSession(settings: ReadingSettings, rng: Rng, weights?: Map<number, number>): SessionState {
  return {
    settings, notes: [], targetId: null, elapsedMs: 0, paused: false, started: false, finished: false,
    correct: 0, wrong: 0, missed: 0, lastFeedback: null,
    rng, weights, lastTickAt: 0, viewWidth: DEFAULT_VIEW, spawned: 0, resolved: 0, distanceSinceSpawn: 0, history: [], adjusted: false, hints: 0, speedFactor: 1,
  };
}

function spawn(st: SessionState): SessionState {
  if (st.spawned >= st.settings.noteCount) return st;
  const prev = st.notes[st.notes.length - 1]?.pitch ?? st.history[st.history.length - 1]?.pitch;
  const pitch = nextPitch(st.settings, st.rng, prev, st.weights);
  const scrolling = st.settings.mode === 'defilant';
  const note: SessionNote = {
    id: `n${st.spawned + 1}`,
    pitch,
    spawnedAt: st.elapsedMs,
    x: scrolling ? st.viewWidth : st.viewWidth / 2,
    status: 'pending',
    errors: 0,
    shownUntil: st.settings.mode === 'flash' ? st.elapsedMs + st.settings.flashMs : undefined,
  };
  return { ...st, notes: [...st.notes, note], spawned: st.spawned + 1 };
}

/** Recalcule la cible : la plus ancienne note en attente. */
function retarget(st: SessionState): SessionState {
  const t = st.notes.find((n) => n.status === 'pending');
  if (!t) return { ...st, targetId: null };
  if (t.targetAt === undefined) {
    const notes = st.notes.map((n) => (n === t ? { ...n, targetAt: st.elapsedMs } : n));
    return { ...st, notes, targetId: t.id };
  }
  return { ...st, targetId: t.id };
}

/** Réglages modifiables sans relancer la séance. */
export const LIVE_KEYS = ['speed', 'flashMs', 'noteCount', 'timer', 'showKeyLabels', 'pianoOctaves', 'waitForNote', 'adaptiveSpeed', 'dimUpcoming'] as const;
/** Parmi eux, ceux qui changent la difficulté (et donc la comparaison des records). */
const SCORED_KEYS = ['speed', 'flashMs', 'noteCount', 'waitForNote', 'adaptiveSpeed'] as const;

function adjust(st: SessionState, patch: Partial<ReadingSettings>): SessionState {
  const next = { ...st.settings };
  for (const k of LIVE_KEYS) if (patch[k] !== undefined) (next as Record<string, unknown>)[k] = patch[k];
  next.noteCount = Math.max(next.noteCount, st.spawned, 1);
  const changed = SCORED_KEYS.some((k) => next[k] !== st.settings[k]);
  return checkFinished({ ...st, settings: next, adjusted: st.adjusted || (st.started && changed) });
}

function checkFinished(st: SessionState): SessionState {
  return st.resolved >= st.settings.noteCount ? { ...st, finished: true, targetId: null } : st;
}

/** Fait avancer le temps actif (et le défilement) jusqu'à `now`. */
function advance(st: SessionState, now: number): SessionState {
  const dt = Math.max(0, now - st.lastTickAt);
  let s: SessionState = { ...st, lastTickAt: now, elapsedMs: st.elapsedMs + dt };
  if (s.settings.mode !== 'defilant' || dt === 0) return s;

  let dx = (s.settings.speed * s.speedFactor * dt) / 1000;
  if (s.settings.waitForNote) {
    const t = s.notes.find((n) => n.id === s.targetId && n.status === 'pending');
    if (t) {
      const room = t.x - WAIT_X;
      if (room <= 0) dx = 0;
      else if (room < SLOW_ZONE) dx = Math.min(room, dx * Math.max(0.15, room / SLOW_ZONE));
      else dx = Math.min(dx, room);
    }
  }
  if (dx === 0) return s;
  let missed = 0;
  const archived: SessionNote[] = [];
  const notes: SessionNote[] = [];
  for (const n of s.notes) {
    let m = { ...n, x: n.x - dx };
    if (m.status === 'pending' && m.x < MISS_X) { m = { ...m, status: 'missed' }; missed++; }
    if (m.status !== 'pending' && m.x < MISS_X - 30) archived.push(m);
    else notes.push(m);
  }
  s = { ...s, notes, history: [...s.history, ...archived], missed: s.missed + missed, resolved: s.resolved + missed, distanceSinceSpawn: s.distanceSinceSpawn + dx };
  for (let i = 0; i < missed; i++) s = adapt(s, 0.85);
  const spacing = scrollSpacing(s.settings.speed);
  while (s.distanceSinceSpawn >= spacing && s.spawned < s.settings.noteCount) {
    s = spawn({ ...s, distanceSinceSpawn: s.distanceSinceSpawn - spacing });
  }
  return checkFinished(retarget(s));
}

export function sessionReducer(st: SessionState, a: SessionAction): SessionState {
  switch (a.type) {
    case 'reset':
      return a.fresh;
    case 'adjust':
      return adjust(st, a.patch);
    case 'reveal': {
      if (!st.started || st.paused || st.finished || st.settings.mode !== 'flash') return st;
      const s = advance(st, a.now);
      const t = s.notes.find((n) => n.id === s.targetId);
      if (!t || s.finished || t.shownUntil === undefined || s.elapsedMs <= t.shownUntil) return s;
      const shown = { ...t, shownUntil: s.elapsedMs + s.settings.flashMs, errors: t.errors + 1 };
      return { ...s, notes: s.notes.map((n) => (n.id === t.id ? shown : n)), wrong: s.wrong + 1, hints: s.hints + 1 };
    }
    case 'start': {
      if (st.started) return st;
      return retarget(spawn({ ...st, started: true, lastTickAt: a.now, viewWidth: a.viewWidth ?? st.viewWidth }));
    }
    case 'pause':
      if (!st.started || st.paused || st.finished) return st;
      return { ...advance(st, a.now), paused: true };
    case 'resume':
      if (!st.paused) return st;
      return { ...st, paused: false, lastTickAt: a.now };
    case 'tick': {
      if (!st.started || st.paused || st.finished) return st;
      return advance({ ...st, viewWidth: a.viewWidth }, a.now);
    }
    case 'answer': {
      if (!st.started || st.paused || st.finished) return st;
      let s = advance(st, a.now);
      const t = s.notes.find((n) => n.id === s.targetId);
      if (!t || s.finished) return s;
      const expected = pitchToMidi(t.pitch);
      const seq = (s.lastFeedback?.seq ?? 0) + 1;
      if (!isCorrect(t.pitch, a.midi, s.settings.exactOctave)) {
        const notes = s.notes.map((n) => (n.id === t.id ? { ...n, errors: n.errors + 1 } : n));
        return adapt({ ...s, notes, wrong: s.wrong + 1, lastFeedback: { midi: a.midi, kind: 'err', expected, seq } }, 0.92);
      }
      const done = { ...t, status: 'ok' as const, answeredAt: s.elapsedMs };
      if (s.settings.mode === 'defilant') {
        s = { ...s, notes: s.notes.map((n) => (n.id === t.id ? done : n)) };
      } else {
        s = { ...s, notes: [], history: [...s.history, done] };
      }
      s = { ...s, correct: s.correct + 1, resolved: s.resolved + 1, lastFeedback: { midi: a.midi, kind: 'ok', expected, seq } };
      if (t.x > s.viewWidth * 0.45) s = adapt(s, 1.04);
      else if (t.x < s.viewWidth * 0.25) s = adapt(s, 0.96);
      s = checkFinished(s);
      if (s.finished) return s;
      if (s.settings.mode !== 'defilant') s = spawn(s);
      return retarget(s);
    }
  }
}

export interface SessionSummary {
  /** Réglages changés en cours de séance : ne peut pas être un record. */
  adjusted?: boolean;
  /** Mode flash : nombre d'aides demandées. */
  hints?: number;
  settingsKey: string;
  settings: ReadingSettings;
  date: number;
  durationMs: number;
  correct: number;
  wrong: number;
  missed: number;
  accuracy: number;
  avgReactionMs: number;
  perNote: { midi: number; ok: number; err: number; totalReactionMs: number }[];
}

export function summarize(st: SessionState, now: number): SessionSummary {
  const all = [...st.history, ...st.notes];
  const per = new Map<number, { midi: number; ok: number; err: number; totalReactionMs: number }>();
  let reactionTotal = 0;
  let reactionCount = 0;
  for (const n of all) {
    const midi = pitchToMidi(n.pitch);
    const e = per.get(midi) ?? { midi, ok: 0, err: 0, totalReactionMs: 0 };
    e.err += n.errors + (n.status === 'missed' ? 1 : 0);
    if (n.status === 'ok' && n.answeredAt !== undefined) {
      const r = n.answeredAt - (n.targetAt ?? n.spawnedAt);
      e.ok += 1;
      e.totalReactionMs += r;
      reactionTotal += r;
      reactionCount++;
    }
    per.set(midi, e);
  }
  const attempts = st.correct + st.wrong + st.missed;
  return {
    settingsKey: settingsKey(st.settings),
    settings: st.settings,
    adjusted: st.adjusted,
    hints: st.hints,
    date: now,
    durationMs: st.elapsedMs,
    correct: st.correct,
    wrong: st.wrong,
    missed: st.missed,
    accuracy: attempts ? st.correct / attempts : 0,
    avgReactionMs: reactionCount ? reactionTotal / reactionCount : 0,
    perNote: [...per.values()].filter((p) => p.ok || p.err),
  };
}
