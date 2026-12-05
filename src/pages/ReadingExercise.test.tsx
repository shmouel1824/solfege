import { render, screen, fireEvent, act } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { ReadingExercise } from './ReadingExercise';
import { ReadingResults } from './ReadingResults';
import { DEFAULT_SETTINGS } from '../exercise/settings';
import { seededRng } from '../exercise/testRng';

vi.mock('../audio/piano', () => ({ playNote: vi.fn(), releaseNote: vi.fn(), unlockAudio: vi.fn(() => Promise.resolve()), loadPiano: vi.fn(() => Promise.resolve()), isPianoReady: () => true }));
vi.mock('../storage/db', () => ({ saveSession: vi.fn(() => Promise.resolve({ isRecord: false })) }));

function setup(extra: Partial<typeof DEFAULT_SETTINGS> = {}) {
  const settings = { ...DEFAULT_SETTINGS, noteCount: 2, pianoOctaves: 0, ...extra };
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

describe('réglages pendant la séance', () => {
  beforeEach(() => localStorage.clear());
  const answer = (c: HTMLElement) => {
    const m = targetMidi(c);
    fireEvent.pointerDown(key(c, m), { pointerId: 1 });
    fireEvent.pointerUp(key(c, m), { pointerId: 1 });
  };
  it('bandeau des réglages en cours', () => {
    setup();
    expect(screen.getByText(/statique · 2 notes/i)).toBeInTheDocument();
  });
  it('ouvrir les réglages met en pause, fermer reprend', () => {
    setup();
    fireEvent.click(screen.getByRole('button', { name: /⚙ réglages/i }));
    expect(screen.getByRole('dialog', { name: /réglages de la séance/i })).toBeInTheDocument();
    expect(screen.getByText('En pause', { selector: '.overlay-title' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /fermer les réglages/i }));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.queryByText('En pause', { selector: '.overlay-title' })).toBeNull();
  });
  it('nombre de notes : appliqué sans perdre la séance, et retenu', () => {
    const { container } = setup();
    answer(container);
    fireEvent.click(screen.getByRole('button', { name: /⚙ réglages/i }));
    fireEvent.change(screen.getByLabelText('Nombre de notes'), { target: { value: '6' } });
    expect(screen.getByText('1 / 6')).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('solfege.reglages')!).noteCount).toBe(6);
  });
  it('changer la clé relance la séance', () => {
    const { container } = setup();
    answer(container);
    fireEvent.click(screen.getByRole('button', { name: /⚙ réglages/i }));
    fireEvent.change(screen.getByLabelText('Clé'), { target: { value: 'fa' } });
    expect(screen.getByText('0 / 2')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /démarrer/i })).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('solfege.reglages')!).layout).toBe('fa');
  });
  it('plage invalide : message, rien n’est relancé', () => {
    const { container } = setup();
    answer(container);
    fireEvent.click(screen.getByRole('button', { name: /⚙ réglages/i }));
    fireEvent.change(screen.getByLabelText('De'), { target: { value: '100' } });
    expect(screen.getByRole('alert')).toHaveTextContent(/plus basse/i);
    expect(screen.getByText('1 / 2')).toBeInTheDocument();
  });
  it('touche C : ouvre et ferme', () => {
    setup();
    fireEvent.keyDown(window, { code: 'KeyC', key: 'c' });
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.keyDown(window, { code: 'KeyC', key: 'c' });
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});

describe('panneau : fermer sans le ✕', () => {
  it('clic en dehors : ferme et la séance reprend', () => {
    setup();
    fireEvent.click(screen.getByRole('button', { name: /⚙ réglages/i }));
    fireEvent.pointerDown(screen.getByTestId('settings-backdrop'));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.queryByText('En pause', { selector: '.overlay-title' })).toBeNull();
  });
  it('Échap : ferme le panneau', () => {
    setup();
    fireEvent.click(screen.getByRole('button', { name: /⚙ réglages/i }));
    fireEvent.keyDown(window, { code: 'Escape', key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.queryByText('En pause', { selector: '.overlay-title' })).toBeNull();
  });
});

describe('« Montre-moi la note »', () => {
  beforeEach(() => vi.useFakeTimers({ toFake: ['performance', 'requestAnimationFrame', 'cancelAnimationFrame', 'Date'] }));
  afterEach(() => vi.useRealTimers());
  const wait = (ms: number) => act(() => { vi.advanceTimersByTime(ms); });
  it('absent tant que la note est visible, puis visible ; cliquer compte une erreur', () => {
    setup({ mode: 'flash', flashMs: 300 });
    expect(screen.queryByRole('button', { name: /montre-moi la note/i })).toBeNull();
    wait(500);
    fireEvent.click(screen.getByRole('button', { name: /montre-moi la note/i }));
    expect(screen.getByText('Erreurs').nextSibling).toHaveTextContent('1');
    expect(screen.getByText('Aides').nextSibling).toHaveTextContent('1');
    expect(screen.queryByRole('button', { name: /montre-moi la note/i })).toBeNull();
  });
  it('touche V', () => {
    setup({ mode: 'flash', flashMs: 300 });
    wait(500);
    fireEvent.keyDown(window, { code: 'KeyV', key: 'v' });
    expect(screen.getByText('Aides').nextSibling).toHaveTextContent('1');
  });
});

describe('options du défilant pendant la séance', () => {
  beforeEach(() => localStorage.clear());
  it('cases dans le panneau ; « Attendre ma note » appliquée et retenue', () => {
    setup({ mode: 'defilant' });
    fireEvent.click(screen.getByRole('button', { name: /⚙ réglages/i }));
    fireEvent.click(screen.getByLabelText(/attendre ma note/i));
    expect(JSON.parse(localStorage.getItem('solfege.reglages')!).waitForNote).toBe(true);
    expect(screen.getByText(/attendre ma note/i, { selector: '.settings-strip span' })).toBeInTheDocument();
  });
  it('notes à venir en gris : classe sur la portée', () => {
    const { container } = setup({ mode: 'defilant', dimUpcoming: true });
    expect(container.querySelector('.staff-card--dim')).not.toBeNull();
  });
  it('pas de cases hors mode défilant', () => {
    setup();
    fireEvent.click(screen.getByRole('button', { name: /⚙ réglages/i }));
    expect(screen.queryByLabelText(/attendre ma note/i)).toBeNull();
  });
});
