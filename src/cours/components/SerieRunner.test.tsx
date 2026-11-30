import { render, screen, fireEvent } from '@testing-library/react';
import { SerieRunner } from './SerieRunner';
import type { Question } from '../types';

vi.mock('../../audio/piano', () => ({ playNote: vi.fn(), releaseNote: vi.fn(), unlockAudio: vi.fn(() => Promise.resolve()), loadPiano: vi.fn(() => Promise.resolve()) }));

const qcm = (i: number): Question => ({ generateur: 'ligne-cle', enonce: `Question ${i} ?`, reponse: { type: 'choix', choix: ['oui', 'non'], correct: 0 }, explication: 'Parce que.' });
const piano: Question = { generateur: 'jouer-note', enonce: 'Joue Do3.', reponse: { type: 'piano', mode: 'une', attendu: [60], octaveExacte: true, de: 60, a: 83 }, explication: 'C’était Do3.' };

it('enchaîne les questions et rend le score', () => {
  const done = vi.fn(); const answer = vi.fn();
  render(<SerieRunner questions={[qcm(1), qcm(2)]} onDone={done} onAnswer={answer} />);
  expect(screen.getByText('Question 1 / 2')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /oui/ }));
  expect(answer).toHaveBeenCalledWith(expect.objectContaining({ enonce: 'Question 1 ?' }), true);
  fireEvent.click(screen.getByRole('button', { name: /suivant/i }));
  fireEvent.click(screen.getByRole('button', { name: /non/ }));
  fireEvent.click(screen.getByRole('button', { name: /voir le résultat/i }));
  expect(done).toHaveBeenCalledWith(0.5);
});
it('question au piano : une seule tentative, la bonne touche est montrée', () => {
  const answer = vi.fn();
  const { container } = render(<SerieRunner questions={[piano]} onDone={() => {}} onAnswer={answer} />);
  fireEvent.pointerDown(container.querySelector('rect[data-midi="62"]')!, { pointerId: 1 });
  expect(answer).toHaveBeenCalledWith(piano, false);
  expect(container.querySelector('rect[data-midi="60"]')!.getAttribute('class')).toContain('key--hint');
  expect(screen.getByText('C’était Do3.')).toBeInTheDocument();
});
