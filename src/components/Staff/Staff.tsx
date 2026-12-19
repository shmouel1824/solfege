import { clefForPitch, staffStep, type Clef, type StaffLayout } from '../../theory/clef';
import { midiToPitch, type Pitch } from '../../theory/pitch';
import type { Chiffrage, Duree, Figure } from '../../theory/duration';
import { ledgerSteps, stepToY, SPACE_PX, STEP_PX } from './geometry';
import './staff.css';

export interface StaffNote {
  id: string;
  pitch: Pitch;
  x: number;
  state: 'idle' | 'target' | 'ok' | 'err' | 'hidden';
  /** Absente : tête noire sans hampe (lecture de notes). */
  duree?: Duree;
  /** Texte affiché sous la portée. */
  label?: string;
  /** Nom de la note, écrit sous la portée de la note (option « nom des notes » des Réglages). */
  nom?: string;
  /** Mise en avant (couleur d'accent) sans être la cible. */
  highlight?: boolean;
  /** Grand système : force la portée (sinon : clé de sol à partir de Do3). */
  clef?: Clef;
}

const GLYPH = {
  sol: '', fa: '', ut: '', head: '',
  [-2]: '', [-1]: '', 1: '', 2: '',
} as const;

const HEADS: Record<Figure, string> = { ronde: '\uE0A2', blanche: '\uE0A3', noire: '\uE0A4', croche: '\uE0A4', 'double-croche': '\uE0A4' };
const FLAGS: Partial<Record<Figure, { up: string; down: string }>> = {
  croche: { up: '\uE240', down: '\uE241' },
  'double-croche': { up: '\uE242', down: '\uE243' },
};
const RESTS: Record<Figure, string> = { ronde: '\uE4E3', blanche: '\uE4E4', noire: '\uE4E5', croche: '\uE4E6', 'double-croche': '\uE4E7' };
/** Pas (position verticale) où se pose chaque silence. */
const REST_STEP: Record<Figure, number> = { ronde: 6, blanche: 4, noire: 4, croche: 4, 'double-croche': 4 };
const DOT = '\uE1E7';
const HEAD_W = 14; // largeur d'une tête de note noire
const STEM_LEN = 3.5 * 12;
const timeDigit = (d: string) => String.fromCharCode(0xe080 + Number(d));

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

export interface StaffProps {
  layout: StaffLayout;
  notes: StaffNote[];
  width: number;
  extent?: Extent;
  chiffrage?: Chiffrage;
  barlines?: number[];
  ties?: [string, string][];
  /** Armure : nombre de dièses (positif) ou de bémols (négatif), de -7 à 7. */
  armure?: number;
}

/** Pas (en clé de sol) des dièses puis des bémols de l'armure, dans l'ordre : Fa Do Sol Ré La Mi Si / Si Mi La Ré Sol Do Fa. */
const ARMURE_DIESES = [8, 5, 9, 6, 3, 7, 4];
const ARMURE_BEMOLS = [4, 7, 3, 6, 2, 5, 1];
export const ARMURE_PAS_X = 11;

/** Pas d'une altération d'armure dans une clé (la clé de fa est deux pas plus bas que la clé de sol). */
export function pasArmure(clef: Clef, i: number, diese: boolean): number {
  const s = (diese ? ARMURE_DIESES : ARMURE_BEMOLS)[i];
  return clef === 'fa' ? s - 2 : clef === 'ut3' ? s - 1 : clef === 'ut4' ? s + 1 : s;
}

function noteClef(n: StaffNote, layout: StaffLayout): Clef {
  return layout === 'grand' && n.clef ? n.clef : clefForPitch(n.pitch, layout);
}

export function Staff({ layout, notes, width, extent, chiffrage, barlines, ties, armure = 0 }: StaffProps) {
  const nbArmure = Math.min(7, Math.abs(armure));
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
          {Array.from({ length: nbArmure }, (_, i) => (
            <text key={`arm-${i}`} className="smufl armure" x={46 + i * ARMURE_PAS_X} y={stepToY(pasArmure(clef, i, armure > 0), top)} fontSize={FONT_SIZE}>
              {GLYPH[armure > 0 ? 1 : -1]}
            </text>
          ))}
        </g>
      ))}
      {chiffrage && staves.map(({ clef, top }) => {
        const [num, den] = chiffrage.split('/');
        return (
          <g key={`ts-${clef}`} className="time-signature">
            <text className="smufl" x={58 + nbArmure * ARMURE_PAS_X} y={stepToY(6, top)} fontSize={FONT_SIZE}>{timeDigit(num)}</text>
            <text className="smufl" x={58 + nbArmure * ARMURE_PAS_X} y={stepToY(2, top)} fontSize={FONT_SIZE}>{timeDigit(den)}</text>
          </g>
        );
      })}
      {barlines?.map((x, i) => (
        <line key={`bar-${i}`} className="barline" x1={x} x2={x} y1={staves[0].top} y2={staves[staves.length - 1].top + STAFF_H} />
      ))}
      {ties?.map(([a, b]) => {
        const na = notes.find((n) => n.id === a);
        const nb = notes.find((n) => n.id === b);
        if (!na || !nb) return null;
        const clef = noteClef(na, layout);
        const y = stepToY(staffStep(na.pitch, clef), topOf(clef)) + 9;
        const x1 = na.x + HEAD_W / 2 + 2;
        const x2 = nb.x + HEAD_W / 2 - 2;
        return <path key={`tie-${a}-${b}`} className="tie" d={`M ${x1} ${y} Q ${(x1 + x2) / 2} ${y + 12} ${x2} ${y}`} />;
      })}
      {[...new Set(notes.filter((n) => n.state === 'target').map((n) => n.x))].map((x) => (
        <rect key={`bande-${x}`} className="bande-active" x={x - 8} y={Math.max(2, staves[0].top - 3 * SPACE_PX)} width={HEAD_W + 16}
          height={Math.min(height - 2, staves[staves.length - 1].top + STAFF_H + 3 * SPACE_PX) - Math.max(2, staves[0].top - 3 * SPACE_PX)} rx={8} />
      ))}
      {notes.filter((n) => n.state !== 'hidden').map((n) => {
        const clef = noteClef(n, layout);
        const top = topOf(clef);
        const cls = `note note--${n.state}${n.highlight ? ' note--highlight' : ''}`;
        const yNom = n.nom ? Math.max(top + STAFF_H + 5 * STEP_PX, stepToY(staffStep(n.pitch, clef), top) + 5 * STEP_PX) : 0;
        const label = (n.label || n.nom) && (
          <>
            {n.label && <text className="note-label" x={HEAD_W / 2} y={staves[staves.length - 1].top + STAFF_H + 9 * STEP_PX} textAnchor="middle">{n.label}</text>}
            {n.nom && <text className="note-nom" x={HEAD_W / 2} y={yNom} textAnchor="middle">{n.nom}</text>}
          </>
        );
        if (n.duree?.silence) {
          const ry = stepToY(REST_STEP[n.duree.figure], top);
          return (
            <g key={n.id} className={cls} transform={`translate(${n.x} 0)`}>
              <text className="smufl" x={0} y={ry} fontSize={FONT_SIZE}>{RESTS[n.duree.figure]}</text>
              {n.duree.pointee && <text className="smufl" x={HEAD_W + 6} y={stepToY(5, top)} fontSize={FONT_SIZE}>{DOT}</text>}
              {label}
            </g>
          );
        }
        const step = staffStep(n.pitch, clef);
        const y = stepToY(step, top);
        const fig = n.duree?.figure;
        const hasStem = fig !== undefined && fig !== 'ronde';
        const up = step < 4;
        const flag = fig ? FLAGS[fig] : undefined;
        const stemX = up ? HEAD_W - 0.6 : 0.6;
        const stemEnd = up ? y - STEM_LEN : y + STEM_LEN;
        return (
          <g key={n.id} className={cls} transform={`translate(${n.x} 0)`}>
            {ledgerSteps(step).map((s) => (
              <line key={s} className="ledger-line" x1={-5} x2={19} y1={stepToY(s, top)} y2={stepToY(s, top)} />
            ))}
            {n.pitch.alter !== 0 && (
              <text className="smufl" x={ACC_X[n.pitch.alter as -2 | -1 | 1 | 2]} y={y} fontSize={FONT_SIZE}>
                {GLYPH[n.pitch.alter as -2 | -1 | 1 | 2]}
              </text>
            )}
            <text className="smufl note-head" x={0} y={y} fontSize={FONT_SIZE}>{fig ? HEADS[fig] : GLYPH.head}</text>
            {hasStem && <line className="stem" x1={stemX} x2={stemX} y1={y + (up ? -1 : 1)} y2={stemEnd} />}
            {flag && <text className="smufl" x={stemX} y={stemEnd} fontSize={FONT_SIZE}>{up ? flag.up : flag.down}</text>}
            {n.duree?.pointee && <text className="smufl" x={HEAD_W + 5} y={step % 2 === 0 ? y - STEP_PX : y} fontSize={FONT_SIZE}>{DOT}</text>}
            {label}
          </g>
        );
      })}
    </svg>
  );
}
