import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { Morceau, MorceauVue } from './Morceau';
import { Morceaux } from './Morceaux';
import { RESERVE } from '../morceaux/reserve';
import * as piano from '../audio/piano';

vi.mock('../audio/piano', () => ({ playNote: vi.fn(), releaseNote: vi.fn(), unlockAudio: vi.fn(() => Promise.resolve()), loadPiano: vi.fn(() => Promise.resolve()) }));

const at = (path: string) => render(
  <MemoryRouter initialEntries={[path]}>
    <Routes>
      <Route path="/morceaux" element={<Morceaux />} />
      <Route path="/morceaux/:id" element={<Morceau />} />
    </Routes>
  </MemoryRouter>,
);
beforeEach(() => { localStorage.clear(); vi.clearAllMocks(); });

it('liste : chaque morceau de la réserve, avec son lien', () => {
  at('/morceaux');
  for (const m of RESERVE) {
    const liens = screen.getAllByRole('link', { name: new RegExp(m.titre.replace(/[()]/g, '.')) });
    expect(liens.map((a) => a.getAttribute('href'))).toContain(`/morceaux/${m.id}`);
  }
});

it('version : clé de sol par défaut, « sol + fa » ajoute la main gauche et est retenue', () => {
  const { container } = at('/morceaux/menuet-en-sol');
  const notes = () => container.querySelectorAll('.partition .note').length;
  const solSeule = notes();
  fireEvent.click(screen.getByRole('radio', { name: /sol \+ fa/i }));
  expect(notes()).toBeGreaterThan(solSeule);
  expect(JSON.parse(localStorage.getItem('solfege.morceaux.version')!)).toBe('sol-fa');
});

it('écouter : joue les notes dans l’ordre, les allume, puis s’arrête', async () => {
  vi.useFakeTimers();
  const { container } = at('/morceaux/au-clair-de-la-lune');
  await act(async () => { fireEvent.click(screen.getByRole('button', { name: /écouter/i })); });
  await act(async () => { vi.advanceTimersByTime(10); });
  expect(piano.playNote).toHaveBeenCalledWith(60, expect.any(Number));
  expect(container.querySelectorAll('.partition .note--target').length).toBe(1);
  expect(screen.getByRole('button', { name: /arrêter/i })).toBeInTheDocument();
  await act(async () => { vi.advanceTimersByTime(60000); });
  expect((piano.playNote as unknown as { mock: { calls: number[][] } }).mock.calls.map((c) => c[0]).slice(0, 4)).toEqual([60, 60, 60, 62]);
  expect(screen.getByRole('button', { name: /écouter/i })).toBeInTheDocument();
  vi.useRealTimers();
});

it('arrêter : coupe le son et éteint les notes', async () => {
  vi.useFakeTimers();
  const { container } = at('/morceaux/au-clair-de-la-lune');
  await act(async () => { fireEvent.click(screen.getByRole('button', { name: /écouter/i })); });
  await act(async () => { vi.advanceTimersByTime(10); });
  fireEvent.click(screen.getByRole('button', { name: /arrêter/i }));
  expect(piano.releaseNote).toHaveBeenCalledWith(60);
  expect(container.querySelectorAll('.partition .note--target').length).toBe(0);
  vi.useRealTimers();
});

it('lien YouTube et source affichés ; morceau inconnu : retour', () => {
  at('/morceaux/menuet-en-sol');
  expect(screen.getByRole('link', { name: /youtube/i }).getAttribute('href')).toMatch(/^https:\/\/www\.youtube\.com\//);
  expect(screen.getByText(/mutopia/i)).toBeInTheDocument();
});

it('morceau inconnu : lien de retour', () => {
  at('/morceaux/inconnu');
  expect(screen.getByRole('link', { name: /retour aux morceaux/i })).toBeInTheDocument();
});

describe('m’attendre si je me trompe', () => {
  it('interrupteur retenu ; en rythme, une fausse note met le jeu en attente jusqu’à la bonne note', async () => {
    const { container } = at('/morceaux/au-clair-de-la-lune');
    fireEvent.click(screen.getByRole('button', { name: /🎹 jouer/i }));
    fireEvent.change(screen.getByLabelText('Suivi'), { target: { value: 'rythme' } });
    const inter = screen.getByRole('switch', { name: /m’attendre si je me trompe/i });
    expect(inter).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(inter);
    expect(inter).toHaveAttribute('aria-checked', 'true');
    expect(JSON.parse(localStorage.getItem('solfege.morceaux.attendreMoi')!)).toBe(true);
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: /commencer/i })); });
    const touche = (midi: number) => container.querySelector(`.jeu-piano [data-midi="${midi}"]`)!;
    await act(async () => { fireEvent.pointerDown(touche(65), { pointerId: 1 }); fireEvent.pointerUp(touche(65), { pointerId: 1 }); });
    expect(screen.getByRole('status')).toHaveTextContent(/l’application vous attend/i);
    await act(async () => { fireEvent.pointerDown(touche(60), { pointerId: 2 }); fireEvent.pointerUp(touche(60), { pointerId: 2 }); });
    expect(screen.queryByText(/l’application vous attend/i)).toBeNull();
    expect(screen.getByText('Justes').querySelector('strong')!.textContent).toBe('1');
  });
});

describe('piano virtuel et défilement', () => {
  it('masquer le piano virtuel sans quitter le jeu : on peut toujours commencer et jouer (clavier MIDI)', async () => {
    const { container } = at('/morceaux/au-clair-de-la-lune');
    fireEvent.click(screen.getByRole('button', { name: /🎹 jouer/i }));
    expect(container.querySelector('.jeu-piano [data-midi="60"]')).not.toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /masquer le piano virtuel/i }));
    expect(container.querySelector('.jeu-piano [data-midi="60"]')).toBeNull();
    expect(screen.getByRole('button', { name: /quitter le jeu/i })).toBeInTheDocument();
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: /commencer/i })); });
    expect(container.querySelectorAll('.partition .note--target').length).toBe(1);
    expect(JSON.parse(localStorage.getItem('solfege.morceaux.pianoVisible')!)).toBe(false);
    fireEvent.click(screen.getByRole('button', { name: /afficher le piano virtuel/i }));
    expect(container.querySelector('.jeu-piano [data-midi="60"]')).not.toBeNull();
  });
  it('faire défiler la partition : pause, réglage de vitesse retenu', () => {
    at('/morceaux/menuet-en-sol');
    fireEvent.click(screen.getByRole('button', { name: /faire défiler la partition/i }));
    expect(screen.getByRole('button', { name: /⏸ pause/i })).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Vitesse du défilement'), { target: { value: '70' } });
    expect(screen.getByText(/vitesse : 70 %/i)).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('solfege.morceaux.vitesseDefilement')!)).toBe(70);
    fireEvent.click(screen.getByRole('button', { name: /⏸ pause/i }));
    expect(screen.getByRole('button', { name: /^📜 faire défiler$/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /fermer la barre de défilement/i }));
    expect(screen.queryByLabelText('Vitesse du défilement')).toBeNull();
  });
});

describe('jouer le morceau', () => {
  const ouvrir = () => { fireEvent.click(screen.getByRole('button', { name: /🎹 jouer/i })); };
  it('attendre ma note : la note à jouer est en orange ; juste → verte ; mauvaise → erreur comptée', async () => {
    const { container } = at('/morceaux/au-clair-de-la-lune');
    ouvrir();
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: /commencer/i })); });
    expect(container.querySelectorAll('.partition .note--target').length).toBe(1);
    const touche = (midi: number) => container.querySelector(`.jeu-piano [data-midi="${midi}"]`)!;
    await act(async () => { fireEvent.pointerDown(touche(60), { pointerId: 1 }); fireEvent.pointerUp(touche(60), { pointerId: 1 }); });
    expect(container.querySelectorAll('.partition .note--ok').length).toBe(1);
    await act(async () => { fireEvent.pointerDown(touche(65), { pointerId: 2 }); fireEvent.pointerUp(touche(65), { pointerId: 2 }); });
    expect(screen.getByText('Erreurs').querySelector('strong')!.textContent).toBe('1');
  });
  it('bilan : les mesures où se trouvent les fautes et le prochain pas', async () => {
    const { container } = at('/morceaux/au-clair-de-la-lune');
    fireEvent.change(screen.getByLabelText('Extrait'), { target: { value: '8' } });
    ouvrir();
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: /commencer/i })); });
    // une fausse note au début de la mesure 2 (la 5e note), le reste juste
    for (const [i, midi] of [60, 60, 60, 62, 65, 64, 62, 60, 64].entries()) {
      const k = container.querySelector(`.jeu-piano [data-midi="${midi}"]`)!;
      await act(async () => { fireEvent.pointerDown(k, { pointerId: 30 + i }); fireEvent.pointerUp(k, { pointerId: 30 + i }); });
    }
    const bilan = screen.getByRole('region', { name: /résultat/i });
    expect(bilan).toHaveTextContent('Mesures où se trouvent les fautes : 2');
    expect(bilan).toHaveTextContent(/En rythme|Presque/);
  });
  it('extrait de 8 notes jouées sans faute : bilan, 3 étoiles, résultat retenu', async () => {
    const { container } = at('/morceaux/au-clair-de-la-lune');
    fireEvent.change(screen.getByLabelText('Extrait'), { target: { value: '8' } });
    ouvrir();
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: /commencer/i })); });
    for (const [i, midi] of [60, 60, 60, 62, 64, 62, 60, 64].entries()) {
      const k = container.querySelector(`.jeu-piano [data-midi="${midi}"]`)!;
      await act(async () => { fireEvent.pointerDown(k, { pointerId: 10 + i }); fireEvent.pointerUp(k, { pointerId: 10 + i }); });
    }
    expect(screen.getByRole('region', { name: /résultat/i })).toHaveTextContent('Magnifique');
    expect(screen.getByText(/nouveau meilleur résultat/i)).toBeInTheDocument();
    expect(Object.keys(JSON.parse(localStorage.getItem('solfege.morceaux.resultats')!))).toEqual(['au-clair-de-la-lune|sol|attente|droite']);
  });
  it('sol + fa : choix de la main ; octave et extrait sont retenus', () => {
    at('/morceaux/menuet-en-sol');
    fireEvent.click(screen.getByRole('radio', { name: /sol \+ fa/i }));
    ouvrir();
    fireEvent.change(screen.getByLabelText('Je joue'), { target: { value: 'droite' } });
    fireEvent.click(screen.getByRole('button', { name: /une octave plus haut/i }));
    expect(JSON.parse(localStorage.getItem('solfege.morceaux.jeu')!)).toMatchObject({ mains: 'droite', octave: 1 });
  });
});

describe('liste : filtres', () => {
  it('zone Do3–Sol3 : seuls les morceaux qui y tiennent ; retenu ; effacer', () => {
    at('/morceaux');
    fireEvent.change(screen.getByLabelText('Note la plus grave'), { target: { value: '60' } });
    fireEvent.change(screen.getByLabelText('Note la plus aiguë'), { target: { value: '69' } });
    expect(screen.queryByRole('link', { name: /au clair de la lune/i })).toBeNull(); // descend à Sol2
    expect(screen.getByRole('link', { name: /ah ! vous dirai-je/i })).toBeInTheDocument(); // Do3–La3
    expect(screen.queryByRole('link', { name: /menuet en sol(?! mineur)/i })).toBeNull();
    expect(JSON.parse(localStorage.getItem('solfege.morceaux.filtre')!)).toEqual({ de: 60, a: 69 });
    fireEvent.click(screen.getByRole('button', { name: /effacer les filtres/i }));
    expect(screen.getByRole('link', { name: /menuet en sol(?! mineur)/i })).toBeInTheDocument();
  });
  it('longueur maximale', () => {
    at('/morceaux');
    fireEvent.change(screen.getByLabelText('Longueur maximale'), { target: { value: '40' } });
    expect(screen.getByRole('link', { name: /au clair de la lune/i })).toBeInTheDocument(); // 33 notes
    expect(screen.queryByRole('link', { name: /ode à la joie/i })).toBeNull(); // 62 notes
  });
});

describe('version facile', () => {
  it('Facile : le Menuet passe en do majeur, la liste le dit, réglage retenu', () => {
    at('/morceaux/menuet-en-sol');
    fireEvent.click(screen.getByRole('radio', { name: /^🪶 facile/i }));
    expect(screen.getByText(/transposé de sol majeur en do majeur/i)).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('solfege.morceaux.facile')!).mode).toBe('facile');
  });
  it('Très facile : moins de notes que l’original (Lettre à Élise)', () => {
    const { container } = at('/morceaux/lettre-a-elise');
    const avant = container.querySelectorAll('.partition .note').length;
    fireEvent.click(screen.getByRole('radio', { name: /très facile/i }));
    expect(container.querySelectorAll('.partition .note').length).toBeLessThan(avant);
    expect(screen.getByText(/doubles croches allégées/i)).toBeInTheDocument();
  });
  it('décocher une simplification la retire', () => {
    at('/morceaux/menuet-en-sol');
    fireEvent.click(screen.getByRole('radio', { name: /^🪶 facile/i }));
    fireEvent.click(screen.getByRole('checkbox', { name: /transposer/i }));
    expect(screen.queryByText(/transposé de sol majeur/i)).toBeNull();
    expect(JSON.parse(localStorage.getItem('solfege.morceaux.facile')!).exclues).toEqual(['transposer']);
  });
  it('on peut jouer la version facile ; le résultat est enregistré à part', async () => {
    const { container } = at('/morceaux/au-clair-de-la-lune');
    fireEvent.click(screen.getByRole('radio', { name: /^🪶 facile/i }));
    fireEvent.change(screen.getByLabelText('Extrait'), { target: { value: '8' } });
    fireEvent.click(screen.getByRole('button', { name: /🎹 jouer/i }));
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: /commencer/i })); });
    for (const [i, midi] of [60, 60, 60, 62, 64, 62, 60, 64].entries()) {
      const k = container.querySelector(`.jeu-piano [data-midi="${midi}"]`)!;
      await act(async () => { fireEvent.pointerDown(k, { pointerId: 30 + i }); fireEvent.pointerUp(k, { pointerId: 30 + i }); });
    }
    expect(Object.keys(JSON.parse(localStorage.getItem('solfege.morceaux.resultats')!))[0]).toMatch(/^au-clair-de-la-lune~facile-/);
  });
});

describe('vidéo YouTube dans Ma réserve', () => {
  const garderImport = () => {
    const m = { ...RESERVE[0], id: 'perso-import-abc', titre: 'Mon morceau', rechercheYoutube: '' };
    localStorage.setItem('solfege.morceaux.perso', JSON.stringify([m]));
    return m;
  };
  it('un morceau importé a un lien de recherche YouTube d’après son titre', () => {
    garderImport();
    at('/morceaux/perso-import-abc');
    expect(screen.getByRole('link', { name: /chercher sur youtube/i }).getAttribute('href')).toContain(encodeURIComponent('Mon morceau piano'));
  });
  it('coller le lien d’une vidéo : elle devient la vidéo du morceau', () => {
    garderImport();
    at('/morceaux/perso-import-abc');
    fireEvent.click(screen.getByRole('button', { name: /lier une vidéo/i }));
    fireEvent.change(screen.getByLabelText(/lien de la vidéo/i), { target: { value: 'https://youtu.be/dQw4w9WgXcQ' } });
    fireEvent.click(screen.getByRole('button', { name: /^enregistrer$/i }));
    expect(screen.getByRole('link', { name: /voir sur youtube/i }).getAttribute('href')).toBe('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
    fireEvent.click(screen.getByRole('button', { name: /afficher la vidéo ici/i }));
    expect(document.querySelector('iframe')!.getAttribute('src')).toContain('dQw4w9WgXcQ');
  });
  it('lien invalide : message, rien n’est changé', () => {
    garderImport();
    at('/morceaux/perso-import-abc');
    fireEvent.click(screen.getByRole('button', { name: /lier une vidéo/i }));
    fireEvent.change(screen.getByLabelText(/lien de la vidéo/i), { target: { value: 'bonjour' } });
    fireEvent.click(screen.getByRole('button', { name: /^enregistrer$/i }));
    expect(screen.getByText(/ce n’est pas un lien youtube/i)).toBeInTheDocument();
  });
  it('une mélodie d’exercice gardée : pas de recherche (elle est inventée), mais on peut lier une vidéo', () => {
    localStorage.setItem('solfege.morceaux.perso', JSON.stringify([{ ...RESERVE[0], id: 'perso-exercice-7', titre: 'Exo', rechercheYoutube: '' }]));
    at('/morceaux/perso-exercice-7');
    expect(screen.queryByRole('link', { name: /chercher sur youtube/i })).toBeNull();
    expect(screen.getByRole('button', { name: /lier une vidéo/i })).toBeInTheDocument();
  });
});

describe('réglages de départ et rappel de fin de partie (chantiers)', () => {
  it('ouvre avec les réglages imposés et signale chaque partie', async () => {
    const onPartie = vi.fn();
    const m = RESERVE.find((x) => x.id === 'au-clair-de-la-lune')!;
    const { container } = render(<MemoryRouter><MorceauVue m={m} retour={false} depart={{ version: 'sol', mode: 'attente', tempoPct: 70 }} onPartie={onPartie} /></MemoryRouter>);
    expect(screen.getByText(/Tempo : 70 %/)).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Extrait'), { target: { value: '8' } });
    fireEvent.click(screen.getByRole('button', { name: /🎹 jouer/i }));
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: /commencer/i })); });
    for (const [i, midi] of [60, 60, 60, 62, 64, 62, 60, 64].entries()) {
      const k = container.querySelector(`.jeu-piano [data-midi="${midi}"]`)!;
      await act(async () => { fireEvent.pointerDown(k, { pointerId: 50 + i }); fireEvent.pointerUp(k, { pointerId: 50 + i }); });
    }
    expect(onPartie).toHaveBeenCalledWith(expect.objectContaining({ precision: 1, tempoPct: 70, mode: 'attente', facile: false }));
    expect(localStorage.getItem('solfege.morceaux.tempo')).toBeNull(); // les réglages imposés ne sont pas enregistrés
  });
});

it('mélodie à la main gauche : la partition s’ouvre sur les deux portées', () => {
  localStorage.clear();
  at('/morceaux/gai-laboureur');
  expect(screen.getByRole('radio', { name: /sol \+ fa/i })).toBeChecked();
});

describe('réglages d’apparence', () => {
  it('nom des notes : une étiquette par note (ou par accord) quand l’option est cochée', () => {
    const { container, unmount } = at('/morceaux/au-clair-de-la-lune');
    expect(container.querySelectorAll('.note-nom')).toHaveLength(0);
    unmount();
    localStorage.setItem('solfege.apparence', JSON.stringify({ noms: true }));
    const r = at('/morceaux/au-clair-de-la-lune');
    const noms = [...r.container.querySelectorAll('.note-nom')].map((t) => t.textContent);
    expect(noms.slice(0, 5)).toEqual(['Do', 'Do', 'Do', 'Ré', 'Mi']);
  });
  it('taille de la partition : plus grande, elle prend plus de lignes', () => {
    const lignes = () => document.querySelectorAll('.partition-ligne').length;
    const { unmount } = at('/morceaux/au-clair-de-la-lune');
    const normales = lignes();
    unmount();
    localStorage.setItem('solfege.apparence', JSON.stringify({ zoom: 1.6 }));
    at('/morceaux/au-clair-de-la-lune');
    expect(lignes()).toBeGreaterThan(normales);
  });
});
