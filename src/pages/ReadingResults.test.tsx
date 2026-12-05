import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ReadingResults } from './ReadingResults';
import { DEFAULT_SETTINGS } from '../exercise/settings';
import type { SessionSummary } from '../exercise/session';

beforeEach(() => localStorage.clear());

const settings = { ...DEFAULT_SETTINGS, low: 60, high: 67, accidentals: 'aucune' as const };
const summary = (correct: number, total = 20): SessionSummary => ({
  settingsKey: 'k', settings, date: 0, durationMs: 30000,
  correct, wrong: total - correct, missed: 0, accuracy: correct / total, avgReactionMs: 1000,
  perNote: [{ midi: 62, ok: 2, err: total - correct, totalReactionMs: 0 }],
});

function Probe() {
  const loc = useLocation();
  return <pre data-testid="state">{JSON.stringify(loc.state)}</pre>;
}
const setup = (s: SessionSummary, recent?: number[]) => render(
  <MemoryRouter initialEntries={[{ pathname: '/lecture/resultats', state: { summary: s, isRecord: false, recent } }]}>
    <Routes>
      <Route path="/lecture/resultats" element={<ReadingResults />} />
      <Route path="*" element={<Probe />} />
    </Routes>
  </MemoryRouter>,
);

it('à 90 % : boutons d’ajout et « Rester »', () => {
  setup(summary(18));
  expect(screen.getByRole('button', { name: /ajouter la3/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /ajouter si2/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /rester sur cette zone/i })).toBeInTheDocument();
});

it('sous 90 % : encouragement, pas de bouton d’ajout', () => {
  setup(summary(17));
  expect(screen.getByText(/atteignez 90 % pour débloquer une nouvelle note/i)).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: /ajouter/i })).toBeNull();
  expect(screen.queryByRole('button', { name: /rester/i })).toBeNull();
});

it('ajouter une note enregistre la plage et présente la note', () => {
  setup(summary(20), [59]);
  fireEvent.click(screen.getByRole('button', { name: /ajouter la3/i }));
  expect(JSON.parse(localStorage.getItem('solfege.reglages')!).high).toBe(69);
  const st = JSON.parse(screen.getByTestId('state').textContent!);
  expect(st.midi).toBe(69);
  expect(st.settings.high).toBe(69);
  expect(st.recent).toEqual([59]);
});

it('rester : mêmes réglages, poids sur notes récentes et ratées', () => {
  setup(summary(19), [69]);
  fireEvent.click(screen.getByRole('button', { name: /rester sur cette zone/i }));
  const st = JSON.parse(screen.getByTestId('state').textContent!);
  expect(st.settings.high).toBe(67);
  expect(st.weights).toEqual(expect.arrayContaining([[69, 2], [62, 2]]));
  expect(st.recent).toEqual([69]);
});

it('au bout du piano : pas de bouton vers le haut', () => {
  const s = summary(20);
  s.settings = { ...settings, high: 108 };
  setup(s);
  expect(screen.queryByRole('button', { name: /↑/ })).toBeNull();
  expect(screen.getByRole('button', { name: /ajouter si2/i })).toBeInTheDocument();
});

it('séance ajustée : mention « pas de record »', () => {
  setup({ ...summary(20), adjusted: true });
  expect(screen.getByText(/réglages modifiés pendant la séance/i)).toBeInTheDocument();
});

it('affiche le nombre d’aides', () => {
  setup({ ...summary(18), hints: 2 });
  expect(screen.getByText(/2 aides/)).toBeInTheDocument();
});
