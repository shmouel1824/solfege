import { useMemo, useState } from 'react';
import { Staff, type StaffNote } from '../Staff/Staff';
import { playNote, releaseNote, unlockAudio } from '../../audio/piano';
import type { ReadingSettings } from '../../exercise/settings';
import { pitchName } from '../../theory/pitch';
import { layoutDuChoix, notesAffichees, plageEntre, type NoteChoix } from './notePicker';
import './notePicker.css';

const X0 = 84;        // après la clé
const PAS = 26;       // entre deux notes naturelles
const PAS_ALT = 38;   // une note altérée demande un peu plus de place

type Choix = Pick<ReadingSettings, 'low' | 'high' | 'layout' | 'accidentals'>;

/**
 * Choisir la plage de notes sur la portée : un clic sur la note de départ, un clic sur la note d'arrivée.
 * Les notes de la plage sont colorées ; chaque clic fait entendre la note.
 */
export function NotePicker({ value, onChange }: { value: Choix; onChange: (v: Pick<ReadingSettings, 'low' | 'high' | 'layout'>) => void }) {
  const notes = useMemo(() => notesAffichees(value), [value]);
  const [depart, setDepart] = useState<NoteChoix | null>(null);
  const [survol, setSurvol] = useState<NoteChoix | null>(null);
  const disposition = layoutDuChoix(value.layout);

  const placees = useMemo(() => {
    let x = X0;
    return notes.map((n) => {
      const ici = x;
      x += n.pitch.alter !== 0 ? PAS_ALT : PAS;
      if (n.pitch.alter !== 0) return { n, x: ici + 10 };
      return { n, x: ici };
    });
  }, [notes]);
  const largeur = (placees.length ? placees[placees.length - 1].x : X0) + 60;
  const extent = { low: Math.min(...notes.map((n) => n.midi)), high: Math.max(...notes.map((n) => n.midi)) };

  const dans = (n: NoteChoix) => n.midi >= value.low && n.midi <= value.high;
  const staffNotes: StaffNote[] = placees.map(({ n, x }) => ({
    id: n.key, pitch: n.pitch, x, clef: n.clef,
    state: 'idle',
    highlight: depart ? n.key === depart.key : dans(n),
  }));

  const cliquer = (n: NoteChoix) => {
    void unlockAudio().catch(() => {});
    playNote(n.midi, 0.7);
    window.setTimeout(() => releaseNote(n.midi), 500);
    if (!depart) { setDepart(n); return; }
    onChange(plageEntre(depart, n, value.layout));
    setDepart(null);
  };

  const nom = (n: NoteChoix) => pitchName(n.pitch);
  const consigne = depart
    ? `Départ : ${nom(depart)}. Cliquez maintenant sur la note d’arrivée.`
    : 'Cliquez sur la note de départ, puis sur la note d’arrivée : toutes les notes entre les deux seront travaillées.';

  return (
    <div className="note-picker">
      <p className="note-picker-consigne" aria-live="polite">{consigne}</p>
      <div className="note-picker-scroll">
        <div className="note-picker-portee" style={{ width: largeur }}>
          <Staff layout={disposition} notes={staffNotes} width={largeur} extent={extent} />
          <div className="note-picker-cibles">
            {placees.map(({ n, x }) => (
              <button key={n.key} type="button" className={`note-picker-cible${n.clef === 'fa' && disposition === 'grand' ? ' bas' : ''}${dans(n) ? ' dedans' : ''}`}
                style={{ left: x - 8, width: n.pitch.alter !== 0 ? PAS_ALT : PAS }}
                aria-label={`${nom(n)}${disposition === 'grand' ? (n.clef === 'sol' ? ' (portée de sol)' : ' (portée de fa)') : ''}`}
                aria-pressed={dans(n)}
                title={nom(n)}
                onMouseEnter={() => setSurvol(n)} onMouseLeave={() => setSurvol(null)} onFocus={() => setSurvol(n)} onBlur={() => setSurvol(null)}
                onClick={() => cliquer(n)} />
            ))}
          </div>
        </div>
      </div>
      <p className="note-picker-resume">
        <span>Notes choisies : <strong>{pitchName(notes.find((n) => n.midi === value.low)?.pitch ?? notes[0].pitch)} → {pitchName(notes.find((n) => n.midi === value.high)?.pitch ?? notes[0].pitch)}</strong></span>
        {survol && <span className="muted"> · sous la souris : {nom(survol)}</span>}
        {depart && <button type="button" className="lien" onClick={() => setDepart(null)}>Annuler</button>}
      </p>
    </div>
  );
}
