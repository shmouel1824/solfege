import { fireEvent, render, screen, within } from '@testing-library/react';
import { Reglages } from './Reglages';

vi.mock('../audio/piano', () => ({ playNote: vi.fn(), releaseNote: vi.fn(), unlockAudio: vi.fn(() => Promise.resolve()), loadPiano: vi.fn(() => Promise.resolve()) }));

const racine = document.documentElement;
beforeEach(() => { localStorage.clear(); racine.removeAttribute('style'); delete racine.dataset.bande; });

it('aperçu : notes justes, fausse note, note active avec sa bande, et le piano', () => {
  const { container } = render(<Reglages theme="auto" onThemeChange={() => {}} />);
  expect(container.querySelectorAll('.note--ok')).toHaveLength(2);
  expect(container.querySelectorAll('.note--err')).toHaveLength(1);
  expect(container.querySelectorAll('.note--target')).toHaveLength(1);
  expect(container.querySelectorAll('rect.bande-active')).toHaveLength(1);
  expect(container.querySelector('.key--hint')).not.toBeNull();
  expect(screen.getByRole('radio', { name: /rouge \(par défaut\)/i })).toHaveAttribute('aria-checked', 'true');
});

it('couleur de la note active : une pastille, ou une couleur libre ; appliquée tout de suite et retenue', () => {
  render(<Reglages theme="auto" onThemeChange={() => {}} />);
  fireEvent.click(within(screen.getByRole('radiogroup', { name: 'Couleur de la note active' })).getByRole('radio', { name: /^bleu$/i }));
  expect(racine.style.getPropertyValue('--note-active')).toBe('#1f6feb');
  expect(JSON.parse(localStorage.getItem('solfege.apparence')!).active).toBe('#1f6feb');
  fireEvent.change(screen.getByLabelText(/couleur de la note active : couleur libre/i), { target: { value: '#00aa55' } });
  expect(racine.style.getPropertyValue('--note-active')).toBe('#00aa55');
});

it('fausses notes, bande, noms, taille, thème, et retour aux réglages d’origine', () => {
  const theme = vi.fn();
  const { container } = render(<Reglages theme="auto" onThemeChange={theme} />);
  fireEvent.click(screen.getByRole('radio', { name: /rouge foncé/i }));
  expect(racine.style.getPropertyValue('--note-err')).toBe('#a4161a');
  fireEvent.click(screen.getByRole('checkbox', { name: /bande verticale/i }));
  expect(racine.dataset.bande).toBe('non');
  fireEvent.click(screen.getByRole('checkbox', { name: /nom des notes/i }));
  expect(container.querySelectorAll('.note-nom').length).toBe(6);
  fireEvent.change(screen.getByLabelText('Taille de la partition'), { target: { value: '130' } });
  expect(JSON.parse(localStorage.getItem('solfege.apparence')!)).toMatchObject({ zoom: 1.3, noms: true, bande: false, fausse: '#a4161a' });
  fireEvent.click(screen.getByRole('radio', { name: /sombre/i }));
  expect(theme).toHaveBeenCalledWith('sombre');
  fireEvent.click(screen.getByRole('button', { name: /réglages d’origine/i }));
  expect(racine.style.getPropertyValue('--note-err')).toBe('');
  expect(racine.dataset.bande).toBe('oui');
  expect(JSON.parse(localStorage.getItem('solfege.apparence')!)).toMatchObject({ zoom: 1, noms: false });
});
