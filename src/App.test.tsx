import { render, screen } from '@testing-library/react';
import App from './App';

it('affiche l’accueil en français avec accès à la lecture', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /solfège/i })).toBeInTheDocument();
  expect(screen.getAllByRole('link', { name: /lecture de notes/i })[0]).toHaveAttribute('href', '#/lecture');
  expect(document.documentElement.lang).toBe('fr');
});

it('signale des réglages illisibles sans planter', () => {
  localStorage.setItem('solfege.reglages', '{cassé');
  render(<App />);
  expect(screen.getByRole('status')).toHaveTextContent(/réglages par défaut rétablis/i);
  localStorage.clear();
});

it('mémorise le thème choisi', async () => {
  localStorage.setItem('solfege.theme', 'sombre');
  render(<App />);
  expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  localStorage.clear();
});

it('prévient si la progression ne peut pas être enregistrée', async () => {
  render(<App />); // jsdom n'a pas IndexedDB
  expect(await screen.findByRole('status')).toHaveTextContent(/progression ne pourra pas être enregistrée/i);
});

it('menu et accueil mènent aux cours', () => {
  render(<App />);
  expect(screen.getByRole('link', { name: /^Cours$/ })).toHaveAttribute('href', '#/cours');
  expect(screen.getByRole('link', { name: /Cours de théorie/ })).toHaveAttribute('href', '#/cours');
});
