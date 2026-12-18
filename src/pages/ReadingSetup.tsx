import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ACCIDENTAL_LABELS, MODE_LABELS, PRESETS, validateSettings,
  type Accidentals, type Mode, type ReadingSettings,
} from '../exercise/settings';
import { CLEF_LABELS, type StaffLayout } from '../theory/clef';
import { MIDI_MAX, MIDI_MIN, midiToPitch, pitchName } from '../theory/pitch';
import { loadSettings, saveSettings } from '../storage/settingsStore';
import { loadPiano, unlockAudio } from '../audio/piano';
import { weakNoteWeights } from '../storage/db';
import { NotePicker } from '../components/NotePicker/NotePicker';
import './reading.css';
import { Conseils, PremiereVisite } from '../ui/Astuces';

const NOTE_OPTIONS = Array.from({ length: MIDI_MAX - MIDI_MIN + 1 }, (_, i) => MIDI_MIN + i).map((m) => ({
  value: m,
  label: pitchName(midiToPitch(m)),
}));

export function ReadingSetup() {
  const navigate = useNavigate();
  const [s, setS] = useState<ReadingSettings>(() => loadSettings().settings);
  const errors = useMemo(() => validateSettings(s), [s]);
  const valid = errors.length === 0;

  const [weights, setWeights] = useState<Map<number, number>>(new Map());
  useEffect(() => { loadPiano().catch(() => {}); weakNoteWeights().then(setWeights).catch(() => {}); }, []);
  useEffect(() => { if (valid) saveSettings(s); }, [s, valid]);

  const set = <K extends keyof ReadingSettings>(k: K, v: ReadingSettings[K]) => setS((p) => ({ ...p, [k]: v }));
  const start = (targeted = false) => {
    unlockAudio();
    navigate('/lecture/exercice', { state: { settings: s, weights: targeted ? [...weights] : undefined } });
  };
  const hasStats = [...weights.keys()].some((m) => m >= s.low && m <= s.high);
  const activePreset = PRESETS.find((p) => Object.entries(p.settings).every(([k, v]) => s[k as keyof ReadingSettings] === v));

  return (
    <div className="setup">
      <header className="page-head">
        <h1>Lecture de notes</h1>
        <p className="muted">Une note s’affiche sur la portée : jouez-la au piano le plus vite possible. <Link to="/aide/reglages">Tous les réglages expliqués →</Link></p>
      </header>
      <PremiereVisite id="lecture" titre="La lecture de notes, en 3 temps" lignes={[
        'Choisissez quelques notes (le choix visuel sur la portée est le plus simple) et la clé.',
        'Lancez la séance : une note s’affiche, jouez-la au piano virtuel, au clavier d’ordinateur ou sur votre clavier branché.',
        'Regardez vos résultats : les notes les plus difficiles reviennent plus souvent.',
      ]} />
      <Conseils sujets={['lecture']} />

      <section aria-labelledby="presets-title">
        <h2 id="presets-title" className="section-title">Niveaux</h2>
        <div className="preset-row">
          {PRESETS.map((p, i) => (
            <button
              key={p.id}
              className={`preset ${activePreset?.id === p.id ? 'preset--active' : ''}`}
              onClick={() => setS({ ...s, ...p.settings })}
            >
              <span className="preset-num">Niveau {i + 1}</span>
              <span className="preset-name">{p.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="card picker-card" aria-labelledby="picker-title">
        <h2 id="picker-title" className="section-title">Choisir les notes sur la portée</h2>
        <NotePicker value={s} onChange={(v) => setS((p) => ({ ...p, ...v }))} />
      </section>

      <div className="setup-grid">
        <section className="card">
          <h2 className="section-title">Notes</h2>
          <label className="field">
            <span>Clé</span>
            <select aria-label="Clé" value={s.layout} onChange={(e) => set('layout', e.target.value as StaffLayout)}>
              {(Object.keys(CLEF_LABELS) as StaffLayout[]).map((k) => <option key={k} value={k}>{CLEF_LABELS[k]}</option>)}
            </select>
          </label>
          <div className="field-row">
            <label className="field">
              <span>De</span>
              <select aria-label="De" value={s.low} onChange={(e) => set('low', Number(e.target.value))}>
                {NOTE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </label>
            <label className="field">
              <span>À</span>
              <select aria-label="À" value={s.high} onChange={(e) => set('high', Number(e.target.value))}>
                {NOTE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </label>
          </div>
          <label className="field">
            <span>Altérations</span>
            <select aria-label="Altérations" value={s.accidentals} onChange={(e) => set('accidentals', e.target.value as Accidentals)}>
              {(Object.keys(ACCIDENTAL_LABELS) as Accidentals[]).map((k) => <option key={k} value={k}>{ACCIDENTAL_LABELS[k]}</option>)}
            </select>
          </label>
          <label className="check">
            <input type="checkbox" checked={s.exactOctave} onChange={(e) => set('exactOctave', e.target.checked)} />
            <span>Octave exacte <small className="muted">(sinon, le bon nom de note suffit)</small></span>
          </label>
        </section>

        <section className="card">
          <h2 className="section-title">Exercice</h2>
          <fieldset className="mode-group">
            <legend>Mode</legend>
            {(Object.keys(MODE_LABELS) as Mode[]).map((m) => (
              <label key={m} className={`mode ${s.mode === m ? 'mode--active' : ''}`}>
                <input type="radio" name="mode" value={m} checked={s.mode === m} onChange={() => set('mode', m)} aria-label={MODE_LABELS[m].label} />
                <strong>{MODE_LABELS[m].label}</strong>
                <span className="muted">{MODE_LABELS[m].help}</span>
              </label>
            ))}
          </fieldset>
          {s.mode === 'defilant' && (
            <label className="field">
              <span>Vitesse de défilement : {s.speed}</span>
              <input type="range" aria-label="Vitesse" min={20} max={200} step={5} value={s.speed} onChange={(e) => set('speed', Number(e.target.value))} />
            </label>
          )}
          {s.mode === 'defilant' && (
            <div className="scroll-options">
              <label className="check">
                <input type="checkbox" checked={s.waitForNote} onChange={(e) => set('waitForNote', e.target.checked)} />
                <span>Attendre ma note <small className="muted">(le défilement s’arrête jusqu’à ce que vous jouiez)</small></span>
              </label>
              <label className="check">
                <input type="checkbox" checked={s.adaptiveSpeed} onChange={(e) => set('adaptiveSpeed', e.target.checked)} />
                <span>Vitesse adaptative <small className="muted">(ralentit si vous peinez, accélère si tout va bien)</small></span>
              </label>
              <label className="check">
                <input type="checkbox" checked={s.dimUpcoming} onChange={(e) => set('dimUpcoming', e.target.checked)} />
                <span>Notes à venir en gris</span>
              </label>
            </div>
          )}
          {s.mode === 'flash' && (
            <label className="field">
              <span>Durée d’affichage : {(s.flashMs / 1000).toLocaleString('fr-FR')} s</span>
              <input type="range" aria-label="Durée d’affichage" min={200} max={3000} step={100} value={s.flashMs} onChange={(e) => set('flashMs', Number(e.target.value))} />
            </label>
          )}
          <label className="field">
            <span>Nombre de notes</span>
            <input type="number" aria-label="Nombre de notes" min={5} max={200} value={s.noteCount} onChange={(e) => set('noteCount', Number(e.target.value))} />
          </label>
          <label className="check">
            <input type="checkbox" checked={s.timer} onChange={(e) => set('timer', e.target.checked)} />
            <span>Chronomètre</span>
          </label>
        </section>

        <section className="card">
          <h2 className="section-title">Piano</h2>
          <label className="field">
            <span>Largeur du piano</span>
            <select aria-label="Largeur du piano" value={s.pianoOctaves} onChange={(e) => set('pianoOctaves', Number(e.target.value))}>
              {[1, 2, 3, 4, 5, 6, 7].map((n) => <option key={n} value={n}>{n} octave{n > 1 ? 's' : ''}</option>)}
              <option value={0}>Clavier complet (88 touches)</option>
            </select>
          </label>
          <label className="check">
            <input type="checkbox" checked={s.showKeyLabels} onChange={(e) => set('showKeyLabels', e.target.checked)} />
            <span>Afficher le nom des notes sur les touches</span>
          </label>
          <p className="muted small">Jouez à la souris, au doigt, au clavier d’ordinateur ou avec un clavier MIDI branché.</p>
        </section>
      </div>

      {errors.length > 0 && (
        <ul className="errors" role="alert">
          {errors.map((e) => <li key={e}>{e}</li>)}
        </ul>
      )}
      <div className="setup-actions">
        <button className="btn btn-primary btn-lg" disabled={!valid} onClick={() => start()}>Commencer ▶</button>
        <button className="btn btn-lg" disabled={!valid || !hasStats} onClick={() => start(true)} title="Les notes que vous ratez le plus souvent reviennent plus souvent.">
          🎯 Révision ciblée
        </button>
      </div>
    </div>
  );
}
