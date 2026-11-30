import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import type { Question } from '../cours/types';

vi.mock('../audio/piano', () => ({ playNote: vi.fn(), releaseNote: vi.fn(), unlockAudio: vi.fn(() => Promise.resolve()), loadPiano: vi.fn(() => Promise.resolve()) }));
const store = vi.hoisted(() => ({ saveLessonProgress: vi.fn(() => Promise.resolve()) , recordNotion: vi.fn(() => Promise.resolve()) }));
vi.mock('../storage/db', () => store);
vi.mock('../cours/content', () => ({
  LESSONS: ['1.1', '1.2', '1.3', '1.4'].map((id) => ({ id, niveau: 1, titre: `Leçon ${id}`, resume: '', ecrans: [], serie: { generateurs: [] }, savoirPlus: [] })),
}));
const qcm = (i: number): Question => ({ generateur: 'ligne-cle', enonce: `Q${i} ?`, reponse: { type: 'choix', choix: ['oui', 'non'], correct: 0 }, explication: 'E.' });
vi.mock('../cours/generators', () => ({
  makePlacementTest: () => Array.from({ length: 12 }, (_, i) => ({ question: qcm(i), lessonId: ['1.1', '1.2', '1.3', '1.4'][i % 4] })),
}));
import { PlacementTest } from './PlacementTest';

const answerAll = (pattern: (i: number) => boolean) => {
  for (let i = 0; i < 12; i++) {
    fireEvent.click(screen.getByRole('button', { name: pattern(i) ? /oui/ : /non/ }));
    fireEvent.click(screen.getByRole('button', { name: i === 11 ? /voir le résultat/i : /suivant/i }));
  }
};
beforeEach(() => store.saveLessonProgress.mockClear());

it('12/12 : les 4 leçons sont acquises', async () => {
  render(<MemoryRouter><PlacementTest /></MemoryRouter>);
  fireEvent.click(screen.getByRole('button', { name: /commencer le test/i }));
  answerAll(() => true);
  expect(await screen.findByText(/Niveau 1 validé/)).toBeInTheDocument();
  expect(store.saveLessonProgress).toHaveBeenCalledTimes(4);
  for (const id of ['1.1', '1.2', '1.3', '1.4']) expect(store.saveLessonProgress).toHaveBeenCalledWith({ id, etat: 'acquise' });
});
it('6/12 : les leçons à revoir sont listées, rien n’est acquis', async () => {
  render(<MemoryRouter><PlacementTest /></MemoryRouter>);
  fireEvent.click(screen.getByRole('button', { name: /commencer le test/i }));
  answerAll((i) => i % 4 >= 2); // questions des leçons 1.1 et 1.2 ratées
  expect(await screen.findByText(/À revoir/)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Leçon 1\.1/ })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Leçon 1\.2/ })).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: /Leçon 1\.3/ })).toBeNull();
  expect(store.saveLessonProgress).not.toHaveBeenCalled();
});
