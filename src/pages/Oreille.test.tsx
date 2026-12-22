import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { Oreille } from './Oreille';
import { OreilleExercice } from './OreilleExercice';
import { REGLAGES_DEFAUT, nomClasse, type ReglagesOreille } from '../oreille/oreille';
import { jouer } from '../oreille/son';

vi.mock('../audio/piano', () => ({ playNote: vi.fn(), releaseNote: vi.fn(), unlockAudio: vi.fn(() => Promise.resolve()), loadPiano: vi.fn(() => Promise.resolve()) }));
vi.mock('../oreille/son', () => ({ jouer: vi.fn(() => ({ stop: vi.fn(), done: Promise.resolve() })) }));

const jouerMock = vi.mocked(jouer);
beforeEach(() => { localStorage.clear(); jouerMock.mockClear(); });

/** Les notes de la dernière question jouée (sans le Do de référence). */
const derniereQuestion = () => {
  const appels = jouerMock.mock.calls.filter(([, , o]) => o !== undefined);
  return appels[appels.length - 1][0] as number[][];
};

function seance(r: Partial<ReglagesOreille>, parcours?: number) {
  const reglages = { ...REGLAGES_DEFAUT, ...r };
  return render(
    <MemoryRouter initialEntries={[{ pathname: '/oreille/exercice', state: { reglages, parcours } }]}>
      <Routes>
        <Route path="/oreille/exercice" element={<OreilleExercice />} />
        <Route path="/oreille" element={<p>accueil oreille</p>} />
      </Routes>
    </MemoryRouter>,
  );
}

it('accueil : parcours guidé, choix de l’exercice, groupes de notes, réglages retenus', () => {
  render(<MemoryRouter><Oreille /></MemoryRouter>);
  expect(screen.getByRole('heading', { name: /oreille musicale/i, level: 1 })).toBeInTheDocument();
  expect(screen.getByText(/étape 1 sur 10/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /continuer le parcours/i })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('radio', { name: /quel intervalle/i }));
  expect(screen.getByRole('heading', { name: /les intervalles proposés/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Do et Sol' }));
  expect(screen.getByText(/notes choisies \(2\) : Do3, Sol3/i)).toBeInTheDocument();

  const enregistre = JSON.parse(localStorage.getItem('solfege.oreille.reglages')!);
  expect(enregistre.exercice).toBe('intervalle');
  expect(enregistre.notes).toEqual([60, 67]);

  fireEvent.click(screen.getByRole('button', { name: 'Tout effacer' }));
  expect(screen.getByText(/choisissez au moins/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /^▶ commencer$/i })).toBeDisabled();
});

it('« Quelle note ? » avec les boutons : Do de référence, bonne réponse, correction, résultat enregistré', async () => {
  seance({ exercice: 'note', notes: [60, 64, 67], reponse: 'noms', questions: 2 });
  await act(async () => {});
  // La première question est jouée avec le Do de référence.
  expect(jouerMock.mock.calls[0][2]).toEqual({ reference: true });
  const q1 = derniereQuestion();
  const boutons = within(document.querySelector('.o-choix-reponses')! as HTMLElement);
  fireEvent.click(boutons.getByRole('button', { name: nomClasse(q1[0][0]) }));
  expect(screen.getByText('✓ Juste !')).toBeInTheDocument();
  expect(document.querySelectorAll('.solution-portee .note--ok').length).toBeGreaterThan(0);

  fireEvent.click(screen.getByRole('button', { name: /question suivante/i }));
  await act(async () => {});
  const q2 = derniereQuestion();
  const faux = [60, 64, 67].find((m) => m % 12 !== q2[0][0] % 12)!;
  fireEvent.click(within(document.querySelector('.o-choix-reponses')! as HTMLElement).getByRole('button', { name: nomClasse(faux) }));
  expect(screen.getByText('✗ Pas tout à fait')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /la mienne, puis la bonne/i })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /voir le résultat/i }));
  expect(screen.getByText(/à réécouter/i)).toBeInTheDocument();
  expect(screen.getByText('1')).toBeInTheDocument();

  const p = JSON.parse(localStorage.getItem('solfege.oreille.progres')!);
  expect(p.parExercice.note).toEqual({ ok: 1, total: 2 });
  expect(p.seances).toHaveLength(1);
  expect(Object.values(p.confusions)).toEqual([1]);
});

it('questions à choix (plus haut ou plus bas) et « Je ne sais pas »', async () => {
  seance({ exercice: 'hauteur', notes: [60, 62, 64, 65, 67], questions: 3, reference: 'jamais' });
  await act(async () => {});
  expect(jouerMock.mock.calls[0][2]).toEqual({ reference: false });
  const choix = document.querySelectorAll('.o-choix-reponses .o-reponse');
  expect(choix.length).toBe(2);
  fireEvent.click(screen.getByRole('button', { name: /je ne sais pas/i }));
  expect(screen.getByText('✗ Pas tout à fait')).toBeInTheDocument();
});

it('accords à plusieurs notes au piano : la réponse est corrigée quand toutes les notes sont jouées', async () => {
  const { container } = seance({ exercice: 'note', notes: [60, 64, 67, 72], simultanees: 2, reponse: 'piano', questions: 1 });
  await act(async () => {});
  const q = derniereQuestion()[0];
  expect(q).toHaveLength(2);
  expect(screen.getByText(/quelles sont ces 2 notes/i)).toBeInTheDocument();
  for (const m of q) fireEvent.pointerDown(container.querySelector(`[data-midi="${m}"]`)!);
  expect(screen.getByText('✓ Juste !')).toBeInTheDocument();
});

it('parcours guidé : la séance est notée comme étape du parcours', async () => {
  seance({ exercice: 'note', notes: [60, 67], reponse: 'noms', questions: 1 }, 0);
  await act(async () => {});
  expect(screen.getByText(/· étape 1/)).toBeInTheDocument();
  const q = derniereQuestion();
  fireEvent.click(within(document.querySelector('.o-choix-reponses')! as HTMLElement).getByRole('button', { name: nomClasse(q[0][0]) }));
  fireEvent.click(screen.getByRole('button', { name: /voir le résultat/i }));
  const p = JSON.parse(localStorage.getItem('solfege.oreille.progres')!);
  expect(p.parcours.recents).toEqual([true]);
  expect(p.seances[0].parcours).toBe(0);
});
