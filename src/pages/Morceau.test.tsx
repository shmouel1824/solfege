import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { Morceau } from './Morceau';
import { Morceaux } from './Morceaux';
import { RESERVE } from '../morceaux/reserve';
import * as piano from '../audio/piano';

vi.mock('../audio/piano', () => ({ playNote: vi.fn(), releaseNote: vi.fn(), unlockAudio: vi.fn(() => Promise.resolve()), loadPiano: vi.fn(() => Promise.resolve()) }));

const at = (path: string) => render(
  <MemoryRouter initialEntries={[path]}>
    <Routes>
      <Route path="/morceaux" element={<Morceaux />} />
      <Route path="/morceaux/:id" element={<Morceau />} />
    </Routes>
  </MemoryRouter>,
);
beforeEach(() => { localStorage.clear(); vi.clearAllMocks(); });

it('liste : chaque morceau de la réserve, avec son lien', () => {
  at('/morceaux');
  for (const m of RESERVE) expect(screen.getByRole('link', { name: new RegExp(m.titre.replace(/[()]/g, '.')) })).toHaveAttribute('href', `/morceaux/${m.id}`);
});

it('version : clé de sol par défaut, « sol + fa » ajoute la main gauche et est retenue', () => {
  const { container } = at('/morceaux/menuet-en-sol');
  const notes = () => container.querySelectorAll('.partition .note').length;
  const solSeule = notes();
  fireEvent.click(screen.getByRole('radio', { name: /sol \+ fa/i }));
  expect(notes()).toBeGreaterThan(solSeule);
  expect(JSON.parse(localStorage.getItem('solfege.morceaux.version')!)).toBe('sol-fa');
});

it('écouter : joue les notes dans l’ordre, les allume, puis s’arrête', async () => {
  vi.useFakeTimers();
  const { container } = at('/morceaux/au-clair-de-la-lune');
  await act(async () => { fireEvent.click(screen.getByRole('button', { name: /écouter/i })); });
  await act(async () => { vi.advanceTimersByTime(10); });
  expect(piano.playNote).toHaveBeenCalledWith(60);
  expect(container.querySelectorAll('.partition .note--target').length).toBe(1);
  expect(screen.getByRole('button', { name: /arrêter/i })).toBeInTheDocument();
  await act(async () => { vi.advanceTimersByTime(60000); });
  expect((piano.playNote as unknown as { mock: { calls: number[][] } }).mock.calls.map((c) => c[0]).slice(0, 4)).toEqual([60, 60, 60, 62]);
  expect(screen.getByRole('button', { name: /écouter/i })).toBeInTheDocument();
  vi.useRealTimers();
});

it('arrêter : coupe le son et éteint les notes', async () => {
  vi.useFakeTimers();
  const { container } = at('/morceaux/au-clair-de-la-lune');
  await act(async () => { fireEvent.click(screen.getByRole('button', { name: /écouter/i })); });
  await act(async () => { vi.advanceTimersByTime(10); });
  fireEvent.click(screen.getByRole('button', { name: /arrêter/i }));
  expect(piano.releaseNote).toHaveBeenCalledWith(60);
  expect(container.querySelectorAll('.partition .note--target').length).toBe(0);
  vi.useRealTimers();
});

it('lien YouTube et source affichés ; morceau inconnu : retour', () => {
  at('/morceaux/menuet-en-sol');
  expect(screen.getByRole('link', { name: /youtube/i }).getAttribute('href')).toMatch(/^https:\/\/www\.youtube\.com\//);
  expect(screen.getByText(/mutopia/i)).toBeInTheDocument();
});

it('morceau inconnu : lien de retour', () => {
  at('/morceaux/inconnu');
  expect(screen.getByRole('link', { name: /retour aux morceaux/i })).toBeInTheDocument();
});
