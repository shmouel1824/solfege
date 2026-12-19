import { render, screen, fireEvent, act } from '@testing-library/react';
import { ScreenView, ecranHasPiano, RichText } from './ScreenView';
import type { Ecran } from '../types';

const audio = vi.hoisted(() => ({ playNote: vi.fn(), releaseNote: vi.fn(), unlockAudio: vi.fn(() => Promise.resolve()), loadPiano: vi.fn(() => Promise.resolve()), isPianoReady: () => true }));
vi.mock('../../audio/piano', () => audio);
const rhythm = vi.hoisted(() => ({ stop: vi.fn(), playSequence: vi.fn() }));
vi.mock('../../audio/rhythm', () => ({ playSequence: rhythm.playSequence.mockImplementation(() => ({ stop: rhythm.stop, done: new Promise(() => {}) })) }));

beforeEach(() => { audio.playNote.mockClear(); rhythm.stop.mockClear(); rhythm.playSequence.mockClear(); });
const key = (c: HTMLElement, m: number) => c.querySelector(`rect[data-midi="${m}"]`)!;

it('texte seul : prêt immédiatement, gras pris en charge', () => {
  const ready = vi.fn();
  render(<ScreenView ecran={{ id: 'a', titre: 'La portée', texte: 'Elle a **cinq lignes**.' }} onReady={ready} />);
  expect(screen.getByRole('heading', { name: 'La portée' })).toBeInTheDocument();
  expect(screen.getByText('cinq lignes').tagName).toBe('STRONG');
  expect(ready).toHaveBeenLastCalledWith(true);
});

const defi: Ecran = { id: 'd', defi: { consigne: 'Joue le Do central.', mode: 'une', attendu: ['Do3'], explication: 'Le Do central est Do3.' } };
it('défi : erreur en rouge, solution après 3 essais', () => {
  const ready = vi.fn();
  const { container } = render(<ScreenView ecran={defi} onReady={ready} />);
  expect(ready).toHaveBeenLastCalledWith(false);
  fireEvent.pointerDown(key(container, 62), { pointerId: 1 });
  expect(key(container, 62).getAttribute('class')).toContain('key--err');
  expect(ready).toHaveBeenLastCalledWith(false);
  fireEvent.pointerUp(key(container, 62), { pointerId: 1 });
  fireEvent.pointerDown(key(container, 64), { pointerId: 2 }); fireEvent.pointerUp(key(container, 64), { pointerId: 2 });
  fireEvent.pointerDown(key(container, 65), { pointerId: 3 }); fireEvent.pointerUp(key(container, 65), { pointerId: 3 });
  expect(key(container, 60).getAttribute('class')).toContain('key--hint');
  expect(screen.getByText('Le Do central est Do3.')).toBeInTheDocument();
  expect(ready).toHaveBeenLastCalledWith(true);
});
it('défi réussi', () => {
  const ready = vi.fn();
  const { container } = render(<ScreenView ecran={defi} onReady={ready} />);
  fireEvent.pointerDown(key(container, 60), { pointerId: 1 });
  expect(screen.getByText(/Bravo/)).toBeInTheDocument();
  expect(ready).toHaveBeenLastCalledWith(true);
  expect(audio.playNote).toHaveBeenCalledWith(60, expect.any(Number));
});
it('défi « ensemble » : arpège lent → consigne de jouer ensemble, sans compter d’essai', () => {
  const now = vi.spyOn(performance, 'now');
  const { container } = render(<ScreenView ecran={{ id: 'c', defi: { consigne: 'Joue Do et Mi ensemble.', mode: 'ensemble', attendu: ['Do3', 'Mi3'] } }} onReady={() => {}} />);
  now.mockReturnValue(0); fireEvent.pointerDown(key(container, 60), { pointerId: 1 });
  now.mockReturnValue(500); fireEvent.pointerDown(key(container, 64), { pointerId: 2 });
  expect(screen.getByText(/ensemble/i, { selector: '.defi-message' })).toBeInTheDocument();
  expect(container.querySelector('.key--err')).toBeNull();
  now.mockRestore();
});

const qcm: Ecran = { id: 'q', qcm: { question: 'Combien de lignes ?', choix: ['4', '5', '6'], correct: 1, explication: 'La portée a 5 lignes.' } };
it('QCM au clavier (touche 2)', () => {
  const ready = vi.fn();
  render(<ScreenView ecran={qcm} onReady={ready} />);
  act(() => { fireEvent.keyDown(window, { code: 'Digit2' }); });
  expect(screen.getByText(/Juste/)).toBeInTheDocument();
  expect(screen.getByText('La portée a 5 lignes.')).toBeInTheDocument();
  expect(ready).toHaveBeenLastCalledWith(true);
  expect(audio.playNote).not.toHaveBeenCalled();
});
it('QCM : mauvaise réponse', () => {
  render(<ScreenView ecran={qcm} onReady={() => {}} />);
  fireEvent.click(screen.getByRole('button', { name: '4' }));
  expect(screen.getByText(/Pas tout à fait/)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: '5' }).className).toContain('choice--correct');
});

it('écoute : lecture puis arrêt au démontage', () => {
  const { unmount } = render(<ScreenView ecran={{ id: 'e', ecoute: { rythme: ['noire', 'noire', 'blanche'] } }} onReady={() => {}} />);
  fireEvent.click(screen.getByRole('button', { name: /Écouter/ }));
  expect(rhythm.playSequence).toHaveBeenCalledWith([{ midi: 69, beats: 1 }, { midi: 69, beats: 1 }, { midi: 69, beats: 2 }], expect.any(Function), undefined);
  unmount();
  expect(rhythm.stop).toHaveBeenCalled();
});

it('ecranHasPiano', () => {
  expect(ecranHasPiano(defi)).toBe(true);
  expect(ecranHasPiano({ id: 'p', piano: { de: 'Do3', a: 'Si4' } })).toBe(true);
  expect(ecranHasPiano(qcm)).toBe(false);
});

it('défi « ensemble » : validé après la fenêtre, refusé si une note étrangère arrive', () => {
  vi.useFakeTimers();
  const now = vi.spyOn(performance, 'now');
  const ecran: Ecran = { id: 'acc', defi: { consigne: 'Joue Do et Mi ensemble.', mode: 'ensemble', attendu: ['Do3', 'Mi3'] } };
  const ok = render(<ScreenView ecran={ecran} onReady={() => {}} />);
  now.mockReturnValue(0); fireEvent.pointerDown(key(ok.container, 60), { pointerId: 1 });
  now.mockReturnValue(30); fireEvent.pointerDown(key(ok.container, 64), { pointerId: 2 });
  expect(screen.queryByText(/Bravo/)).toBeNull();
  now.mockReturnValue(200); act(() => { vi.advanceTimersByTime(200); });
  expect(screen.getByText(/Bravo/)).toBeInTheDocument();
  ok.unmount();
  const ko = render(<ScreenView ecran={ecran} onReady={() => {}} />);
  now.mockReturnValue(1000); fireEvent.pointerDown(key(ko.container, 60), { pointerId: 1 });
  now.mockReturnValue(1030); fireEvent.pointerDown(key(ko.container, 64), { pointerId: 2 });
  now.mockReturnValue(1060); fireEvent.pointerDown(key(ko.container, 65), { pointerId: 3 });
  now.mockReturnValue(1300); act(() => { vi.advanceTimersByTime(300); });
  expect(screen.queryByText(/Bravo/)).toBeNull();
  expect(key(ko.container, 65).getAttribute('class')).toContain('key--err');
  now.mockRestore(); vi.useRealTimers();
});

it('RichText : *italique* et **gras**, sans astérisque visible', () => {
  const { container } = render(<p><RichText text={'L’hymne *Ut queant laxis* et **Guido**.'} /></p>);
  expect(container.querySelector('em')!.textContent).toBe('Ut queant laxis');
  expect(container.querySelector('strong')!.textContent).toBe('Guido');
  expect(container.textContent).not.toContain('*');
});

it('écoute : la note mise en avant suit le son, en sautant la note liée', () => {
  let onStep: (i: number) => void = () => {};
  rhythm.playSequence.mockImplementationOnce((_items: unknown, cb: (i: number) => void) => { onStep = cb; return { stop: rhythm.stop, done: new Promise(() => {}) }; });
  const { container } = render(<ScreenView onReady={() => {}} ecran={{
    id: 't', ecoute: { rythme: ['blanche.', 'noire'] },
    portee: { layout: 'sol', notes: [{ note: 'Sol3', duree: 'blanche' }, { note: 'Sol3', duree: 'noire' }, { note: 'Si3', duree: 'noire' }], liaisons: [[0, 1]] },
  }} />);
  fireEvent.click(screen.getByRole('button', { name: /Écouter/ }));
  act(() => onStep(1));
  const notes = container.querySelectorAll('.staff .note');
  expect(notes[2].getAttribute('class')).toContain('note--highlight');
  expect(notes[1].getAttribute('class')).not.toContain('note--highlight');
});

it('écoute : une liaison d’expression (hauteurs différentes) ne saute pas de note', () => {
  let onStep: (i: number) => void = () => {};
  rhythm.playSequence.mockImplementationOnce((_items: unknown, cb: (i: number) => void) => { onStep = cb; return { stop: rhythm.stop, done: new Promise(() => {}) }; });
  const { container } = render(<ScreenView onReady={() => {}} ecran={{
    id: 'l', ecoute: { notes: ['Mi3', 'Sol3'] },
    portee: { layout: 'sol', notes: [{ note: 'Mi3', duree: 'noire' }, { note: 'Sol3', duree: 'noire' }], liaisons: [[0, 1]] },
  }} />);
  fireEvent.click(screen.getByRole('button', { name: /Écouter/ }));
  act(() => onStep(1));
  expect(container.querySelectorAll('.staff .note')[1].getAttribute('class')).toContain('note--highlight');
});

it('écoute d’accords : les notes « Do3+Mi3+Sol3 » sonnent ensemble, avec durée, force et tempo', async () => {
  const { ecouteItems } = await import('./EcouteButton');
  expect(ecouteItems({ notes: ['Do3+Mi3+Sol3', 'Ré3'], durees: ['blanche', 'noire'], velocites: [0.2, 0.9] }))
    .toEqual([{ midi: 60, accord: [64, 67], beats: 2, velocite: 0.2 }, { midi: 62, beats: 1, velocite: 0.9 }]);
});
