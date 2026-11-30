import { render, screen } from '@testing-library/react';
import { ErrorBoundary } from './ErrorBoundary';

function Boom(): JSX.Element { throw new Error('boum'); }
it('affiche un message et un bouton de réinitialisation au lieu d’une page blanche', () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  render(<ErrorBoundary><Boom /></ErrorBoundary>);
  expect(screen.getByText(/Oups/)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /réinitialiser les réglages/i })).toBeInTheDocument();
});
