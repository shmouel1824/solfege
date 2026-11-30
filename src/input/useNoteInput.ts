import { useEffect, useRef, useState } from 'react';
import { keyToMidi } from './keyboardMap';
import { requestMidi } from './midi';

export type MidiStatus = 'ok' | 'unsupported' | 'denied' | 'pending';

const isTyping = (t: EventTarget | null) =>
  t instanceof HTMLElement && (t.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName));

/** Entrées unifiées : clavier d'ordinateur et clavier MIDI. `baseOctave` est en numérotation française. */
export function useNoteInput(opts: {
  onNoteOn: (midi: number, velocity: number) => void;
  onNoteOff?: (midi: number) => void;
  enabled: boolean;
  /** Octave (française) que le clavier d'ordinateur doit suivre, par ex. celle du piano affiché. */
  followOctave?: number;
}): { midiStatus: MidiStatus; baseOctave: number; setBaseOctave: (o: number) => void } {
  const [midiStatus, setMidiStatus] = useState<MidiStatus>('pending');
  const [baseOctave, setBaseOctaveState] = useState(3);
  const ref = useRef(opts);
  ref.current = opts;
  const octaveRef = useRef(baseOctave);
  octaveRef.current = baseOctave;
  const setBaseOctave = (o: number) => setBaseOctaveState(Math.max(-1, Math.min(6, o)));
  useEffect(() => {
    if (opts.followOctave !== undefined) setBaseOctave(opts.followOctave);
  }, [opts.followOctave]);

  useEffect(() => {
    const held = new Map<string, number>();
    const down = (e: KeyboardEvent) => {
      if (!ref.current.enabled || e.repeat || isTyping(e.target) || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.code === 'ArrowRight' || e.code === 'ArrowLeft') {
        setBaseOctave(octaveRef.current + (e.code === 'ArrowRight' ? 1 : -1));
        return;
      }
      if (held.has(e.code)) return;
      const midi = keyToMidi(e.code, (octaveRef.current + 2) * 12);
      if (midi === null) return;
      e.preventDefault();
      held.set(e.code, midi);
      ref.current.onNoteOn(midi, 90);
    };
    const up = (e: KeyboardEvent) => {
      const midi = held.get(e.code);
      if (midi === undefined) return;
      held.delete(e.code);
      ref.current.onNoteOff?.(midi);
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  useEffect(() => {
    let stop = () => {};
    let cancelled = false;
    requestMidi((e) => {
      if (!ref.current.enabled) return;
      if (e.type === 'on') ref.current.onNoteOn(e.note, e.velocity);
      else ref.current.onNoteOff?.(e.note);
    }).then((r) => {
      if (cancelled) r.stop();
      else { stop = r.stop; setMidiStatus(r.status); }
    });
    return () => { cancelled = true; stop(); };
  }, []);

  return { midiStatus, baseOctave, setBaseOctave };
}
