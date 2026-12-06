import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { Culture, CultureCompositeur, CultureHistoire } from './Culture';
import { COMPOSITEURS } from '../culture/contenu';
import { compositeurDuJour } from '../culture/progression';

const at = (path: string) => render(
  <MemoryRouter initialEntries={[path]}>
    <Routes>
      <Route path="/culture" element={<Culture />} />
      <Route path="/culture/compositeur/:id" element={<CultureCompositeur />} />
      <Route path="/culture/histoire/:id" element={<CultureHistoire />} />
    </Routes>
  </MemoryRouter>,
);
beforeEach(() => localStorage.clear());

it('accueil : le compositeur du jour, la frise et la liste filtrable', () => {
  at('/culture');
  const jour = compositeurDuJour(COMPOSITEURS);
  expect(screen.getByRole('region', { name: /compositeur du jour/i })).toHaveTextContent(jour.nom);
  expect(screen.getByRole('link', { name: /aux origines/i })).toBeInTheDocument();
  expect(document.querySelectorAll('.compositeur-carte').length).toBe(30);
  fireEvent.click(screen.getByRole('button', { name: 'Jazz & blues' }));
  expect(document.querySelectorAll('.compositeur-carte').length).toBe(4);
});

it('fiche : sections, statut des anecdotes, lien vers la réserve, quiz, lu', () => {
  at('/culture/compositeur/beethoven');
  expect(screen.getByRole('heading', { level: 1, name: 'Ludwig van Beethoven' })).toBeInTheDocument();
  expect(screen.getByText(/testament de heiligenstadt/i, { selector: '.combat p' })).toBeInTheDocument();
  expect(screen.getAllByText(/attesté/i).length).toBeGreaterThan(0);
  expect(screen.getByRole('link', { name: 'Lettre à Élise' })).toHaveAttribute('href', '/morceaux/lettre-a-elise');
  fireEvent.click(screen.getByRole('button', { name: /une lettre où il confie son désespoir/i }));
  expect(screen.getByText(/bravo/i)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /bonaparte n’aimait pas/i }));
  expect(screen.getByText(/pas tout à fait/i)).toBeInTheDocument();
  expect(screen.getByText('1/2')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /j’ai lu/i }));
  expect(JSON.parse(localStorage.getItem('solfege.culture.lus')!)).toEqual(['c:beethoven']);
  expect(screen.getByRole('link', { name: /franz schubert →/i })).toBeInTheDocument();
});

it('carte d’histoire : à retenir, musiciens liés, navigation', () => {
  at('/culture/histoire/moyen-age');
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/moyen âge/i);
  expect(screen.getByText(/ut queant laxis/i, { selector: '.a-retenir li' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Hildegarde de Bingen' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /la renaissance/i })).toBeInTheDocument();
});

it('identifiant inconnu : page introuvable', () => {
  at('/culture/compositeur/inconnu');
  expect(screen.getByText(/introuvable/i)).toBeInTheDocument();
});
