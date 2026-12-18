import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { MENUET, MENUET_SOL } from './menuet';
import { chantierParId } from './catalogue';
import { dureesMesures, parseVoix } from '../morceaux/notation';
import { measureBeats } from '../theory/duration';
import { pitchToMidi } from '../theory/pitch';
import { morceauParId } from '../morceaux/reserve';
import { ChantierAccueil, ChantierNiveau } from '../pages/Chantiers';

vi.mock('../audio/piano', () => ({ playNote: vi.fn(), releaseNote: vi.fn(), unlockAudio: vi.fn(() => Promise.resolve()), loadPiano: vi.fn(() => Promise.resolve()) }));

const notes = (v: string) => parseVoix(v, '3/4').filter((e) => e.notes.length).map((e) => e.notes.map(pitchToMidi));

it('partition complète : 32 mesures pleines de 3 temps aux deux mains', () => {
  for (const v of [MENUET.mainDroite, MENUET.mainGauche]) {
    const d = dureesMesures(parseVoix(v, '3/4'));
    expect(d.length).toBe(32);
    d.forEach((x) => expect(x).toBeCloseTo(measureBeats('3/4')));
  }
});

it('la partie A est celle du Menuet en sol de la réserve (déjà vérifiée), la partie B suit la source Mutopia', () => {
  const reserve = morceauParId('menuet-en-sol')!;
  const a = (v: string) => v.split('|').slice(0, 16).join('|');
  expect(notes(a(MENUET.mainDroite))).toEqual(notes(reserve.mainDroite));
  // main gauche : seule la mesure 1 diffère (accord complet ici, note seule dans la réserve)
  expect(notes(a(MENUET.mainGauche)).slice(1)).toEqual(notes(reserve.mainGauche).slice(1));
  expect(notes(a(MENUET.mainGauche))[0]).toEqual([55, 59, 62]);
  // partie B, main droite (mesures 17 à 24 et 29 à 32), d'après anna-magdalena-04.ly
  const b = notes(MENUET.mainDroite.split('|').slice(16).join('|')).map((x) => Math.max(...x));
  expect(b.slice(0, 5)).toEqual([83, 79, 81, 83, 79]); // Si4 Sol4 La4 Si4 Sol4
  expect(b.slice(19, 26)).toEqual([69, 71, 73, 74, 76, 78, 79]); // m21 La3 Si3 Do♯4 Ré4 Mi4 Fa♯4 | m22 Sol4
  // m29 Ré3…Si3 | m30 Do4 Si3 La3 | m31 Si3 Ré4 Sol3 Fa♯3 | m32 Sol3
  expect(b.slice(-14)).toEqual([62, 64, 66, 67, 69, 71, 72, 71, 69, 71, 74, 67, 66, 67]);
  // fin à la main gauche : Sol – Ré – Sol grave
  expect(notes(MENUET.mainGauche).slice(-3)).toEqual([[55], [50], [43]]);
});

it('20 niveaux, passages dans les 32 mesures, critères croissants, faits sans répétition', () => {
  const nv = MENUET_SOL.niveaux;
  expect(nv.length).toBe(20);
  nv.forEach((n, i) => expect(n.numero).toBe(i));
  expect(chantierParId('menuet-sol')).toBe(MENUET_SOL);
  for (const n of nv.slice(1)) {
    expect(n.passage!.de).toBeGreaterThanOrEqual(1);
    expect(n.passage!.a).toBeLessThanOrEqual(32);
  }
  for (const k of [1, 4, 8, 11]) expect([nv[k], nv[k + 1], nv[k + 2]].map((n) => n.critere!.mains)).toEqual(['droite', 'gauche', 'deux']);
  expect(nv.at(-1)).toMatchObject({ passage: { de: 1, a: 32 }, critere: { tempoPct: 100, mains: 'deux' } });
  const sv = nv.map((n) => n.saviezVous);
  expect(new Set(sv).size).toBe(sv.length);
  expect(MENUET_SOL.fichier).toBeUndefined();
});

it('pages : rien à importer, la partition du niveau s’affiche directement', () => {
  localStorage.clear();
  const { unmount } = render(<MemoryRouter initialEntries={['/chantiers/menuet-sol']}><Routes><Route path="/chantiers/:id" element={<ChantierAccueil />} /></Routes></MemoryRouter>);
  expect(screen.queryByRole('region', { name: /importer la partition/i })).toBeNull();
  expect(screen.getByRole('region', { name: /carnet de bord/i })).toBeInTheDocument();
  expect(screen.getByText(/Mutopia Project/)).toBeInTheDocument();
  unmount();
  render(<MemoryRouter initialEntries={['/chantiers/menuet-sol/niveau/1']}><Routes><Route path="/chantiers/:id/niveau/:n" element={<ChantierNiveau />} /></Routes></MemoryRouter>);
  expect(screen.queryByText(/Importez d’abord votre fichier MIDI/)).toBeNull();
  expect(screen.getByRole('button', { name: /écouter/i })).toBeInTheDocument();
});
