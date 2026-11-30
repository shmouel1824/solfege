import { render, screen } from '@testing-library/react';
import App from './App';

it('affiche l’accueil en français avec accès à la lecture', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /solfège/i })).toBeInTheDocument();
  expect(screen.getAllByRole('link', { name: /lecture de notes/i })[0]).toHaveAttribute('href', '#/lecture');
  expect(document.documentElement.lang).toBe('fr');
});
