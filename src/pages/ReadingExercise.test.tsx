import { render, screen, fireEvent, act } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { ReadingExercise } from './ReadingExercise';
import { ReadingResults } from './ReadingResults';
import { DEFAULT_SETTINGS } from '../exercise/settings';
import { seededRng } from '../exercise/testRng';

vi.mock('../audio/piano', () => ({ playNote: vi.fn(), releaseNote: vi.fn(), unlockAudio: vi.fn(() => Promise.resolve()), loadPiano: vi.fn(() => Promise.resolve()), isPianoReady: () => true }));
vi.mock('../storage/db', () => ({ saveSession: vi.fn(() => Promise.resolve({ isRecord: false })) }));

function setup() {
  const settings = { ...DEFAULT_SETTINGS, noteCount: 2, pianoOctaves: 0 };
  const utils = render(
    <MemoryRouter initialEntries={[{ pathname: '/lecture/exercice', state: { settings } }]}>
      <Routes>
        <Route path="/lecture/exercice" element={<ReadingExercise rng={seededRng(11)} />} />
        <Route path="/lecture/resultats" element={<ReadingResults />} />
      </Routes>
    </MemoryRouter>,
  );
  fireEvent.click(screen.getByRole('button', { name: /démarrer/i }));
  return utils;
}
const targetMidi = (c: HTMLElement) => Number(c.querySelector('[data-target-midi]')!.getAttribute('data-target-midi'));
const key = (c: HTMLElement, m: number) => c.querySelector(`rect[data-midi="${m}"]`)!;

it('bonne réponse : compteur et touche verte', () => {
  const { container } = setup();
  const m = targetMidi(container);
  fireEvent.pointerDown(key(container, m), { pointerId: 1 });
  expect(screen.getByText('1 / 2')).toBeInTheDocument();
  expect(key(container, m).getAttribute('class')).toContain('key--ok');
});
it('mauvaise réponse : touche rouge et bonne touche indiquée', () => {
  const { container } = setup();
  const m = targetMidi(container);
  fireEvent.pointerDown(key(container, m + 1), { pointerId: 1 });
  expect(key(container, m + 1).getAttribute('class')).toContain('key--err');
  expect(key(container, m).getAttribute('class')).toContain('key--hint');
});
it('deux bonnes réponses : résultats à 100 %', async () => {
  const { container } = setup();
  fireEvent.pointerDown(key(container, targetMidi(container)), { pointerId: 1 });
  fireEvent.pointerUp(key(container, targetMidi(container)), { pointerId: 1 });
  fireEvent.pointerDown(key(container, targetMidi(container)), { pointerId: 2 });
  expect(await screen.findByLabelText('Précision : 100 %')).toHaveTextContent('100 %');
});
it('onglet caché : pause', () => {
  setup();
  Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
  act(() => { document.dispatchEvent(new Event('visibilitychange')); });
  expect(screen.getAllByText(/en pause/i).length).toBeGreaterThan(0);
  Object.defineProperty(document, 'hidden', { configurable: true, get: () => false });
});

it('indique la correspondance du clavier d’ordinateur', () => {
  setup();
  expect(screen.getByText(/Clavier d’ordinateur : Q = Do/)).toBeInTheDocument();
});

describe('recommencer', () => {
  it('remet les compteurs à zéro et réaffiche « Démarrer »', () => {
    const { container } = setup();
    fireEvent.pointerDown(key(container, targetMidi(container)), { pointerId: 1 });
    fireEvent.pointerUp(key(container, targetMidi(container)), { pointerId: 1 });
    expect(screen.getByText('1 / 2')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /recommencer/i }));
    expect(screen.getByText('0 / 2')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /démarrer/i })).toBeInTheDocument();
  });
  it('touche R : recommence', () => {
    setup();
    fireEvent.keyDown(window, { code: 'KeyR', key: 'r' });
    expect(screen.getByRole('button', { name: /démarrer/i })).toBeInTheDocument();
  });
  it('aussi depuis l’écran de pause', () => {
    setup();
    fireEvent.click(screen.getByRole('button', { name: /^pause$/i }));
    expect(screen.getAllByRole('button', { name: /recommencer/i }).length).toBe(2);
  });
});
