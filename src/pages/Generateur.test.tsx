import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { Generateur } from './Generateur';
import { Morceaux } from './Morceaux';
import { Morceau } from './Morceau';

vi.mock('../audio/piano', () => ({ playNote: vi.fn(), releaseNote: vi.fn(), unlockAudio: vi.fn(() => Promise.resolve()), loadPiano: vi.fn(() => Promise.resolve()) }));

const at = (path: string) => render(
  <MemoryRouter initialEntries={[path]}>
    <Routes>
      <Route path="/morceaux" element={<Morceaux />} />
      <Route path="/morceaux/exercice" element={<Generateur />} />
      <Route path="/morceaux/:id" element={<Morceau />} />
    </Routes>
  </MemoryRouter>,
);
beforeEach(() => localStorage.clear());

it('génère une mélodie avec partition ; le numéro la retrouve ; « nouvelle mélodie » en change', () => {
  const { container } = at('/morceaux/exercice');
  fireEvent.change(screen.getByLabelText('Numéro de la mélodie'), { target: { value: '42' } });
  expect(screen.getByRole('heading', { level: 1, name: /n° 42/ })).toBeInTheDocument();
  const partition = container.querySelector('.partition')!.innerHTML;
  fireEvent.change(screen.getByLabelText('Numéro de la mélodie'), { target: { value: '43' } });
  fireEvent.change(screen.getByLabelText('Numéro de la mélodie'), { target: { value: '42' } });
  expect(container.querySelector('.partition')!.innerHTML).toBe(partition);
  fireEvent.click(screen.getByRole('button', { name: /nouvelle mélodie/i }));
  expect(screen.queryByRole('heading', { level: 1, name: /n° 42$/ })).toBeNull();
});

it('réglages retenus ; zone impossible : message', () => {
  at('/morceaux/exercice');
  fireEvent.change(screen.getByLabelText('Tonalité'), { target: { value: 'sol' } });
  expect(JSON.parse(localStorage.getItem('solfege.morceaux.generateur')!).tonalite).toBe('sol');
  fireEvent.change(screen.getByLabelText('De'), { target: { value: '60' } });
  fireEvent.change(screen.getByLabelText('À'), { target: { value: '64' } });
  expect(screen.getByRole('alert')).toHaveTextContent(/zone trop étroite/i);
});

it('garder : la mélodie apparaît dans « Ma réserve », puis on peut la retirer', async () => {
  const vue = at('/morceaux/exercice');
  fireEvent.change(screen.getByLabelText('Numéro de la mélodie'), { target: { value: '7' } });
  fireEvent.change(screen.getByLabelText('Titre'), { target: { value: 'Ma valse' } });
  fireEvent.click(screen.getByRole('button', { name: /garder dans ma réserve/i }));
  expect(screen.getByRole('status')).toHaveTextContent(/gardée/i);
  vue.unmount();

  const liste = at('/morceaux');
  expect(screen.getByRole('heading', { name: /ma réserve/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('link', { name: /ma valse/i }));
  await act(async () => {});
  fireEvent.click(screen.getByRole('button', { name: /retirer de ma réserve/i }));
  fireEvent.click(screen.getByRole('button', { name: /oui, retirer/i }));
  expect(screen.queryByRole('heading', { name: /ma réserve/i })).toBeNull();
  liste.unmount();
});

it('la liste propose le générateur', () => {
  at('/morceaux');
  expect(screen.getByRole('link', { name: /mélodies d’exercice/i })).toHaveAttribute('href', '/morceaux/exercice');
});
