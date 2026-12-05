import { DEFAULT_SETTINGS, type ReadingSettings } from './settings';
import { canProgress, extendRange, neighborMidi, neighborName, newNoteWeights, pushRecent, stayWeights } from './progression';

const s = (o: Partial<ReadingSettings> = {}): ReadingSettings => ({ ...DEFAULT_SETTINGS, low: 60, high: 67, accidentals: 'aucune', ...o });

describe('neighborMidi', () => {
  it('Do3–Sol3 sans altérations : La3 au-dessus, Si2 en dessous', () => {
    expect(neighborMidi(s(), 'up')).toBe(69);
    expect(neighborMidi(s(), 'down')).toBe(59);
  });
  it('saute les touches noires sans altérations', () => {
    expect(neighborMidi(s({ high: 64 }), 'up')).toBe(65);
  });
  it('demi-ton suivant avec altérations', () => {
    expect(neighborMidi(s({ accidentals: 'simples' }), 'up')).toBe(68);
    expect(neighborMidi(s({ accidentals: 'simples' }), 'down')).toBe(59);
  });
  it('null aux limites du piano', () => {
    expect(neighborMidi(s({ high: 108 }), 'up')).toBeNull();
    expect(neighborMidi(s({ low: 21 }), 'down')).toBeNull();
  });
});

it('extendRange élargit la bonne limite', () => {
  expect(extendRange(s(), 'up')).toEqual({ settings: s({ high: 69 }), midi: 69 });
  expect(extendRange(s(), 'down')).toEqual({ settings: s({ low: 59 }), midi: 59 });
  expect(extendRange(s({ high: 108 }), 'up')).toBeNull();
});

it('neighborName : dièse en montant, bémol en descendant', () => {
  expect(neighborName(69, 'up')).toBe('La3');
  expect(neighborName(68, 'up')).toBe('Sol♯3');
  expect(neighborName(66, 'down')).toBe('Sol♭3');
});

it('seuil de 90 % inclus', () => {
  expect(canProgress(0.9)).toBe(true);
  expect(canProgress(0.89)).toBe(false);
});

it('poids : nouvelle note ×3, rester ×2', () => {
  expect(newNoteWeights(69)).toEqual([[69, 3]]);
  const w = stayWeights([69], [
    { midi: 62, ok: 2, err: 1, totalReactionMs: 0 },
    { midi: 64, ok: 3, err: 0, totalReactionMs: 0 },
  ]);
  expect(w).toContainEqual([69, 2]);
  expect(w).toContainEqual([62, 2]);
  expect(w.some(([m]) => m === 64)).toBe(false);
});

it('pushRecent garde les 2 dernières', () => {
  expect(pushRecent([1, 2], 3)).toEqual([2, 3]);
  expect(pushRecent([], 5)).toEqual([5]);
});
