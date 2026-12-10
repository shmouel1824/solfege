import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { Transcrire } from './Transcrire';
import { lireMaReserve } from '../morceaux/maReserve';
import type { NoteBrute } from '../transcription/pulsation';

vi.mock('../audio/piano', () => ({ playNote: vi.fn(), releaseNote: vi.fn(), unlockAudio: vi.fn(() => Promise.resolve()), loadPiano: vi.fn(() => Promise.resolve()) }));
/** 8 mesures à 90 : basse Sol sur chaque premier temps, mélodie en noires. */
const NOTES: NoteBrute[] = Array.from({ length: 8 }, (_, m) => [
  { debut: m * 8 / 3, fin: m * 8 / 3 + 1.2, midi: 43, velocite: 90 },
  ...[71, 74, 72, 67].map((midi, k) => ({ debut: m * 8 / 3 + k * 2 / 3, fin: m * 8 / 3 + k * 2 / 3 + 0.6, midi, velocite: 80 })),
]).flat();
vi.mock('../transcription/moteur', () => ({
  decoderAudio: vi.fn(async () => ({ duration: 22 })),
  transcrire: vi.fn(async (_a: unknown, o: { onProgres?: (f: number, t: number) => void }) => { o.onProgres?.(1, 1); return NOTES; }),
}));

beforeAll(() => { URL.createObjectURL = vi.fn(() => 'blob:x'); URL.revokeObjectURL = vi.fn(); });
beforeEach(() => localStorage.clear());
const at = () => render(<MemoryRouter initialEntries={['/transcrire']}><Routes><Route path="/transcrire" element={<Transcrire />} /><Route path="/morceaux/:id" element={<p>vu</p>} /></Routes></MemoryRouter>);

it('fichier audio → transcription → pulsation trouvée → partition à garder ; la transcription est gardée pour plus tard', async () => {
  at();
  await act(async () => { fireEvent.change(screen.getByLabelText('Fichier audio'), { target: { files: [new File(['x'], 'Mon morceau.mp3', { type: 'audio/mpeg' })] } }); });
  await act(async () => { fireEvent.click(screen.getByRole('button', { name: /transcrire/i })); });
  expect(screen.getByText(/40 notes reconnues/)).toBeInTheDocument();
  expect(screen.getByLabelText('Tempo trouvé')).toHaveValue(90);
  expect(screen.getByRole('heading', { name: 'Mon morceau' })).toBeInTheDocument();
  expect(screen.getByText(/8 mesures à 4\/4/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /garder dans ma réserve/i }));
  expect(lireMaReserve().map((m) => m.titre)).toEqual(['Mon morceau']);
  expect(JSON.parse(localStorage.getItem('solfege.transcription.derniere')!).notes).toHaveLength(40);
});

it('reprendre la dernière transcription ; supprimer une note d’un clic', async () => {
  localStorage.setItem('solfege.transcription.derniere', JSON.stringify({ titre: 'Hier', duree: 22, notes: NOTES, date: '' }));
  at();
  fireEvent.click(screen.getByRole('button', { name: /reprendre « hier »/i }));
  expect(screen.getByRole('heading', { name: 'Hier' })).toBeInTheDocument();
  const roll = screen.getByLabelText('Notes reconnues');
  fireEvent.click(roll.querySelectorAll('rect')[1]);
  expect(screen.getByRole('button', { name: /rétablir les 1 notes supprimées/i })).toBeInTheDocument();
});
