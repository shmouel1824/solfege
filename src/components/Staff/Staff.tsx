import { clefForPitch, staffStep, type Clef, type StaffLayout } from '../../theory/clef';
import { midiToPitch, type Pitch } from '../../theory/pitch';
import { ledgerSteps, stepToY, SPACE_PX, STEP_PX } from './geometry';
import './staff.css';

export interface StaffNote { id: string; pitch: Pitch; x: number; state: 'idle' | 'target' | 'ok' | 'err' | 'hidden' }

const GLYPH = {
  sol: '', fa: '', ut: '', head: '',
  [-2]: '', [-1]: '', 1: '', 2: '',
} as const;

/** Décalage horizontal de chaque altération devant la tête de note. */
const ACC_X = { [-2]: -26, [-1]: -15, 1: -16, 2: -17 } as const;

const PAD = 13 * SPACE_PX / 2; // place pour ~6 lignes supplémentaires
const STAFF_H = 4 * SPACE_PX;
const GRAND_GAP = 7 * SPACE_PX;
const FONT_SIZE = 4 * SPACE_PX; // SMuFL : 1 em = 4 interlignes
export const STAFF_LEFT_MARGIN = 64;

/** Pas de la ligne de référence de chaque clé, où se place l'origine du glyphe. */
const CLEF_ANCHOR: Record<Clef, { glyph: string; step: number }> = {
  sol: { glyph: GLYPH.sol, step: 2 },
  fa: { glyph: GLYPH.fa, step: 6 },
  ut3: { glyph: GLYPH.ut, step: 4 },
  ut4: { glyph: GLYPH.ut, step: 6 },
};

export interface Extent { low: number; high: number }

/** Marges haute et basse (px) : au moins PAD, plus la place des lignes supplémentaires de la plage. */
function pads(layout: StaffLayout, extent?: Extent): { top: number; bottom: number } {
  if (!extent) return { top: PAD, bottom: PAD };
  const topClef: Clef = layout === 'grand' ? 'sol' : layout;
  const bottomClef: Clef = layout === 'grand' ? 'fa' : layout;
  // la graphie bémol est la plus haute, le dièse la plus basse (marge d'un pas)
  const hi = staffStep(midiToPitch(extent.high, 'flat'), topClef);
  const lo = staffStep(midiToPitch(extent.low, 'sharp'), bottomClef);
  return {
    top: Math.max(PAD, (hi - 8 + 3) * STEP_PX),
    bottom: Math.max(PAD, (0 - lo + 3) * STEP_PX),
  };
}

export function staffHeight(layout: StaffLayout, extent?: Extent): number {
  const { top, bottom } = pads(layout, extent);
  return top + bottom + (layout === 'grand' ? STAFF_H * 2 + GRAND_GAP : STAFF_H);
}

export function Staff({ layout, notes, width, extent }: { layout: StaffLayout; notes: StaffNote[]; width: number; extent?: Extent }) {
  const { top: padTop } = pads(layout, extent);
  const staves: { clef: Clef; top: number }[] =
    layout === 'grand'
      ? [{ clef: 'sol', top: padTop }, { clef: 'fa', top: padTop + STAFF_H + GRAND_GAP }]
      : [{ clef: layout, top: padTop }];
  const height = staffHeight(layout, extent);
  const topOf = (c: Clef) => staves.find((s) => s.clef === c)!.top;

  return (
    <svg className="staff" viewBox={`0 0 ${width} ${height}`} width="100%" role="img" aria-label="Portée">
      {layout === 'grand' && (
        <line className="staff-brace" x1={4} x2={4} y1={staves[0].top} y2={staves[1].top + STAFF_H} />
      )}
      {staves.map(({ clef, top }) => (
        <g key={clef}>
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={i} className="staff-line" x1={layout === 'grand' ? 4 : 0} x2={width} y1={top + i * SPACE_PX} y2={top + i * SPACE_PX} />
          ))}
          <text className="smufl" x={14} y={stepToY(CLEF_ANCHOR[clef].step, top)} fontSize={FONT_SIZE}>{CLEF_ANCHOR[clef].glyph}</text>
        </g>
      ))}
      {notes.filter((n) => n.state !== 'hidden').map((n) => {
        const clef = clefForPitch(n.pitch, layout);
        const top = topOf(clef);
        const step = staffStep(n.pitch, clef);
        const y = stepToY(step, top);
        return (
          <g key={n.id} className={`note note--${n.state}`} transform={`translate(${n.x} 0)`}>
            {ledgerSteps(step).map((s) => (
              <line key={s} className="ledger-line" x1={-5} x2={19} y1={stepToY(s, top)} y2={stepToY(s, top)} />
            ))}
            {n.pitch.alter !== 0 && (
              <text className="smufl" x={ACC_X[n.pitch.alter as -2 | -1 | 1 | 2]} y={y} fontSize={FONT_SIZE}>
                {GLYPH[n.pitch.alter as -2 | -1 | 1 | 2]}
              </text>
            )}
            <text className="smufl" x={0} y={y} fontSize={FONT_SIZE}>{GLYPH.head}</text>
          </g>
        );
      })}
    </svg>
  );
}
