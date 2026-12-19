import { GAMME_GENERATORS, accord, gamme, naturelleAuDessus, MINEURE_HARMONIQUE, MINEURE_NATURELLE, TONALITES } from './gammes';
import { checkInvariants, midiOf } from './testkit';
import { seededRng } from '../../exercise/testRng';
import { parsePitch, pitchName, pitchToMidi } from '../../theory/pitch';

const noms = (ps: ReturnType<typeof gamme>) => ps.map((x) => pitchName(x, { octave: false }));

it('gammes bien épelées : une lettre par degré', () => {
  expect(noms(gamme('Do3'))).toEqual(['Do', 'Ré', 'Mi', 'Fa', 'Sol', 'La', 'Si', 'Do']);
  expect(noms(gamme('Sol3'))).toEqual(['Sol', 'La', 'Si', 'Do', 'Ré', 'Mi', 'Fa♯', 'Sol']);
  expect(noms(gamme('Fa3'))).toEqual(['Fa', 'Sol', 'La', 'Si♭', 'Do', 'Ré', 'Mi', 'Fa']);
  expect(noms(gamme('Mi♭3'))).toEqual(['Mi♭', 'Fa', 'Sol', 'La♭', 'Si♭', 'Do', 'Ré', 'Mi♭']);
  expect(noms(gamme('La2', MINEURE_NATURELLE))).toEqual(['La', 'Si', 'Do', 'Ré', 'Mi', 'Fa', 'Sol', 'La']);
  expect(noms(gamme('La2', MINEURE_HARMONIQUE))).toEqual(['La', 'Si', 'Do', 'Ré', 'Mi', 'Fa', 'Sol♯', 'La']);
  expect(pitchToMidi(gamme('Do3')[7])).toBe(72);
});

it('accords et tonalités', () => {
  expect(accord('Ré3', 'mineur').map((x) => pitchName(x, { octave: false }))).toEqual(['Ré', 'Fa', 'La']);
  expect(accord('Mi3', 'majeur').map((x) => pitchName(x, { octave: false }))).toEqual(['Mi', 'Sol♯', 'Si']);
  expect(accord('Si♭2', 'majeur').map(pitchToMidi)).toEqual([58, 62, 65]);
  // chaque armure correspond bien à sa gamme majeure, et la relative mineure est une tierce mineure plus bas
  for (const t of TONALITES) {
    const g = gamme(`${t.majeur}3`).slice(0, 7);
    expect(g.filter((x) => x.alter > 0).length - g.filter((x) => x.alter < 0).length).toBe(t.armure);
    expect((pitchToMidi(parsePitch(`${t.majeur}3`)) - pitchToMidi(parsePitch(`${t.mineur}3`)) + 12) % 12).toBe(3);
  }
  expect(pitchName(naturelleAuDessus(parsePitch('Ré3'), 3), { octave: true })).toBe('Fa3');
  expect(pitchName(naturelleAuDessus(parsePitch('Sol3'), 8), { octave: true })).toBe('Sol4');
});

it.each(Object.entries(GAMME_GENERATORS))('%s : invariants', (_id, gen) => checkInvariants(gen, undefined, 300));

it('exemples précis', () => {
  const r = seededRng(4);
  for (let i = 0; i < 50; i++) {
    const q = GAMME_GENERATORS['jouer-gamme'](r, { toniques: ['Ré3'] });
    expect(q.reponse.type === 'piano' && q.reponse.attendu).toEqual(['Ré3', 'Mi3', 'Fa♯3', 'Sol3', 'La3', 'Si3', 'Do♯4', 'Ré4'].map(midiOf));
    const a = GAMME_GENERATORS['jouer-accord'](r, { fondamentales: ['La3'], natures: ['mineur'] });
    expect(a.reponse.type === 'piano' && a.reponse.attendu).toEqual(['La3', 'Do4', 'Mi4'].map(midiOf));
  }
  const n = GAMME_GENERATORS['intervalle-nom'](seededRng(7));
  expect(n.reponse.type).toBe('choix');
});
