import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AideIndex, AidePage } from './Aide';
import { SECTIONS } from '../aide/sections';

const at = (path: string) => render(
  <MemoryRouter initialEntries={[path]}>
    <Routes>
      <Route path="/aide" element={<AideIndex />} />
      <Route path="/aide/:section" element={<AidePage />} />
    </Routes>
  </MemoryRouter>,
);

it('sommaire : un lien par page', () => {
  at('/aide');
  for (const s of SECTIONS) expect(screen.getByRole('link', { name: new RegExp(s.titre) })).toHaveAttribute('href', `/aide/${s.id}`);
});

it.each(SECTIONS.map((s, i) => [s.id, i] as const))('page %s : titre, menu et liens voisins', (id, i) => {
  at(`/aide/${id}`);
  expect(screen.getByRole('heading', { level: 1, name: new RegExp(SECTIONS[i].titre) })).toBeInTheDocument();
  expect(screen.getByRole('navigation', { name: /pages du mode d’emploi/i })).toBeInTheDocument();
  if (i < SECTIONS.length - 1) expect(screen.getByRole('link', { name: new RegExp(`${SECTIONS[i + 1].titre} →`) })).toBeInTheDocument();
});

it('page inconnue : lien de retour', () => {
  at('/aide/nimporte-quoi');
  expect(screen.getByRole('link', { name: /retour au mode d’emploi/i })).toBeInTheDocument();
});

it('les liens internes des pages mènent à des pages existantes', () => {
  const known = new Set(['/aide', ...SECTIONS.map((s) => `/aide/${s.id}`)]);
  for (const s of SECTIONS) {
    const { container, unmount } = at(`/aide/${s.id}`);
    for (const a of container.querySelectorAll('article a')) {
      const href = a.getAttribute('href')!;
      if (href.startsWith('/aide')) expect(known).toContain(href);
    }
    unmount();
  }
});
