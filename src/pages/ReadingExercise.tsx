import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Staff, type StaffNote } from '../components/Staff/Staff';
import { Piano, type KeyMark } from '../components/Piano/Piano';
import { visibleRange } from '../components/Piano/layout';
import { playNote, releaseNote, unlockAudio, loadPiano } from '../audio/piano';
import { useNoteInput } from '../input/useNoteInput';
import { createSession, effectiveSpeed, sessionReducer, summarize } from '../exercise/session';
import type { Rng } from '../exercise/generator';
import type { ReadingSettings } from '../exercise/settings';
import { loadSettings, saveSettings } from '../storage/settingsStore';
import { SessionSettings, settingsSummary } from '../components/SessionSettings/SessionSettings';
import { saveSession } from '../storage/db';
import { MIDI_MAX, MIDI_MIN, pitchToMidi } from '../theory/pitch';
import './reading.css';

/** Largeur logique de la portée (le SVG s'adapte ensuite à l'écran) ; plus courte sur téléphone pour garder des notes lisibles. */
const VIEW_W = typeof window !== 'undefined' && window.innerWidth < 600 ? 440 : 800;

export function formatClock(ms: number): string {
  const total = Math.floor(ms / 1000);
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}

function initialRange(s: ReadingSettings): [number, number] {
  const center = Math.round((s.low + s.high) / 2);
  return visibleRange(center, s.pianoOctaves, [0, 0], [MIDI_MIN, MIDI_MAX]);
}

export function ReadingExercise({ rng = Math.random }: { rng?: Rng }) {
  const location = useLocation();
  const navigate = useNavigate();
  const navState = location.state as { settings?: ReadingSettings; weights?: [number, number][]; recent?: number[] } | null;
  const [startSettings] = useState<ReadingSettings>(() => navState?.settings ?? loadSettings().settings);
  const weightsMap = () => (navState?.weights ? new Map(navState.weights) : undefined);
  const [st, dispatch] = useReducer(sessionReducer, undefined, () => createSession(startSettings, rng, weightsMap()));
  /** Les réglages vivent dans la séance : on peut les ajuster en cours de route. */
  const settings = st.settings;
  const [range, setRange] = useState<[number, number]>(() => initialRange(startSettings));
  const [panelOpen, setPanelOpen] = useState(false);
  const pausedByPanel = useRef(false);
  const [marks, setMarks] = useState<Map<number, KeyMark>>(new Map());
  const [pressed, setPressed] = useState<Set<number>>(new Set());
  const stRef = useRef(st);
  stRef.current = st;

  useEffect(() => { loadPiano().catch(() => {}); }, []);

  // Boucle d'animation : fait avancer le temps et le défilement.
  useEffect(() => {
    if (!st.started || st.finished || st.paused) return;
    let raf = 0;
    const loop = () => {
      dispatch({ type: 'tick', now: performance.now(), viewWidth: VIEW_W });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [st.started, st.finished, st.paused]);

  // Onglet caché → pause.
  useEffect(() => {
    const onVis = () => {
      if (document.hidden) dispatch({ type: 'pause', now: performance.now() });
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  // Le piano suit la note demandée.
  const target = st.notes.find((n) => n.id === st.targetId);
  const targetMidi = target ? pitchToMidi(target.pitch) : null;
  useEffect(() => {
    if (targetMidi !== null) setRange((r) => visibleRange(targetMidi, settings.pianoOctaves, r, [MIDI_MIN, MIDI_MAX]));
  }, [targetMidi, settings.pianoOctaves]);

  // Retour visuel sur les touches, effacé après 400 ms.
  useEffect(() => {
    const fb = st.lastFeedback;
    if (!fb) return;
    const m = new Map<number, KeyMark>();
    if (fb.kind === 'ok') m.set(fb.midi, 'ok');
    else { m.set(fb.expected, 'hint'); m.set(fb.midi, 'err'); }
    setMarks(m);
    const t = setTimeout(() => setMarks(new Map()), 400);
    return () => clearTimeout(t);
  }, [st.lastFeedback?.seq]);

  // Fin de séance → enregistrement et résultats.
  useEffect(() => {
    if (!st.finished) return;
    const summary = summarize(st, Date.now());
    let cancelled = false;
    saveSession(summary).then(({ isRecord }) => {
      if (!cancelled) navigate('/lecture/resultats', { replace: true, state: { summary, isRecord, weights: navState?.weights, recent: navState?.recent } });
    });
    return () => { cancelled = true; };
  }, [st.finished]);

  const restart = (next: ReadingSettings = stRef.current.settings) => {
    dispatch({ type: 'reset', fresh: createSession(next, rng, weightsMap()) });
    setRange(initialRange(next));
    setMarks(new Map());
    setPressed(new Set());
  };
  const restartRef = useRef(restart);
  restartRef.current = restart;

  const openPanel = () => {
    const s = stRef.current;
    pausedByPanel.current = s.started && !s.paused && !s.finished;
    if (pausedByPanel.current) dispatch({ type: 'pause', now: performance.now() });
    setPanelOpen(true);
  };
  const closePanel = () => {
    setPanelOpen(false);
    const s = stRef.current;
    if (pausedByPanel.current && s.started && s.paused && !s.finished) dispatch({ type: 'resume', now: performance.now() });
    pausedByPanel.current = false;
  };
  const togglePanelRef = useRef(() => {});
  togglePanelRef.current = () => (panelOpen ? closePanel() : openPanel());
  const panelOpenRef = useRef(false);
  panelOpenRef.current = panelOpen;
  const closePanelRef = useRef(closePanel);
  closePanelRef.current = closePanel;
  const reveal = () => dispatch({ type: 'reveal', now: performance.now() });
  const applyLive = (patch: Partial<ReadingSettings>) => {
    const s = stRef.current;
    const next = { ...s.settings, ...patch };
    dispatch({ type: 'adjust', patch });
    saveSettings(next);
    if (patch.pianoOctaves !== undefined) {
      const t = s.notes.find((n) => n.id === s.targetId);
      setRange(t ? visibleRange(pitchToMidi(t.pitch), patch.pianoOctaves, [0, 0], [MIDI_MIN, MIDI_MAX]) : initialRange(next));
    }
  };
  const applyContent = (next: ReadingSettings) => {
    saveSettings(next);
    pausedByPanel.current = false;
    restart(next);
  };

  const begin = () => {
    unlockAudio();
    dispatch({ type: 'start', now: performance.now(), viewWidth: VIEW_W });
  };

  const noteOn = useCallback((midi: number, velocity = 90) => {
    unlockAudio();
    playNote(midi, velocity / 127);
    setPressed((p) => new Set(p).add(midi));
    const s = stRef.current;
    if (!s.started) return;
    if (s.paused) dispatch({ type: 'resume', now: performance.now() });
    else dispatch({ type: 'answer', midi, now: performance.now() });
  }, []);
  const noteOff = useCallback((midi: number) => {
    unlockAudio(); // pointerup/keyup comptent comme gestes sur tablette
    releaseNote(midi);
    setPressed((p) => { const n = new Set(p); n.delete(midi); return n; });
  }, []);

  // Le clavier d'ordinateur suit le premier Do visible du piano (plein clavier : la cible).
  const followOctave = settings.pianoOctaves > 0
    ? Math.ceil(range[0] / 12) - 2
    : Math.floor((targetMidi ?? Math.round((settings.low + settings.high) / 2)) / 12) - 2;
  const { midiStatus, baseOctave } = useNoteInput({ onNoteOn: noteOn, onNoteOff: noteOff, enabled: true, followOctave });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const s = stRef.current;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      if (e.code === 'Escape' && panelOpenRef.current) {
        closePanelRef.current();
      } else if (e.code === 'KeyC' && !e.repeat) {
        togglePanelRef.current();
      } else if (e.code === 'KeyV' && !e.repeat) {
        dispatch({ type: 'reveal', now: performance.now() });
      } else if (e.code === 'Escape' && s.started && !s.finished) {
        dispatch({ type: s.paused ? 'resume' : 'pause', now: performance.now() });
      } else if (e.code === 'KeyR' && !e.repeat && s.started && !s.finished) {
        restartRef.current();
      } else if ((e.code === 'Enter' || e.code === 'Space') && !s.started) {
        e.preventDefault();
        begin();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const staffNotes: StaffNote[] = st.notes.map((n) => {
    const hiddenFlash = n.shownUntil !== undefined && st.elapsedMs > n.shownUntil && n.status === 'pending';
    return {
      id: n.id,
      pitch: n.pitch,
      x: n.x,
      state: hiddenFlash ? 'hidden' : n.id === st.targetId ? 'target' : n.status === 'ok' ? 'ok' : n.status === 'missed' ? 'err' : 'idle',
    };
  });
  const canReveal = settings.mode === 'flash' && st.started && !st.paused && !st.finished
    && !!target && target.shownUntil !== undefined && st.elapsedMs > target.shownUntil;
  const allMarks = useMemo(
    () => new Map<number, KeyMark>([...[...pressed].map((m) => [m, 'pressed'] as [number, KeyMark]), ...marks]),
    [pressed, marks],
  );
  const shiftPiano = useCallback((d: -1 | 1) => setRange(([lo, hi]) => {
    const span = hi - lo;
    const nlo = Math.max(MIDI_MIN, Math.min(MIDI_MAX - span, lo + d * 12));
    return [nlo, nlo + span];
  }), []);

  return (
    <div className="exercise">
      <div className="exercise-bar">
        <div className="stat"><span className="stat-label">Progression</span><span className="stat-value">{st.resolved} / {settings.noteCount}</span></div>
        <div className="stat"><span className="stat-label">Justes</span><span className="stat-value ok">{st.correct}</span></div>
        <div className="stat"><span className="stat-label">Erreurs</span><span className="stat-value err">{st.wrong + st.missed}</span></div>
        {settings.mode === 'flash' && (
          <div className="stat"><span className="stat-label">Aides</span><span className="stat-value">{st.hints}</span></div>
        )}
        {settings.timer && (
          <div className="stat"><span className="stat-label">Temps</span><span className="stat-value mono">{st.paused ? 'En pause' : formatClock(st.elapsedMs)}</span></div>
        )}
        <div className="exercise-actions">
          {st.started && !st.finished && (
            <button className="btn" onClick={() => dispatch({ type: st.paused ? 'resume' : 'pause', now: performance.now() })}>
              {st.paused ? 'Reprendre' : 'Pause'}
            </button>
          )}
          {st.started && !st.finished && (
            <button className="btn" onClick={() => restart()} title="Recommencer depuis le début (touche R)">↺ Recommencer</button>
          )}
          <button className="btn" onClick={() => navigate('/lecture')}>Quitter</button>
        </div>
      </div>
      <div className="settings-strip">
        <span className="muted">{settingsSummary(settings, settings.mode === 'defilant' && settings.adaptiveSpeed ? effectiveSpeed(st) : undefined)}{st.adjusted && ' · réglages modifiés : pas de record'}</span>
        <button className="btn" onClick={() => (panelOpen ? closePanel() : openPanel())} aria-expanded={panelOpen} title="Réglages (touche C)">⚙ Réglages</button>
      </div>
      {panelOpen && (
        <div className="settings-backdrop" data-testid="settings-backdrop" aria-hidden="true"
          onPointerDown={(e) => { e.preventDefault(); e.stopPropagation(); closePanel(); }} />
      )}
      {panelOpen && (
        <SessionSettings settings={settings} onLive={applyLive} onContent={applyContent} onClose={closePanel} />
      )}
      <div className="progress"><div className="progress-fill" style={{ width: `${(st.resolved / settings.noteCount) * 100}%` }} /></div>

      <div className={`staff-card card${settings.mode === 'defilant' && settings.dimUpcoming ? ' staff-card--dim' : ''}`} data-target-midi={targetMidi ?? undefined}>
        <Staff layout={settings.layout} notes={staffNotes} width={VIEW_W} extent={{ low: settings.low, high: settings.high }} />
        {canReveal && (
          <button className="btn reveal-btn" onClick={reveal} title="Revoir la note (compte une erreur) — touche V">
            👁 Montre-moi la note <small className="muted">(+1 erreur)</small>
          </button>
        )}
        {!st.started && (
          <div className="overlay">
            <button className="btn btn-primary btn-lg" onClick={begin}>Démarrer ▶</button>
            <p className="muted">ou appuyez sur Entrée</p>
          </div>
        )}
        {st.paused && (
          <div className="overlay">
            <p className="overlay-title">En pause</p>
            <div className="overlay-actions">
              <button className="btn btn-primary" onClick={() => dispatch({ type: 'resume', now: performance.now() })}>Reprendre</button>
              <button className="btn" onClick={() => restart()}>↺ Recommencer</button>
            </div>
          </div>
        )}
      </div>

      <Piano
        low={range[0]}
        high={range[1]}
        marks={allMarks}
        showLabels={settings.showKeyLabels}
        onNoteOn={noteOn}
        onNoteOff={noteOff}
        onShift={settings.pianoOctaves > 0 ? shiftPiano : undefined}
      />
      <p className="midi-status muted small">
        ⌨️ Clavier d’ordinateur : Q = Do{baseOctave} (← → pour changer d’octave, R pour recommencer, C pour les réglages{settings.mode === 'flash' ? ', V pour revoir la note' : ''}).{' '}
        {midiStatus === 'ok' && '🎹 Clavier MIDI prêt : branchez-le à tout moment.'}
        {midiStatus === 'unsupported' && 'MIDI non pris en charge par ce navigateur : utilisez la souris ou le clavier d’ordinateur.'}
        {midiStatus === 'denied' && 'Accès MIDI refusé : utilisez la souris ou le clavier d’ordinateur.'}
      </p>
    </div>
  );
}
