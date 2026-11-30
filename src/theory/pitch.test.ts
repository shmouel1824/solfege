import { pitchToMidi, midiToPitch, pitchName, diatonicIndex, LETTER_NAMES, parsePitch } from './pitch';

describe('pitchToMidi', () => {
  it('place Do3 au Do central (MIDI 60)', () => expect(pitchToMidi({ letter: 0, alter: 0, octave: 3 })).toBe(60));
  it('borne basse La-1 = 21', () => expect(pitchToMidi({ letter: 5, alter: 0, octave: -1 })).toBe(21));
  it('borne haute Do7 = 108', () => expect(pitchToMidi({ letter: 0, alter: 0, octave: 7 })).toBe(108));
  it('Si♯2 sonne comme Do3', () => expect(pitchToMidi({ letter: 6, alter: 1, octave: 2 })).toBe(60));
  it('Do♭3 sonne comme Si2', () => expect(pitchToMidi({ letter: 0, alter: -1, octave: 3 })).toBe(59));
});

describe('midiToPitch', () => {
  it('préfère le dièse par défaut', () => expect(midiToPitch(61)).toEqual({ letter: 0, alter: 1, octave: 3 }));
  it('peut préférer le bémol', () => expect(midiToPitch(61, 'flat')).toEqual({ letter: 1, alter: -1, octave: 3 }));
  it('donne une note naturelle quand c’est possible', () => expect(midiToPitch(59, 'flat')).toEqual({ letter: 6, alter: 0, octave: 2 }));
  it('fait l’aller-retour sur tout le piano', () => {
    for (let m = 21; m <= 108; m++) expect(pitchToMidi(midiToPitch(m))).toBe(m);
  });
});

describe('pitchName', () => {
  it('nomme avec dièse et octave', () => expect(pitchName({ letter: 1, alter: 1, octave: 4 })).toBe('Ré♯4'));
  it('double bémol', () => expect(pitchName({ letter: 6, alter: -2, octave: 2 })).toBe('Si𝄫2'));
  it('double dièse', () => expect(pitchName({ letter: 3, alter: 2, octave: 1 })).toBe('Fa𝄪1'));
  it('sans octave', () => expect(pitchName({ letter: 4, alter: 0, octave: 3 }, { octave: false })).toBe('Sol'));
  it('octave négative', () => expect(pitchName({ letter: 5, alter: 0, octave: -1 })).toBe('La-1'));
});

it('diatonicIndex et noms', () => {
  expect(diatonicIndex({ letter: 2, alter: 1, octave: 3 })).toBe(23);
  expect(LETTER_NAMES).toEqual(['Do', 'Ré', 'Mi', 'Fa', 'Sol', 'La', 'Si']);
});

describe('parsePitch', () => {
  it('notes naturelles et altérées', () => {
    expect(parsePitch('Do3')).toEqual({ letter: 0, alter: 0, octave: 3 });
    expect(parsePitch('Fa♯3')).toEqual({ letter: 3, alter: 1, octave: 3 });
    expect(parsePitch('Mib3')).toEqual({ letter: 2, alter: -1, octave: 3 });
    expect(parsePitch('Ré#4')).toEqual({ letter: 1, alter: 1, octave: 4 });
    expect(parsePitch('Re4')).toEqual({ letter: 1, alter: 0, octave: 4 });
    expect(parsePitch('Sol2')).toEqual({ letter: 4, alter: 0, octave: 2 });
    expect(parsePitch('Si𝄫2').alter).toBe(-2);
    expect(parsePitch('Do𝄪3').alter).toBe(2);
  });
  it('octave négative', () => expect(parsePitch('La-1')).toEqual({ letter: 5, alter: 0, octave: -1 }));
  it('refuse une note invalide', () => expect(() => parsePitch('H3')).toThrow('Note invalide : H3'));
  it('aller-retour avec pitchName', () => {
    for (let m = 21; m <= 108; m++) expect(pitchToMidi(parsePitch(pitchName(midiToPitch(m, m % 2 ? 'flat' : 'sharp'))))).toBe(m);
  });
});
