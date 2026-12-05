import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { NewNote } from './NewNote';
import { DEFAULT_SETTINGS } from '../exercise/settings';

function Probe() {
  return <pre data-testid="state">{JSON.stringify(useLocation().state)}</pre>;
}
const setup = (state?: unknown) => render(
  <MemoryRouter initialEntries={[{ pathname: '/lecture/nouvelle-note', state }]}>
    <Routes>
      <Route path="/lecture/nouvelle-note" element={<NewNote />} />
      <Route path="*" element={<Probe />} />
    </Routes>
  </MemoryRouter>,
);
const settings = { ...DEFAULT_SETTINGS, low: 60, high: 69 };

it('présente la nouvelle note et lance l’exercice avec la note privilégiée', () => {
  setup({ settings, midi: 69, recent: [59] });
  expect(screen.getByRole('heading', { name: /nouvelle note : la3/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /c’est parti/i }));
  const st = JSON.parse(screen.getByTestId('state').textContent!);
  expect(st.weights).toEqual([[69, 3]]);
  expect(st.recent).toEqual([59, 69]);
  expect(st.settings.high).toBe(69);
});

it('nommée en bémol quand on descend', () => {
  setup({ settings: { ...settings, low: 58, accidentals: 'simples' }, midi: 58, recent: [] });
  expect(screen.getByRole('heading', { name: /si♭2/i })).toBeInTheDocument();
});

it('sans état : lien vers les réglages', () => {
  setup();
  expect(screen.getByRole('link', { name: /lecture de notes/i })).toBeInTheDocument();
});
