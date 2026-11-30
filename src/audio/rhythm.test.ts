const audio = vi.hoisted(() => ({ playNote: vi.fn(), releaseNote: vi.fn(), unlockAudio: vi.fn(() => Promise.resolve()), loadPiano: vi.fn(() => Promise.resolve()) }));
vi.mock('./piano', () => audio);
import { planSequence, playSequence } from './rhythm';

beforeEach(() => { vi.useFakeTimers(); Object.values(audio).forEach((f) => f.mockClear()); });
afterEach(() => vi.useRealTimers());

const items = [{ midi: 69, beats: 1 }, { midi: null, beats: 1 }, { midi: 69, beats: 2 }];

it('planifie au tempo 72', () => {
  const plan = planSequence(items);
  expect(plan.map((e) => Math.round(e.startMs))).toEqual([0, 833, 1667]);
  expect(Math.round(plan[2].durMs)).toBe(1667);
  expect(plan[1].midi).toBeNull();
});
it('joue les notes et signale chaque étape', async () => {
  const steps: number[] = [];
  const h = playSequence(items, (i) => steps.push(i));
  await vi.advanceTimersByTimeAsync(1);
  expect(steps).toEqual([0]);
  expect(audio.playNote).toHaveBeenCalledWith(69, expect.any(Number));
  await vi.advanceTimersByTimeAsync(840);
  expect(steps).toEqual([0, 1]);
  expect(audio.playNote).toHaveBeenCalledTimes(1);
  await vi.advanceTimersByTimeAsync(4000);
  expect(steps).toEqual([0, 1, 2]);
  await h.done;
});
it('stop() coupe tout, sans note qui traîne', async () => {
  const steps: number[] = [];
  const h = playSequence([{ midi: 69, beats: 2 }, { midi: 71, beats: 1 }], (i) => steps.push(i));
  await vi.advanceTimersByTimeAsync(900);
  h.stop();
  expect(audio.releaseNote).toHaveBeenCalledWith(69);
  await vi.advanceTimersByTimeAsync(5000);
  expect(steps).toEqual([0]);
  expect(audio.playNote).toHaveBeenCalledTimes(1);
  await h.done;
});
