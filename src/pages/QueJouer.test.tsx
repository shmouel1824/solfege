import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { QueJouer } from './QueJouer';
import { garder } from '../morceaux/maReserve';
import { genererMelodie, REGLAGES_GENERATEUR } from '../morceaux/generateur';

const at = () => render(<MemoryRouter><QueJouer /></MemoryRouter>);
beforeEach(() => localStorage.clear());

it('débutant (zone de la Lecture de notes Do3–Sol3) : morceaux de la réserve jouables tout de suite', () => {
  localStorage.setItem('solfege.reglages', JSON.stringify({ low: 60, high: 67 }));
  at();
  const portee = screen.getByRole('heading', { name: /à votre portée/i }).closest('section')!;
  const carte = within(portee).getByRole('heading', { name: /au clair de la lune/i }).closest('article')!;
  expect(within(carte).getByRole('link', { name: /jouer maintenant/i })).toHaveAttribute('href', '/morceaux/au-clair-de-la-lune');
});

it('morceau libre hors réserve : trois recherches MIDI ; protégé : pas de lien MIDI', () => {
  at();
  fireEvent.change(screen.getByLabelText('Note la plus grave'), { target: { value: '48' } });
  fireEvent.change(screen.getByLabelText('Note la plus aiguë'), { target: { value: '84' } });
  fireEvent.change(screen.getByLabelText('Rythmes'), { target: { value: 'tout' } });
  fireEvent.change(screen.getByLabelText('Mains'), { target: { value: 'deux' } });
  const satie = screen.getByRole('heading', { name: /prélude op. 28 n° 4/i }).closest('article')!;
  const liens = within(satie).getAllByRole('link', { name: /🔎/ });
  expect(liens.map((l) => l.getAttribute('href'))).toEqual([
    expect.stringContaining('site%3Amutopiaproject.org'), expect.stringContaining('site%3Apiano-midi.de'), expect.stringContaining('site%3Akunstderfuge.com'),
  ]);
  const tiersen = screen.getByRole('heading', { name: /comptine d’un autre été/i }).closest('article')!;
  expect(within(tiersen).queryByRole('link', { name: /🔎/ })).toBeNull();
  expect(within(tiersen).getByText(/pas de midi gratuit fiable/i)).toBeInTheDocument();
});

it('genres : filtre, et réglages retenus', () => {
  localStorage.setItem('solfege.reglages', JSON.stringify({ low: 55, high: 72 }));
  at();
  fireEvent.change(screen.getByLabelText('Rythmes'), { target: { value: 'pointees' } });
  fireEvent.click(screen.getByRole('checkbox', { name: /chant israélien/i }));
  expect(screen.getAllByText('Chant israélien', { selector: '.badge' }).length).toBeGreaterThan(0);
  expect(screen.queryAllByText('Classique', { selector: '.badge' })).toHaveLength(0);
  expect(JSON.parse(localStorage.getItem('solfege.morceaux.queJouer')!).genres).toEqual(['israelien']);
});

it('un morceau gardé dans « Ma réserve » sous le même titre devient jouable', () => {
  garder(genererMelodie(REGLAGES_GENERATEUR, 5), 'Il était une bergère');
  localStorage.setItem('solfege.reglages', JSON.stringify({ low: 60, high: 67 }));
  at();
  const carte = screen.getByRole('heading', { name: /il était une bergère/i }).closest('article')!;
  expect(within(carte).getByRole('link', { name: /jouer maintenant/i }).getAttribute('href')).toMatch(/^\/morceaux\/perso-/);
});
