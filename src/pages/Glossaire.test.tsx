import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { Glossaire, GlossaireTerme, MotsDuGlossaire } from './Glossaire';
import { TERMES } from '../glossaire/glossaire';
import { playNote } from '../audio/piano';

vi.mock('../audio/piano', () => ({ playNote: vi.fn(), releaseNote: vi.fn(), unlockAudio: vi.fn(() => Promise.resolve()), loadPiano: vi.fn(() => Promise.resolve()) }));

const at = (path: string) => render(
  <MemoryRouter initialEntries={[path]}>
    <Routes>
      <Route path="/glossaire" element={<Glossaire />} />
      <Route path="/glossaire/:id" element={<GlossaireTerme />} />
    </Routes>
  </MemoryRouter>,
);

it('accueil : mot du jour, recherche sans accents, filtres, index alphabétique', () => {
  at('/glossaire');
  expect(screen.getByRole('region', { name: /mot du jour/i })).toBeInTheDocument();
  expect(screen.getByText(`${TERMES.length} termes`)).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Chercher un terme'), { target: { value: 'becarre' } });
  expect(screen.getAllByRole('link')[1]).toHaveTextContent('Bécarre');
  fireEvent.change(screen.getByLabelText('Chercher un terme'), { target: { value: '' } });
  fireEvent.click(screen.getByRole('button', { name: 'H' }));
  expect(screen.getByRole('link', { name: /hémiole/i })).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: /^bécarre/i })).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Tout' }));
  fireEvent.change(screen.getByLabelText('Thème'), { target: { value: 'tempo' } });
  fireEvent.click(screen.getByRole('radio', { name: 'Rare' }));
  expect(screen.getByRole('link', { name: /prestissimo/i })).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: /^allegro$/i })).toBeNull();
});

it('cartes de révision : le recto, puis le verso au clic', () => {
  at('/glossaire');
  fireEvent.change(screen.getByLabelText('Chercher un terme'), { target: { value: 'hémiole' } });
  fireEvent.click(screen.getByRole('button', { name: /réviser en cartes \(1\)/i }));
  const carte = screen.getByRole('button', { name: /montrer la définition/i });
  expect(carte).toHaveTextContent('Hémiole');
  fireEvent.click(carte);
  expect(screen.getByRole('button', { name: /montrer le terme/i })).toHaveTextContent(/deux mesures à trois temps/);
});

it('fiche : définition, exemple écrit jouable, origine, voir aussi', async () => {
  vi.useFakeTimers();
  const { container } = at('/glossaire/tierce');
  expect(screen.getByRole('heading', { level: 1, name: 'Tierce' })).toBeInTheDocument();
  expect(container.querySelector('.exemple-portee svg')).not.toBeNull();
  await act(async () => { fireEvent.click(screen.getByRole('button', { name: /écouter l’exemple/i })); });
  await act(async () => { vi.advanceTimersByTime(3000); });
  expect(playNote).toHaveBeenCalled();
  expect(screen.getByRole('link', { name: 'Accord parfait (majeur, mineur)' })).toHaveAttribute('href', '/glossaire/accord-parfait');
  vi.useRealTimers();
});

it('fiche avec origine ; terme inconnu', () => {
  at('/glossaire/allegro');
  expect(screen.getByText(/origine : italien, « gai, joyeux »/i)).toBeInTheDocument();
});

it('liens « Dans le glossaire » depuis un texte', () => {
  render(<MemoryRouter><MotsDuGlossaire texte="Un retard, puis une séquence sur une basse continue." /></MemoryRouter>);
  expect(screen.getByRole('link', { name: 'Retard' })).toHaveAttribute('href', '/glossaire/retard');
});
