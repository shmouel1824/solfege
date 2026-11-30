import { NOTE_GENERATORS } from './notes';
import { checkInvariants, midiOf } from './testkit';
import { seededRng } from '../../exercise/testRng';
import { parsePitch, pitchName } from '../../theory/pitch';

describe.each(Object.entries(NOTE_GENERATORS))('%s', (_id, gen) => {
  it('respecte les invariants', () => checkInvariants(gen));
});
it('invariants avec paramètres', () => {
  checkInvariants(NOTE_GENERATORS['nommer-note'], { layout: 'fa' });
  checkInvariants(NOTE_GENERATORS['jouer-note'], { layout: 'grand', de: 'Do1', a: 'Do5' });
  checkInvariants(NOTE_GENERATORS['jouer-octave'], { octaves: [2, 4] });
});

it('nommer-note : le bon choix est le nom de la note affichée', () => {
  for (let s = 1; s <= 200; s++) {
    const q = NOTE_GENERATORS['nommer-note'](seededRng(s));
    if (q.reponse.type !== 'choix') throw new Error();
    expect(q.reponse.choix[q.reponse.correct]).toBe(pitchName(parsePitch(q.portee!.notes[0].note), { octave: false }));
  }
});
it('jouer-note : la touche attendue est la note affichée, en octave exacte', () => {
  for (let s = 1; s <= 200; s++) {
    const q = NOTE_GENERATORS['jouer-note'](seededRng(s));
    if (q.reponse.type !== 'piano') throw new Error();
    expect(q.reponse.attendu).toEqual([midiOf(q.portee!.notes[0].note)]);
    expect(q.reponse.octaveExacte).toBe(true);
  }
});
it('jouer-octave : « Joue le La de l’octave 4 » attend La4 (81)', () => {
  for (let s = 1; s <= 300; s++) {
    const q = NOTE_GENERATORS['jouer-octave'](seededRng(s));
    const m = q.enonce.match(/Joue le (\S+) de l’octave (-?\d)/);
    expect(m).not.toBeNull();
    if (q.reponse.type !== 'piano') throw new Error();
    expect(q.reponse.attendu).toEqual([midiOf(`${m![1]}${m![2]}`)]);
    if (q.enonce === 'Joue le La de l’octave 4.') expect(q.reponse.attendu).toEqual([81]);
  }
});
it('ligne-cle : clé de fa sur la 4e ligne, clé de sol sur la 2e', () => {
  const seen = new Map<string, string>();
  for (let s = 1; s <= 200; s++) {
    const q = NOTE_GENERATORS['ligne-cle'](seededRng(s));
    if (q.reponse.type !== 'choix') throw new Error();
    seen.set(q.enonce, q.reponse.choix[q.reponse.correct]);
  }
  expect(seen.get('Sur quelle ligne se pose la clé de fa ?')).toBe('la 4e ligne');
  expect(seen.get('Sur quelle ligne se pose la clé de sol ?')).toBe('la 2e ligne');
  expect(seen.get('Quelle note se trouve sur la 2e ligne en clé de sol ?')).toBe('Sol');
  expect(seen.get('Quelle note se trouve sur la 4e ligne en clé de fa ?')).toBe('Fa');
});
it('jouer-alteration : note altérée, touche correspondante', () => {
  for (let s = 1; s <= 200; s++) {
    const q = NOTE_GENERATORS['jouer-alteration'](seededRng(s));
    const p = parsePitch(q.portee!.notes[0].note);
    expect(p.alter).not.toBe(0);
    expect(Math.abs(p.alter)).toBe(1);
    expect([2, 6, 3, 0].includes(p.letter) && ((p.alter === 1 && (p.letter === 2 || p.letter === 6)) || (p.alter === -1 && (p.letter === 3 || p.letter === 0)))).toBe(false); // pas de Mi♯ Si♯ Fa♭ Do♭
    if (q.reponse.type !== 'piano') throw new Error();
    expect(q.reponse.attendu).toEqual([midiOf(q.portee!.notes[0].note)]);
  }
});
