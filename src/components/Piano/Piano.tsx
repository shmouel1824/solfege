import { memo, useRef } from 'react';
import { keyLayout } from './layout';
import { midiToPitch, pitchName } from '../../theory/pitch';
import './piano.css';

export type KeyMark = 'ok' | 'err' | 'hint' | 'pressed';

export interface PianoProps {
  low: number;
  high: number;
  marks?: ReadonlyMap<number, KeyMark>;
  showLabels?: boolean;
  onNoteOn: (midi: number) => void;
  onNoteOff?: (midi: number) => void;
  onShift?: (deltaOctaves: -1 | 1) => void;
  heatmap?: ReadonlyMap<number, number>; // 0..5
}

const WHITE_W = 40;
const H_WHITE = 170;
const H_BLACK = 106;

function PianoImpl({ low, high, marks, showLabels, onNoteOn, onNoteOff, onShift, heatmap }: PianoProps) {
  const whiteCount = keyLayout(low, high, 1).filter((k) => !k.black).length;
  const W = whiteCount * WHITE_W;
  const keys = keyLayout(low, high, W);
  const active = useRef(new Map<number, number>()); // pointerId → midi

  const press = (pointerId: number, midi: number) => {
    if (active.current.get(pointerId) === midi) return;
    release(pointerId);
    active.current.set(pointerId, midi);
    onNoteOn(midi); // directement dans le gestionnaire d'événement (latence)
  };
  const release = (pointerId: number) => {
    const m = active.current.get(pointerId);
    if (m === undefined) return;
    active.current.delete(pointerId);
    onNoteOff?.(m);
  };
  const midiAt = (x: number, y: number): number | null => {
    if (typeof document.elementFromPoint !== 'function') return null;
    const el = document.elementFromPoint(x, y) as Element | null;
    const v = el?.getAttribute?.('data-midi');
    return v ? Number(v) : null;
  };

  const renderKey = (k: (typeof keys)[number]) => {
    const mark = marks?.get(k.midi);
    const heat = heatmap?.get(k.midi);
    const cls = ['key', k.black ? 'key--black' : 'key--white', mark ? `key--${mark}` : '', heat !== undefined ? `heat--${heat}` : ''].join(' ').trim();
    const h = k.black ? H_BLACK : H_WHITE;
    const label = showLabels && !k.black ? pitchName(midiToPitch(k.midi)) : null;
    const isC = k.midi % 12 === 0;
    return (
      <g key={k.midi}>
        <rect
          className={cls}
          data-midi={k.midi}
          x={k.x + (k.black ? 0 : 0.5)}
          y={0}
          width={k.width - (k.black ? 0 : 1)}
          height={h}
          rx={k.black ? 3 : 5}
          onPointerDown={(e) => { e.preventDefault(); press(e.pointerId, k.midi); }}
          onPointerUp={(e) => release(e.pointerId)}
        />
        {(label || (isC && !showLabels && !k.black)) && (
          <text className={`key-label ${label ? '' : 'key-label--c'}`} x={k.x + k.width / 2} y={h - 12} textAnchor="middle" pointerEvents="none">
            {label ?? pitchName(midiToPitch(k.midi))}
          </text>
        )}
      </g>
    );
  };

  return (
    <div className="piano">
      {onShift && (
        <button className="piano-shift" aria-label="Octave inférieure" onClick={() => onShift(-1)}>‹</button>
      )}
      <svg
        className="piano-svg"
        viewBox={`0 0 ${W} ${H_WHITE + 2}`}
        onPointerMove={(e) => {
          if (!active.current.has(e.pointerId)) return;
          const m = midiAt(e.clientX, e.clientY);
          if (m !== null) press(e.pointerId, m);
        }}
        onPointerUp={(e) => release(e.pointerId)}
        onPointerCancel={(e) => release(e.pointerId)}
        onPointerLeave={(e) => release(e.pointerId)}
        role="group"
        aria-label="Piano"
      >
        {keys.filter((k) => !k.black).map(renderKey)}
        {keys.filter((k) => k.black).map(renderKey)}
      </svg>
      {onShift && (
        <button className="piano-shift" aria-label="Octave supérieure" onClick={() => onShift(1)}>›</button>
      )}
    </div>
  );
}

/** Mémoïsé : l'exercice se redessine à chaque image, le piano seulement quand ses props changent. */
export const Piano = memo(PianoImpl);
