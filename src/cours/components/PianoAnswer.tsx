import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Piano, type KeyMark } from '../../components/Piano/Piano';
import { playNote, releaseNote, unlockAudio } from '../../audio/piano';
import { useNoteInput } from '../../input/useNoteInput';
import { createDefiChecker, CHORD_WINDOW_MS, type DefiVerdict } from '../defi';
import type { DefiMode } from '../types';

export interface PianoAnswerProps {
  attendu: number[];
  mode: DefiMode;
  octaveExacte: boolean;
  de: number;
  a: number;
  /** Nombre d'essais avant de montrer la solution (1 pour un exercice, 3 pour un défi). */
  maxTries: number;
  onResult: (r: { juste: boolean; tries: number }) => void;
  disabled?: boolean;
}

/** Réponse au piano : vérifie, colore les touches, montre la solution après `maxTries` erreurs. */
export function PianoAnswer({ attendu, mode, octaveExacte, de, a, maxTries, onResult, disabled }: PianoAnswerProps) {
  const checker = useMemo(() => createDefiChecker(attendu, mode, octaveExacte), [attendu, mode, octaveExacte]);
  const [marks, setMarks] = useState<Map<number, KeyMark>>(new Map());
  const [message, setMessage] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const tries = useRef(0);
  const played = useRef<number[]>([]);

  const settleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (settleTimer.current) clearTimeout(settleTimer.current); }, []);
  const doneRef = useRef(false);

  const succeed = useCallback(() => {
    setMarks(new Map(played.current.map((m) => [m, 'ok' as KeyMark])));
    played.current = [];
    setMessage('Bravo !');
    doneRef.current = true;
    setDone(true);
    onResult({ juste: true, tries: tries.current + 1 });
  }, [onResult]);

  const noteOn = useCallback((midi: number, velocity = 90) => {
    unlockAudio();
    playNote(midi, velocity / 127);
    if (doneRef.current || disabled) return;
    const v: DefiVerdict = checker.press(midi, performance.now());
    played.current.push(midi);
    if (v === 'attente') {
      setMarks((m) => new Map(m).set(midi, 'pressed'));
      setMessage(null);
      if (mode === 'ensemble') {
        if (settleTimer.current) clearTimeout(settleTimer.current);
        settleTimer.current = setTimeout(() => {
          if (!doneRef.current && checker.settle(performance.now()) === 'juste') succeed();
        }, CHORD_WINDOW_MS + 10);
      }
    } else if (v === 'ensemble-requis') {
      played.current = [midi];
      setMarks(new Map([[midi, 'pressed']]));
      setMessage('Joue les notes ensemble, en même temps.');
    } else if (v === 'juste') {
      succeed();
    } else {
      if (settleTimer.current) clearTimeout(settleTimer.current);
      tries.current++;
      played.current = [];
      if (tries.current >= maxTries) {
        const m = new Map<number, KeyMark>(attendu.map((x) => [x, 'hint']));
        m.set(midi, 'err');
        setMarks(m);
        setMessage(maxTries > 1 ? 'Voici la solution.' : 'Ce n’était pas la bonne touche.');
        doneRef.current = true;
        setDone(true);
        onResult({ juste: false, tries: tries.current });
      } else {
        setMarks(new Map([[midi, 'err']]));
        setMessage(`Pas tout à fait. Essai ${tries.current} sur ${maxTries}.`);
      }
    }
  }, [checker, disabled, attendu, maxTries, onResult, mode, succeed]);
  const noteOff = useCallback((midi: number) => releaseNote(midi), []);
  const followOctave = Math.ceil(de / 12) - 2;
  const { baseOctave } = useNoteInput({ onNoteOn: noteOn, onNoteOff: noteOff, enabled: !disabled, followOctave });

  return (
    <div className="piano-answer">
      <Piano low={de} high={a} marks={marks} onNoteOn={noteOn} onNoteOff={noteOff} />
      <p className={`defi-message ${done ? (message === 'Bravo !' ? 'ok' : 'err') : ''}`} role="status">{message ?? ' '}</p>
      <p className="muted small kb-hint">⌨️ Q = Do{baseOctave}</p>
    </div>
  );
}
