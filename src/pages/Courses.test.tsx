import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import type { Lesson } from '../cours/types';

const store = vi.hoisted(() => ({ progress: new Map() }));
vi.mock('../storage/db', () => ({ getLessonProgress: () => Promise.resolve(store.progress) }));
const { L } = vi.hoisted(() => ({ L: (id: string, niveau: 1 | 2): Lesson => ({ id, niveau, titre: `Titre ${id}`, resume: `Résumé ${id}`, ecrans: [], serie: { generateurs: [] }, savoirPlus: [] }) }));
vi.mock('../cours/content', () => ({
  LEVELS: [{ niveau: 1, titre: 'Les bases', sousTitre: 'S1' }, { niveau: 2, titre: 'Altérations et rythme', sousTitre: 'S2' }],
  LESSONS: [L('1.1', 1), L('1.2', 1), L('2.1', 2)],
}));
import { Courses } from './Courses';

it('affiche les niveaux, les étoiles et les états, sans rien verrouiller', async () => {
  store.progress = new Map([['1.2', { id: '1.2', etat: 'terminee', etoiles: 2, meilleurScore: 0.8, dernierEcran: 0, misAJour: 1 }], ['2.1', { id: '2.1', etat: 'acquise', etoiles: 0, meilleurScore: 0, dernierEcran: 0, misAJour: 1 }]]);
  render(<MemoryRouter><Courses /></MemoryRouter>);
  expect(await screen.findByRole('heading', { name: /Les bases/ })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Altérations et rythme/ })).toBeInTheDocument();
  const card = screen.getByRole('link', { name: /Titre 1\.2/ });
  expect(card).toHaveTextContent('★★☆');
  expect(card).toHaveTextContent('Terminée');
  expect(screen.getByRole('link', { name: /Titre 2\.1/ })).toHaveTextContent('Acquise');
  expect(screen.getByRole('link', { name: /Titre 1\.1/ })).toHaveTextContent('À faire');
  expect(screen.getByRole('link', { name: /Titre 1\.1/ })).toHaveAttribute('href', '/cours/1.1');
  expect(screen.getAllByRole('link', { name: /en savoir plus/i }).length).toBe(3);
  expect(screen.getByRole('link', { name: /passer le test/i })).toHaveAttribute('href', '/cours/test-niveau-1');
});

it('« Rejouer la série » sur une leçon terminée ou acquise', async () => {
  store.progress = new Map([['1.2', { id: '1.2', etat: 'terminee', etoiles: 2, meilleurScore: 0.8, dernierEcran: 6, misAJour: 1 }], ['2.1', { id: '2.1', etat: 'acquise', etoiles: 0, meilleurScore: 0, dernierEcran: 0, misAJour: 1 }]]);
  render(<MemoryRouter><Courses /></MemoryRouter>);
  const links = await screen.findAllByRole('link', { name: /rejouer la série/i });
  expect(links.map((l) => l.getAttribute('href')).sort()).toEqual(['/cours/1.2?serie=1', '/cours/2.1?serie=1']);
});
