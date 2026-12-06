import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { Midi } from '@tonejs/midi';
import { ImportMidi } from './ImportMidi';
import { lireMaReserve } from '../morceaux/maReserve';

vi.mock('../audio/piano', () => ({ playNote: vi.fn(), releaseNote: vi.fn(), unlockAudio: vi.fn(() => Promise.resolve()), loadPiano: vi.fn(() => Promise.resolve()) }));

function fichierMidi(nom: string, pistes: [number, number, number][][]): File {
  const m = new Midi();
  pistes.forEach((notes, i) => {
    const t = m.addTrack();
    t.name = ['Droite', 'Gauche'][i];
    for (const [midi, debut, duree] of notes) t.addNote({ midi, ticks: debut * 480, durationTicks: duree * 480 });
  });
  const data = m.toArray();
  const f = new File([data as unknown as BlobPart], nom, { type: 'audio/midi' });
  Object.defineProperty(f, 'arrayBuffer', { value: () => Promise.resolve(data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength)) });
  return f;
}
const at = () => render(<MemoryRouter initialEntries={['/morceaux/importer']}><Routes><Route path="/morceaux/importer" element={<ImportMidi />} /></Routes></MemoryRouter>);
beforeEach(() => localStorage.clear());

it('charge un fichier à deux pistes : la plus aiguë à droite, partition affichée, gardé dans « Ma réserve »', async () => {
  const { container } = at();
  const f = fichierMidi('ma-chanson.mid', [[[48, 0, 4]], [[72, 0, 1], [74, 1, 1], [76, 2, 2]]]);
  await act(async () => { fireEvent.change(screen.getByLabelText('Fichier MIDI'), { target: { files: [f] } }); });
  expect((screen.getByLabelText('Main droite') as HTMLSelectElement).value).toBe('1');
  expect((screen.getByLabelText('Main gauche') as HTMLSelectElement).value).toBe('0');
  expect(screen.getByRole('heading', { level: 1, name: 'ma-chanson' })).toBeInTheDocument();
  expect(container.querySelectorAll('.partition .note').length).toBeGreaterThan(0);
  fireEvent.change(screen.getByLabelText('Titre'), { target: { value: 'Ma chanson préférée' } });
  fireEvent.click(screen.getByRole('button', { name: /garder dans ma réserve/i }));
  expect(lireMaReserve().map((m) => m.titre)).toEqual(['Ma chanson préférée']);
});

it('une seule piste : séparée à Do3 par défaut', async () => {
  at();
  await act(async () => { fireEvent.change(screen.getByLabelText('Fichier MIDI'), { target: { files: [fichierMidi('solo.mid', [[[60, 0, 1], [48, 0, 1]]])] } }); });
  expect((screen.getByLabelText('Main gauche') as HTMLSelectElement).value).toBe('separer');
});

it('fichier illisible : message', async () => {
  at();
  const f = new File([new Uint8Array([1, 2, 3])], 'pas-midi.mid');
  Object.defineProperty(f, 'arrayBuffer', { value: () => Promise.resolve(new Uint8Array([1, 2, 3]).buffer) });
  await act(async () => { fireEvent.change(screen.getByLabelText('Fichier MIDI'), { target: { files: [f] } }); });
  expect(screen.getByRole('alert')).toHaveTextContent(/fichier midi/i);
});
