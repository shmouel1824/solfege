import { useEffect, useRef, useState } from 'react';
import { playSequence } from '../../audio/rhythm';
import { beats, parseDuree } from '../../theory/duration';
import { parsePitch, pitchToMidi } from '../../theory/pitch';
import type { EcouteSpec } from '../types';

/** La hauteur sur laquelle on fait entendre un rythme : La3. */
export const RHYTHM_MIDI = 69;

export function ecouteItems(spec: EcouteSpec): { midi: number | null; beats: number; accord?: number[]; velocite?: number }[] {
  if (spec.rythme) return spec.rythme.map((r) => { const d = parseDuree(r); return { midi: d.silence ? null : RHYTHM_MIDI, beats: beats(d) }; });
  return (spec.notes ?? []).map((n, i) => {
    const [premiere, ...autres] = n.split('+').map((x) => pitchToMidi(parsePitch(x.trim())));
    const item: { midi: number; beats: number; accord?: number[]; velocite?: number } = { midi: premiere, beats: spec.durees?.[i] ? beats(parseDuree(spec.durees[i])) : 1 };
    if (autres.length) item.accord = autres;
    if (spec.velocites?.[i] !== undefined) item.velocite = spec.velocites[i];
    return item;
  });
}

export function EcouteButton({ spec, onStep }: { spec: EcouteSpec; onStep?: (i: number | null) => void }) {
  const [playing, setPlaying] = useState(false);
  const handle = useRef<{ stop(): void } | null>(null);
  const stop = () => { handle.current?.stop(); handle.current = null; setPlaying(false); onStep?.(null); };
  useEffect(() => () => { handle.current?.stop(); }, []);
  const play = () => {
    stop();
    const h = playSequence(ecouteItems(spec), (i) => onStep?.(i), spec.tempo);
    handle.current = h;
    setPlaying(true);
    h.done.then(() => { if (handle.current === h) { handle.current = null; setPlaying(false); onStep?.(null); } });
  };
  return (
    <button className="btn ecoute-btn" onClick={playing ? stop : play}>
      {playing ? '■ Arrêter' : `▶ ${spec.libelle ?? 'Écouter'}`}
    </button>
  );
}
