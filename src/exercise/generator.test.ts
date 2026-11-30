import { candidatePitches, nextPitch } from './generator';
import { DEFAULT_SETTINGS } from './settings';
import { pitchToMidi, type Pitch } from '../theory/pitch';
import { seededRng } from './testRng';

const S = DEFAULT_SETTINGS;
it('sans altérations : notes naturelles de la plage', () => {
  expect(candidatePitches({ ...S, low: 60, high: 64, accidentals: 'aucune' }).map(pitchToMidi)).toEqual([60, 62, 64]);
});
it('altérations simples : dièses et bémols des touches noires', () => {
  const c = candidatePitches({ ...S, low: 60, high: 62, accidentals: 'simples' });
  expect(c.map(pitchToMidi).sort()).toEqual([60, 61, 61, 62]);
});
it('altérations rares : Si♯ s’ajoute à Do', () => {
  expect(candidatePitches({ ...S, low: 60, high: 60, accidentals: 'rares' }).length).toBe(2);
});
it('doubles altérations', () => {
  const c = candidatePitches({ ...S, low: 60, high: 60, accidentals: 'doubles' });
  expect(c.some((p) => p.alter === -2)).toBe(true); // Ré𝄫3
});
it('jamais deux fois la même touche de suite', () => {
  const rng = seededRng(1);
  let prev: Pitch | undefined;
  for (let i = 0; i < 200; i++) {
    const p = nextPitch(S, rng, prev);
    if (prev) expect(pitchToMidi(p)).not.toBe(pitchToMidi(prev));
    prev = p;
  }
});
it('reste dans la plage', () => {
  const rng = seededRng(2);
  for (let i = 0; i < 200; i++) {
    const m = pitchToMidi(nextPitch(S, rng));
    expect(m).toBeGreaterThanOrEqual(S.low);
    expect(m).toBeLessThanOrEqual(S.high);
  }
});
it('les poids favorisent les notes ratées', () => {
  const rng = seededRng(3);
  let hits = 0;
  for (let i = 0; i < 1000; i++) if (pitchToMidi(nextPitch(S, rng, undefined, new Map([[64, 10]]))) === 64) hits++;
  expect(hits / 1000).toBeGreaterThan(0.4);
});
it('lève une erreur plutôt que boucler sans candidat', () => {
  expect(() => nextPitch({ ...S, low: 61, high: 61 }, seededRng(4))).toThrow();
});
