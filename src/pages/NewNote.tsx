import { useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Staff, type StaffNote } from '../components/Staff/Staff';
import { Piano, type KeyMark } from '../components/Piano/Piano';
import { visibleRange } from '../components/Piano/layout';
import { playNote, releaseNote, unlockAudio, loadPiano } from '../audio/piano';
import { MIDI_MAX, MIDI_MIN, midiToPitch } from '../theory/pitch';
import { neighborName, newNoteWeights, pushRecent } from '../exercise/progression';
import type { ReadingSettings } from '../exercise/settings';
import './reading.css';

const VIEW_W = 360;

export function NewNote() {
  const navigate = useNavigate();
  const state = useLocation().state as { settings?: ReadingSettings; midi?: number; recent?: number[] } | null;
  const settings = state?.settings;
  const midi = state?.midi;

  const listen = useCallback(async (m: number) => {
    await unlockAudio().catch(() => {});
    await loadPiano().catch(() => {});
    playNote(m);
    setTimeout(() => releaseNote(m), 900);
  }, []);

  if (!settings || midi === undefined) {
    return (
      <div className="card">
        <h1>Nouvelle note</h1>
        <p className="muted">Aucune note à présenter.</p>
        <Link className="btn btn-primary" to="/lecture">Lecture de notes</Link>
      </div>
    );
  }

  // La note ajoutée est soit la nouvelle limite haute, soit la nouvelle limite basse.
  const dir = midi === settings.high ? 'up' : 'down';
  const name = neighborName(midi, dir);
  const pitch = midiToPitch(midi, dir === 'up' ? 'sharp' : 'flat');
  const notes: StaffNote[] = [{ id: 'nouvelle', pitch, x: VIEW_W / 2 + 30, state: 'target', label: name }];
  const [low, high] = visibleRange(midi, 1, [0, 0], [MIDI_MIN, MIDI_MAX]);
  const marks = new Map<number, KeyMark>([[midi, 'hint']]);
  const go = () => navigate('/lecture/exercice', {
    state: { settings, weights: newNoteWeights(midi), recent: pushRecent(state?.recent ?? [], midi) },
  });

  return (
    <div className="new-note">
      <div className="card new-note-card">
        <h1>Nouvelle note : {name}</h1>
        <p className="muted">
          Voici sa place sur la portée et sa touche sur le piano.
          Dans le prochain exercice, elle reviendra plus souvent pour bien s’ancrer.
        </p>
        <div className="new-note-staff">
          <Staff layout={settings.layout} notes={notes} width={VIEW_W} extent={{ low: midi, high: midi }} />
        </div>
        <Piano low={low} high={high} marks={marks} showLabels onNoteOn={(m) => listen(m)} />
      </div>
      <div className="setup-actions">
        <button className="btn btn-primary btn-lg" onClick={go}>C’est parti ▶</button>
        <button className="btn" onClick={() => listen(midi)}>🔊 Écouter</button>
      </div>
    </div>
  );
}
