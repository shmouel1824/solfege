vi.mock('tone', () => {
  const triggerAttack = vi.fn();
  const triggerRelease = vi.fn();
  class Sampler {
    triggerAttack = triggerAttack;
    triggerRelease = triggerRelease;
    constructor(opts: { onload?: () => void }) { setTimeout(() => opts.onload?.(), 0); }
    toDestination() { return this; }
  }
  const ctx = { state: 'suspended' };
  return {
    __ctx: ctx,
    getContext: () => ctx,
    start: vi.fn(() => { ctx.state = 'running'; return Promise.resolve(); }),
    Sampler,
    Frequency: (v: number) => ({ toFrequency: () => 440 * 2 ** ((v - 69) / 12) }),
    __spies: { triggerAttack, triggerRelease },
  };
});
import * as Tone from 'tone';
import { SAMPLE_FILES, playNote, unlockAudio, loadPiano, isPianoReady } from './piano';

it('liste 30 échantillons nommés comme le dépôt Salamander', () => {
  expect(Object.keys(SAMPLE_FILES)).toHaveLength(30);
  expect(SAMPLE_FILES['D#1']).toBe('Ds1.mp3');
  expect(SAMPLE_FILES.A0).toBe('A0.mp3');
  expect(SAMPLE_FILES.C8).toBe('C8.mp3');
});
it('ignore une note demandée avant chargement', () => {
  expect(isPianoReady()).toBe(false);
  expect(() => playNote(60)).not.toThrow();
});
it('déverrouille l’audio une seule fois', async () => {
  await unlockAudio();
  await unlockAudio();
  expect(Tone.start).toHaveBeenCalledTimes(1);
});
it('joue une fois chargé', async () => {
  await loadPiano();
  expect(isPianoReady()).toBe(true);
  playNote(60, 0.8);
  // @ts-expect-error espion du mock
  expect(Tone.__spies.triggerAttack).toHaveBeenCalledWith(expect.closeTo(261.63, 1), undefined, 0.8);
});

it('réessaie de déverrouiller si le contexte audio n’est toujours pas actif', async () => {
  const start = Tone.start as unknown as ReturnType<typeof vi.fn>;
  start.mockClear();
  start.mockImplementation(() => Promise.resolve()); // hors geste : le contexte reste suspendu
  // @ts-expect-error état simulé du mock
  Tone.__ctx.state = 'suspended';
  await unlockAudio();
  await unlockAudio();
  expect(Tone.start).toHaveBeenCalledTimes(2);
  // @ts-expect-error état simulé du mock
  Tone.__ctx.state = 'running';
  await unlockAudio();
  expect(Tone.start).toHaveBeenCalledTimes(2);
});
