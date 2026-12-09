import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ReadingSetup } from './ReadingSetup';
import { playNote } from '../audio/piano';

vi.mock('../audio/piano', () => ({ playNote: vi.fn(), releaseNote: vi.fn(), unlockAudio: vi.fn(() => Promise.resolve()), loadPiano: vi.fn(() => Promise.resolve()) }));

beforeEach(() => localStorage.clear());
const setup = () => render(<MemoryRouter><ReadingSetup /></MemoryRouter>);

it('un préréglage change la clé', () => {
  setup();
  fireEvent.click(screen.getByRole('button', { name: /clé de fa/i }));
  expect((screen.getByLabelText('Clé') as HTMLSelectElement).value).toBe('fa');
});
it('plage inversée : message et bouton désactivé', () => {
  setup();
  fireEvent.change(screen.getByLabelText('De'), { target: { value: '80' } });
  fireEvent.change(screen.getByLabelText('À'), { target: { value: '60' } });
  expect(screen.getByText('La note la plus basse doit être sous la note la plus haute.')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /^commencer/i })).toBeDisabled();
});
it('les champs de vitesse n’apparaissent qu’en mode défilant', () => {
  setup();
  expect(screen.queryByLabelText('Vitesse')).toBeNull();
  fireEvent.click(screen.getByLabelText(/défilant/i));
  expect(screen.getByLabelText('Vitesse')).toBeInTheDocument();
});
it('mémorise les réglages', () => {
  setup();
  fireEvent.change(screen.getByLabelText(/nombre de notes/i), { target: { value: '30' } });
  expect(JSON.parse(localStorage.getItem('solfege.reglages')!).noteCount).toBe(30);
});

describe('révision ciblée', () => {
  it('désactivée sans statistiques', async () => {
    setup();
    expect(await screen.findByRole('button', { name: /révision ciblée/i })).toBeDisabled();
  });
});

it('n’enregistre pas des réglages invalides en cours de saisie', () => {
  setup();
  fireEvent.change(screen.getByLabelText(/nombre de notes/i), { target: { value: '30' } });
  fireEvent.change(screen.getByLabelText(/nombre de notes/i), { target: { value: '3' } });
  expect(JSON.parse(localStorage.getItem('solfege.reglages')!).noteCount).toBe(30);
});

it('options du défilant : visibles en mode défilant et mémorisées', () => {
  setup();
  expect(screen.queryByLabelText(/attendre ma note/i)).toBeNull();
  fireEvent.click(screen.getByLabelText(/défilant/i));
  fireEvent.click(screen.getByLabelText(/attendre ma note/i));
  fireEvent.click(screen.getByLabelText(/vitesse adaptative/i));
  fireEvent.click(screen.getByLabelText(/notes à venir en gris/i));
  const saved = JSON.parse(localStorage.getItem('solfege.reglages')!);
  expect(saved.waitForNote).toBe(true);
  expect(saved.adaptiveSpeed).toBe(true);
  expect(saved.dimUpcoming).toBe(false);
});

describe('choisir les notes sur la portée', () => {
  it('deux clics : départ puis arrivée ; la plage, la clé et les listes suivent ; la note sonne', () => {
    localStorage.clear();
    render(<MemoryRouter><ReadingSetup /></MemoryRouter>);
    const picker = screen.getByRole('region', { name: /choisir les notes sur la portée/i });
    fireEvent.click(within(picker).getByRole('button', { name: 'Sol1 (portée de fa)' }));
    expect(within(picker).getByText(/départ : sol1/i)).toBeInTheDocument();
    fireEvent.click(within(picker).getByRole('button', { name: 'Ré4 (portée de sol)' }));
    expect(screen.getByLabelText('De')).toHaveValue('43');
    expect(screen.getByLabelText('À')).toHaveValue('74');
    expect(screen.getByLabelText('Clé')).toHaveValue('grand');
    expect(within(picker).getByRole('button', { name: 'Do3 (portée de sol)' })).toHaveAttribute('aria-pressed', 'true');
    expect(within(picker).getByRole('button', { name: 'Mi4 (portée de sol)' })).toHaveAttribute('aria-pressed', 'false');
    expect(playNote).toHaveBeenCalledWith(74, expect.any(Number));
  });
  it('dans le sens inverse, sur une seule portée : clé de fa', () => {
    localStorage.clear();
    render(<MemoryRouter><ReadingSetup /></MemoryRouter>);
    const picker = screen.getByRole('region', { name: /choisir les notes sur la portée/i });
    fireEvent.click(within(picker).getByRole('button', { name: 'Do3 (portée de fa)' }));
    fireEvent.click(within(picker).getByRole('button', { name: 'Mi1 (portée de fa)' }));
    expect(screen.getByLabelText('De')).toHaveValue('40');
    expect(screen.getByLabelText('À')).toHaveValue('60');
    expect(screen.getByLabelText('Clé')).toHaveValue('fa');
  });
  it('avec des altérations, les notes altérées sont proposées', () => {
    localStorage.clear();
    render(<MemoryRouter><ReadingSetup /></MemoryRouter>);
    fireEvent.change(screen.getByLabelText('Altérations'), { target: { value: 'simples' } });
    const picker = screen.getByRole('region', { name: /choisir les notes sur la portée/i });
    expect(within(picker).getByRole('button', { name: 'Fa♯3 (portée de sol)' })).toBeInTheDocument();
  });
});
