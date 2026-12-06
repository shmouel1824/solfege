import { render, screen, fireEvent, act } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import type { Lesson as L, Question } from '../cours/types';

vi.mock('../audio/piano', () => ({ playNote: vi.fn(), releaseNote: vi.fn(), unlockAudio: vi.fn(() => Promise.resolve()), loadPiano: vi.fn(() => Promise.resolve()) }));
const store = vi.hoisted(() => ({
  progress: new Map<string, unknown>(),
  getLessonProgress: vi.fn(),
  saveLessonProgress: vi.fn(),
  recordNotion: vi.fn(),
}));
vi.mock('../storage/db', () => ({
  getLessonProgress: store.getLessonProgress.mockImplementation(() => Promise.resolve(store.progress)),
  saveLessonProgress: store.saveLessonProgress.mockImplementation((u) => Promise.resolve(u)),
  recordNotion: store.recordNotion.mockImplementation(() => Promise.resolve()),
}));
const LESSON: L = {
  id: '9.9', niveau: 1, titre: 'Leçon test', resume: '',
  ecrans: [
    { id: 'a', titre: 'Écran A', texte: 'Un.' },
    { id: 'b', titre: 'Écran B', texte: 'Deux.' },
    { id: 'c', titre: 'Écran C', texte: 'Trois.' },
  ],
  serie: { generateurs: [{ id: 'ligne-cle' }], nombre: 2 },
  savoirPlus: [{ titre: 'Le secret de Guido', texte: 'Une histoire.', source: 'Source interne à ne pas afficher' }],
};
vi.mock('../cours/content', () => ({ lessonById: (id: string) => (id === '9.9' ? LESSON : undefined) }));
const qcm = (i: number): Question => ({ generateur: 'ligne-cle', enonce: `Q${i} ?`, reponse: { type: 'choix', choix: ['oui', 'non'], correct: 0 }, explication: 'E.' });
vi.mock('../cours/generators', () => ({ makeSerie: () => [qcm(1), qcm(2)] }));
import { Lesson } from './Lesson';
import { SavoirPlus } from './SavoirPlus';

beforeEach(() => { store.progress = new Map(); store.saveLessonProgress.mockClear(); store.recordNotion.mockClear(); });
const setup = async (path = '/cours/9.9') => {
  const r = render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/cours/:id" element={<Lesson />} />
        <Route path="/cours/:id/en-savoir-plus" element={<SavoirPlus />} />
      </Routes>
    </MemoryRouter>,
  );
  await screen.findByRole('heading', { level: 1, name: /Leçon test/ });
  // La progression se charge, puis l'écran se déclare prêt : on attend les deux (machine lente comprise).
  await act(async () => {});
  return r;
};

it('avance d’écran en écran et enregistre la position', async () => {
  await setup();
  expect(screen.getByRole('heading', { name: 'Écran A' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /suivant/i }));
  expect(screen.getByRole('heading', { name: 'Écran B' })).toBeInTheDocument();
  expect(store.saveLessonProgress).toHaveBeenCalledWith({ id: '9.9', etat: 'commencee', dernierEcran: 1 });
});
it('reprend à l’écran où l’on s’était arrêté', async () => {
  store.progress = new Map([['9.9', { id: '9.9', etat: 'commencee', dernierEcran: 2, meilleurScore: 0, etoiles: 0, misAJour: 1 }]]);
  await setup();
  expect(screen.getByRole('heading', { name: 'Écran C' })).toBeInTheDocument();
});
it('flèches : navigation sur un écran sans piano', async () => {
  await setup();
  act(() => { fireEvent.keyDown(window, { code: 'ArrowRight' }); });
  expect(screen.getByRole('heading', { name: 'Écran B' })).toBeInTheDocument();
});
it('série complète : étoiles et progression terminée', async () => {
  await setup();
  fireEvent.click(screen.getByRole('button', { name: /suivant/i }));
  fireEvent.click(screen.getByRole('button', { name: /suivant/i }));
  fireEvent.click(screen.getByRole('button', { name: /exercices/i }));
  fireEvent.click(screen.getByRole('button', { name: /oui/ }));
  fireEvent.click(screen.getByRole('button', { name: /suivant/i }));
  fireEvent.click(screen.getByRole('button', { name: /oui/ }));
  fireEvent.click(screen.getByRole('button', { name: /voir le résultat/i }));
  expect(await screen.findByText('★★★')).toBeInTheDocument();
  expect(store.saveLessonProgress).toHaveBeenCalledWith({ id: '9.9', etat: 'terminee', meilleurScore: 1, etoiles: 3 });
  expect(store.recordNotion).toHaveBeenCalledTimes(2);
  fireEvent.click(screen.getByRole('button', { name: /en savoir plus/i }));
  expect(screen.getByText('Le secret de Guido')).toBeInTheDocument();
  expect(screen.queryByText(/Source interne/)).toBeNull();
});
it('série interrompue : aucune étoile enregistrée', async () => {
  const { unmount } = await setup();
  fireEvent.click(screen.getByRole('button', { name: /suivant/i }));
  fireEvent.click(screen.getByRole('button', { name: /suivant/i }));
  fireEvent.click(screen.getByRole('button', { name: /exercices/i }));
  fireEvent.click(screen.getByRole('button', { name: /oui/ }));
  unmount();
  expect(store.saveLessonProgress.mock.calls.some(([u]) => 'etoiles' in u)).toBe(false);
});
it('page « En savoir plus » directe', async () => {
  render(<MemoryRouter initialEntries={['/cours/9.9/en-savoir-plus']}><Routes><Route path="/cours/:id/en-savoir-plus" element={<SavoirPlus />} /></Routes></MemoryRouter>);
  expect(screen.getByText('Le secret de Guido')).toBeInTheDocument();
});

it('résultat : accord au singulier et nombre réel de questions', async () => {
  await setup();
  fireEvent.click(screen.getByRole('button', { name: /suivant/i }));
  fireEvent.click(screen.getByRole('button', { name: /suivant/i }));
  fireEvent.click(screen.getByRole('button', { name: /exercices/i }));
  fireEvent.click(screen.getByRole('button', { name: /oui/ }));
  fireEvent.click(screen.getByRole('button', { name: /suivant/i }));
  fireEvent.click(screen.getByRole('button', { name: /non/ }));
  fireEvent.click(screen.getByRole('button', { name: /voir le résultat/i }));
  expect(await screen.findByText(/1 bonne réponse sur 2/)).toBeInTheDocument();
});

it('?serie=1 ouvre directement la série d’exercices', async () => {
  render(<MemoryRouter initialEntries={['/cours/9.9?serie=1']}><Routes><Route path="/cours/:id" element={<Lesson />} /></Routes></MemoryRouter>);
  expect(await screen.findByText('Question 1 / 2')).toBeInTheDocument();
});
