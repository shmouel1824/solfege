import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { DEFAULT_SETTINGS } from '../exercise/settings';
import type { SessionSummary } from '../exercise/session';

const db = vi.hoisted(() => ({
  listSessions: vi.fn(),
  noteStats: vi.fn(),
  exportData: vi.fn(() => Promise.resolve('{"version":1}')),
  importData: vi.fn(() => Promise.resolve()),
}));
vi.mock('../storage/db', () => db);
import { Stats } from './Stats';

const sess = (date: number, accuracy: number): SessionSummary => ({
  settingsKey: 'k', settings: DEFAULT_SETTINGS, date, durationMs: 60000, correct: 18, wrong: 2, missed: 0, accuracy, avgReactionMs: 900, perNote: [],
});
const setup = () => render(<MemoryRouter><Stats /></MemoryRouter>);

it('sans données', async () => {
  db.listSessions.mockResolvedValue([]);
  db.noteStats.mockResolvedValue(new Map());
  setup();
  expect(await screen.findByText('Aucune séance pour l’instant. Lancez un exercice de lecture !')).toBeInTheDocument();
});

it('liste les séances et colore les notes ratées', async () => {
  db.listSessions.mockResolvedValue([sess(Date.UTC(2026, 10, 30, 12), 0.9), sess(Date.UTC(2026, 10, 29, 12), 0.8)]);
  db.noteStats.mockResolvedValue(new Map([[60, { ok: 0, err: 4, avgReactionMs: 0 }], [62, { ok: 5, err: 0, avgReactionMs: 700 }]]));
  const { container } = setup();
  expect(await screen.findAllByRole('row', { name: /%/ })).toHaveLength(2);
  expect(screen.getByText('30/11/2026')).toBeInTheDocument();
  expect(container.querySelector('rect[data-midi="60"]')!.getAttribute('class')).toContain('heat--5');
  expect(container.querySelector('rect[data-midi="62"]')!.getAttribute('class')).toContain('heat--0');
});

it('exporte un fichier daté', async () => {
  db.listSessions.mockResolvedValue([sess(1, 0.9)]);
  db.noteStats.mockResolvedValue(new Map());
  URL.createObjectURL = vi.fn(() => 'blob:x');
  URL.revokeObjectURL = vi.fn();
  let downloaded = '';
  const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) { downloaded = this.download; });
  setup();
  fireEvent.click(await screen.findByRole('button', { name: /exporter ma progression/i }));
  await vi.waitFor(() => expect(downloaded).toMatch(/^solfege-progression-\d{4}-\d{2}-\d{2}\.json$/));
  click.mockRestore();
});
