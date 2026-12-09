import { useState } from 'react';
import {
  ACCIDENTAL_LABELS, MODE_LABELS, validateSettings,
  type Accidentals, type Mode, type ReadingSettings,
} from '../../exercise/settings';
import { CLEF_LABELS, type StaffLayout } from '../../theory/clef';
import { MIDI_MAX, MIDI_MIN, midiToPitch, pitchName } from '../../theory/pitch';
import { NotePicker } from '../NotePicker/NotePicker';
import './sessionSettings.css';

const NOTE_OPTIONS = Array.from({ length: MIDI_MAX - MIDI_MIN + 1 }, (_, i) => MIDI_MIN + i)
  .map((m) => ({ value: m, label: pitchName(midiToPitch(m)) }));

/** Résumé d'une ligne des réglages en cours. */
export function settingsSummary(s: ReadingSettings, liveSpeed?: number): string {
  const parts = [MODE_LABELS[s.mode].label];
  if (s.mode === 'defilant') {
    parts.push(liveSpeed !== undefined && liveSpeed !== s.speed ? `vitesse ${s.speed} → ${liveSpeed}` : `vitesse ${s.speed}`);
    if (s.waitForNote) parts.push('attendre ma note');
    if (s.adaptiveSpeed) parts.push('adaptative');
  }
  if (s.mode === 'flash') parts.push(`flash ${(s.flashMs / 1000).toLocaleString('fr-FR')} s`);
  parts.push(`${s.noteCount} notes`);
  parts.push(`${pitchName(midiToPitch(s.low))}–${pitchName(midiToPitch(s.high))}`);
  parts.push(CLEF_LABELS[s.layout]);
  return parts.join(' · ');
}

export interface SessionSettingsProps {
  settings: ReadingSettings;
  /** Réglages de confort : appliqués sans relancer la séance. */
  onLive: (patch: Partial<ReadingSettings>) => void;
  /** Réglages de contenu : relancent la séance. */
  onContent: (next: ReadingSettings) => void;
  onClose: () => void;
}

export function SessionSettings({ settings: s, onLive, onContent, onClose }: SessionSettingsProps) {
  const [countText, setCountText] = useState(String(s.noteCount));
  const [content, setContent] = useState(s);
  const errors = contentErrors(content);

  const setContentField = <K extends keyof ReadingSettings>(k: K, v: ReadingSettings[K]) => {
    const next = { ...s, ...pickContent(content), [k]: v };
    setContent(next);
    if (contentErrors(next).length === 0) onContent(next);
  };
  const setContentFields = (v: Partial<ReadingSettings>) => {
    const next = { ...s, ...pickContent(content), ...v };
    setContent(next);
    if (contentErrors(next).length === 0) onContent(next);
  };
  const changeCount = (text: string) => {
    setCountText(text);
    const n = Number(text);
    if (Number.isInteger(n) && n >= 5 && n <= 200) onLive({ noteCount: n });
  };

  return (
    <aside className="session-settings card" role="dialog" aria-label="Réglages de la séance">
      <div className="session-settings-head">
        <h2 className="section-title">Réglages</h2>
        <button className="btn" onClick={onClose} aria-label="Fermer les réglages">✕</button>
      </div>

      <section>
        <h3 className="ss-group">Pendant la séance</h3>
        <p className="muted small">S’appliquent tout de suite. Changer la vitesse, le flash, le nombre de notes, « Attendre ma note » ou la vitesse adaptative empêche le record.</p>
        {s.mode === 'defilant' && (
          <label className="field">
            <span>Vitesse de défilement : {s.speed}</span>
            <input type="range" aria-label="Vitesse" min={20} max={200} step={5} value={s.speed} onChange={(e) => onLive({ speed: Number(e.target.value) })} />
          </label>
        )}
        {s.mode === 'defilant' && (
          <>
            <label className="check">
              <input type="checkbox" checked={s.waitForNote} onChange={(e) => onLive({ waitForNote: e.target.checked })} />
              <span>Attendre ma note</span>
            </label>
            <label className="check">
              <input type="checkbox" checked={s.adaptiveSpeed} onChange={(e) => onLive({ adaptiveSpeed: e.target.checked })} />
              <span>Vitesse adaptative</span>
            </label>
            <label className="check">
              <input type="checkbox" checked={s.dimUpcoming} onChange={(e) => onLive({ dimUpcoming: e.target.checked })} />
              <span>Notes à venir en gris</span>
            </label>
          </>
        )}
        {s.mode === 'flash' && (
          <label className="field">
            <span>Durée d’affichage : {(s.flashMs / 1000).toLocaleString('fr-FR')} s</span>
            <input type="range" aria-label="Durée d’affichage" min={200} max={3000} step={100} value={s.flashMs} onChange={(e) => onLive({ flashMs: Number(e.target.value) })} />
          </label>
        )}
        <label className="field">
          <span>Nombre de notes</span>
          <input type="number" aria-label="Nombre de notes" min={5} max={200} value={countText} onChange={(e) => changeCount(e.target.value)} onBlur={() => setCountText(String(s.noteCount))} />
        </label>
        <label className="check">
          <input type="checkbox" checked={s.timer} onChange={(e) => onLive({ timer: e.target.checked })} />
          <span>Chronomètre</span>
        </label>
        <label className="check">
          <input type="checkbox" checked={s.showKeyLabels} onChange={(e) => onLive({ showKeyLabels: e.target.checked })} />
          <span>Nom des notes sur les touches</span>
        </label>
        <label className="field">
          <span>Largeur du piano</span>
          <select aria-label="Largeur du piano" value={s.pianoOctaves} onChange={(e) => onLive({ pianoOctaves: Number(e.target.value) })}>
            {[1, 2, 3, 4, 5, 6, 7].map((n) => <option key={n} value={n}>{n} octave{n > 1 ? 's' : ''}</option>)}
            <option value={0}>Clavier complet (88 touches)</option>
          </select>
        </label>
      </section>

      <section>
        <h3 className="ss-group">Notes et mode</h3>
        <p className="muted small">⚠ Modifier ces réglages relance la séance depuis le début.</p>
        <label className="field">
          <span>Mode</span>
          <select aria-label="Mode" value={content.mode} onChange={(e) => setContentField('mode', e.target.value as Mode)}>
            {(Object.keys(MODE_LABELS) as Mode[]).map((m) => <option key={m} value={m}>{MODE_LABELS[m].label}</option>)}
          </select>
        </label>
        <label className="field">
          <span>Clé</span>
          <select aria-label="Clé" value={content.layout} onChange={(e) => setContentField('layout', e.target.value as StaffLayout)}>
            {(Object.keys(CLEF_LABELS) as StaffLayout[]).map((k) => <option key={k} value={k}>{CLEF_LABELS[k]}</option>)}
          </select>
        </label>
        <div className="field-row">
          <label className="field">
            <span>De</span>
            <select aria-label="De" value={content.low} onChange={(e) => setContentField('low', Number(e.target.value))}>
              {NOTE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </label>
          <label className="field">
            <span>À</span>
            <select aria-label="À" value={content.high} onChange={(e) => setContentField('high', Number(e.target.value))}>
              {NOTE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </label>
        </div>
        <details className="ss-picker">
          <summary>🎼 Choisir les notes sur la portée</summary>
          <NotePicker value={content} onChange={setContentFields} />
        </details>
        <label className="field">
          <span>Altérations</span>
          <select aria-label="Altérations" value={content.accidentals} onChange={(e) => setContentField('accidentals', e.target.value as Accidentals)}>
            {(Object.keys(ACCIDENTAL_LABELS) as Accidentals[]).map((a) => <option key={a} value={a}>{ACCIDENTAL_LABELS[a]}</option>)}
          </select>
        </label>
        <label className="check">
          <input type="checkbox" checked={content.exactOctave} onChange={(e) => setContentField('exactOctave', e.target.checked)} />
          <span>Octave exacte</span>
        </label>
        {errors.length > 0 && <p className="errors ss-error" role="alert">{errors[0]}</p>}
      </section>
    </aside>
  );
}

/** Erreurs dues aux seuls réglages de contenu (le reste est géré pendant la séance). */
function contentErrors(s: ReadingSettings): string[] {
  return validateSettings({ ...s, noteCount: Math.min(200, Math.max(5, s.noteCount)) });
}

function pickContent(s: ReadingSettings): Partial<ReadingSettings> {
  const { layout, low, high, accidentals, exactOctave, mode } = s;
  return { layout, low, high, accidentals, exactOctave, mode };
}
