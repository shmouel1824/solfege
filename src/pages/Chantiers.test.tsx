import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { Midi } from '@tonejs/midi';
import { ChantierAccueil, ChantierNiveau, ChantiersListe, morceauDuNiveau } from './Chantiers';
import { PASSACAILLE } from '../chantiers/passacaille';
import { AIR } from '../chantiers/air';
import { garderSource, lireEtat } from '../chantiers/etat';
import { parseVoix } from '../morceaux/notation';
import { pitchToMidi } from '../theory/pitch';
import type { Morceau } from '../morceaux/types';

vi.mock('../audio/piano', () => ({ playNote: vi.fn(), releaseNote: vi.fn(), unlockAudio: vi.fn(() => Promise.resolve()), loadPiano: vi.fn(() => Promise.resolve()) }));

const at = (path: string) => render(
  <MemoryRouter initialEntries={[path]}>
    <Routes>
      <Route path="/chantiers" element={<ChantiersListe />} />
      <Route path="/chantiers/:id" element={<ChantierAccueil />} />
      <Route path="/chantiers/:id/niveau/:n" element={<ChantierNiveau />} />
    </Routes>
  </MemoryRouter>,
);
beforeEach(() => localStorage.clear());

/** Une fausse « passacaille » de 74 mesures, de même structure (aucune note de l'arrangement réel). */
function fausse(): Morceau {
  const d = Array.from({ length: 74 }, (_, i) => (i < 2 ? '-:r' : 'Do4:n Mi4:n Sol4:n Do5:n')).join(' | ');
  const g = Array.from({ length: 74 }, () => 'La1:b Mi2:b').join(' | ');
  return { id: 'import-x', titre: 'Passacaille', compositeur: 'Importé', epoque: '', niveau: 3, chiffrage: '4/4', tempo: 130, presentation: '', source: 'Fichier « test.mid » importé par vous — notes', mainDroite: d, mainGauche: g, rechercheYoutube: '' };
}
function fichierMidi(mesures: number): File {
  const m = new Midi();
  m.header.timeSignatures.push({ ticks: 0, timeSignature: [4, 4] });
  const g = m.addTrack(); const d = m.addTrack();
  for (let k = 0; k < mesures; k++) {
    g.addNote({ midi: 45, ticks: k * 4 * 480, durationTicks: 2 * 480 });
    if (k >= 2) d.addNote({ midi: 72, ticks: k * 4 * 480, durationTicks: 480 });
  }
  const bytes = m.toArray();
  const f = new File([bytes as unknown as BlobPart], 'test.mid', { type: 'audio/midi' });
  Object.defineProperty(f, 'arrayBuffer', { value: () => Promise.resolve(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength)) });
  return f;
}

it('la liste des chantiers', () => {
  at('/chantiers');
  expect(screen.getByRole('heading', { name: 'Passacaille' })).toBeInTheDocument();
  expect(screen.getByText('0/15 niveaux réussis')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Air' })).toBeInTheDocument();
  expect(screen.getByText('0/28 niveaux réussis')).toBeInTheDocument();
});

it('accueil sans partition : import ; un mauvais fichier est refusé, le bon est gardé', async () => {
  at('/chantiers/passacaille-haendel');
  expect(screen.getByRole('region', { name: /importer la partition/i })).toBeInTheDocument();
  expect(screen.getAllByRole('listitem').some((li) => li.textContent?.includes('Découverte'))).toBe(true);
  const input = screen.getByLabelText('Fichier MIDI du chantier');
  await act(async () => { fireEvent.change(input, { target: { files: [fichierMidi(20)] } }); });
  await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent(/20 mesures/));
  await act(async () => { fireEvent.change(input, { target: { files: [fichierMidi(74)] } }); });
  await waitFor(() => expect(screen.getByRole('region', { name: /carnet de bord/i })).toBeInTheDocument());
  expect(lireEtat('passacaille-haendel').source).toBeDefined();
  expect(screen.getByRole('link', { name: /commencer la séance/i })).toHaveAttribute('href', '/chantiers/passacaille-haendel/niveau/0');
});

it('niveau 0 : « J’ai compris » le réussit et ouvre le niveau 1', () => {
  garderSource('passacaille-haendel', fausse());
  at('/chantiers/passacaille-haendel/niveau/0');
  fireEvent.click(screen.getByRole('button', { name: /j’ai compris/i }));
  expect(lireEtat('passacaille-haendel').reussis).toEqual([0]);
});

it('niveau 1 : fiche complète, critère, partition simplifiée du passage, réglages de départ', () => {
  garderSource('passacaille-haendel', fausse());
  const { container } = at('/chantiers/passacaille-haendel/niveau/1');
  expect(screen.getAllByRole('heading', { level: 1 })[0]).toHaveTextContent('Les fondations');
  expect(screen.getByRole('region', { name: /pour passer/i })).toHaveTextContent(/90 %.*main gauche.*Rythme.*60 %/);
  expect(screen.getByText(/pas encore ouvert/i)).toBeInTheDocument();
  expect(container.querySelector('.partition')).not.toBeNull();
});

it('la partition d’un niveau : le bon passage, la main gauche simplifiée quand c’est prévu', () => {
  const src = fausse();
  const n1 = morceauDuNiveau(PASSACAILLE, src, PASSACAILLE.niveaux[1])!;
  const g = parseVoix(n1.mainGauche, '4/4').filter((e) => e.notes.length);
  expect(g.length).toBe(10);                                  // une basse par mesure, mesures 1 à 10
  expect(g.every((e) => pitchToMidi(e.notes[0]) === 45)).toBe(true);
  const n2 = morceauDuNiveau(PASSACAILLE, src, PASSACAILLE.niveaux[2])!;
  expect(parseVoix(n2.mainGauche, '4/4').filter((e) => e.notes.length).length).toBe(20); // original : deux notes par mesure
  expect(n1.id).not.toBe(n2.id);
  expect(morceauDuNiveau(PASSACAILLE, src, { ...PASSACAILLE.niveaux[1], passage: null })).toBeNull();
});

it('Air : la marche « mélodie » prend la main droite réduite à la mélodie ; les basses trop graves remontent', () => {
  const src: Morceau = { ...fausse(), mainDroite: Array.from({ length: 72 }, () => 'Si3+Sol3+Ré3:r').join(' | '), mainGauche: Array.from({ length: 72 }, () => 'Si0+Ré2:r').join(' | ') };
  const mel: Morceau = { ...src, mainDroite: Array.from({ length: 72 }, () => 'Si3:r').join(' | ') };
  const n2 = morceauDuNiveau(AIR, src, AIR.niveaux[2], mel)!;
  expect(parseVoix(n2.mainDroite, '4/4').map((e) => e.notes.map(pitchToMidi))).toEqual([[71], [71], [71], [71]]);
  const n1 = morceauDuNiveau(AIR, src, AIR.niveaux[1], mel)!;
  expect(parseVoix(n1.mainGauche, '4/4').map((e) => e.notes.map(pitchToMidi))).toEqual([[47], [47], [47], [47]]); // Si0 → Si1, basse seule
  const n4 = morceauDuNiveau(AIR, src, AIR.niveaux[4], mel)!;
  expect(parseVoix(n4.mainDroite, '4/4')[0].notes.length).toBe(3);                       // vraie partition : les voix intérieures
  expect(n4.numeroPremiereMesure).toBe(1);
});

it('Air : la fiche affiche « Le saviez-vous ? » et l’indication de partition allégée', () => {
  garderSource('air-bach', fausse());
  at('/chantiers/air-bach/niveau/3');
  expect(screen.getByRole('region', { name: /le saviez-vous/i })).toHaveTextContent(/corde de sol/);
  expect(screen.getByText(/partition allégée pour ce niveau/i)).toHaveTextContent(/mélodie seule.*basse seule/);
});
