import { RESERVE, morceauParId } from './reserve';
import { dureesMesures, parseVoix } from './notation';
import { measureBeats } from '../theory/duration';
import { MIDI_MAX, MIDI_MIN, pitchToMidi } from '../theory/pitch';

describe.each(RESERVE.map((m) => [m.id, m] as const))('morceau %s', (_id, m) => {
  const voix = { 'main droite': m.mainDroite, 'main gauche': m.mainGauche };
  it.each(Object.entries(voix))('%s : chaque mesure est complète', (_nom, texte) => {
    const durees = dureesMesures(parseVoix(texte, m.chiffrage, m.levee));
    durees.forEach((d, i) => {
      const attendu = i === 0 && m.levee ? m.levee : measureBeats(m.chiffrage);
      expect({ mesure: i + 1, duree: d }).toEqual({ mesure: i + 1, duree: attendu });
    });
  });
  it('les deux mains ont le même nombre de mesures', () => {
    const n = (t: string) => dureesMesures(parseVoix(t, m.chiffrage, m.levee)).length;
    expect(n(m.mainGauche)).toBe(n(m.mainDroite));
  });
  it('notes jouables, niveau et textes présents', () => {
    for (const t of [m.mainDroite, m.mainGauche]) {
      for (const e of parseVoix(t, m.chiffrage, m.levee)) {
        for (const p of e.notes) {
          expect(pitchToMidi(p)).toBeGreaterThanOrEqual(MIDI_MIN);
          expect(pitchToMidi(p)).toBeLessThanOrEqual(MIDI_MAX);
        }
      }
    }
    expect([1, 2, 3, 4, 5]).toContain(m.niveau);
    expect(m.source.length).toBeGreaterThan(20);
    expect(m.rechercheYoutube).toBeTruthy();
  });
});

it('identifiants uniques, réserve classée du plus simple au plus difficile', () => {
  expect(new Set(RESERVE.map((m) => m.id)).size).toBe(RESERVE.length);
  const niveaux = RESERVE.map((m) => m.niveau);
  expect([...niveaux].sort((a, b) => a - b)).toEqual(niveaux);
});

/** Mélodie du Menuet décodée de l'édition Mutopia (notation scientifique : C4 = Do central = Do3). */
it('Menuet en sol : main droite identique à la source Mutopia', () => {
  const src = [
    'D5 G4 A4 B4 C5', 'D5 G4 G4', 'E5 C5 D5 E5 F#5', 'G5 G4 G4', 'C5 D5 C5 B4 A4', 'B4 C5 B4 A4 G4', 'F#4 G4 A4 B4 G4', 'A4',
    'D5 G4 A4 B4 C5', 'D5 G4 G4', 'E5 C5 D5 E5 F#5', 'G5 G4 G4', 'C5 D5 C5 B4 A4', 'B4 C5 B4 A4 G4', 'A4 B4 A4 G4 F#4', 'G4',
  ];
  const SEMI: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const midi = (s: string) => 12 * (Number(s.slice(-1)) + 1) + SEMI[s[0]] + (s.includes('#') ? 1 : 0);
  const m = morceauParId('menuet-en-sol')!;
  const ev = parseVoix(m.mainDroite, m.chiffrage);
  src.forEach((mesure, i) => {
    const notes = ev.filter((e) => e.mesure === i).map((e) => pitchToMidi(e.notes[0]));
    expect({ mesure: i + 1, notes }).toEqual({ mesure: i + 1, notes: mesure.split(' ').map(midi) });
  });
});

it('Lettre à Élise : main droite identique à la source Mutopia (début)', () => {
  const src = 'E5 D#5 E5 D#5 E5 B4 D5 C5 A4 C4 E4 A4 B4 E4 G#4 B4';
  const SEMI: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const midi = (s: string) => 12 * (Number(s.slice(-1)) + 1) + SEMI[s[0]] + (s.includes('#') ? 1 : 0);
  const m = morceauParId('lettre-a-elise')!;
  const notes = parseVoix(m.mainDroite, m.chiffrage, m.levee).filter((e) => e.notes.length).map((e) => pitchToMidi(e.notes[0]));
  expect(notes.slice(0, 16)).toEqual(src.split(' ').map(midi));
});

it('Au clair de la lune : identique à Weckerlin (1870) transposé de sol en do', () => {
  // Weckerlin, en sol : g g g a | b2 a | g b a a | g | a a a a | e2 e | a g fis e | d2 | g g g a | b2 a | g b a a | g2
  const weckerlinSol = [67, 67, 67, 69, 71, 69, 67, 71, 69, 69, 67, 69, 69, 69, 69, 64, 64, 69, 67, 66, 64, 62, 67, 67, 67, 69, 71, 69, 67, 71, 69, 69, 67];
  const m = morceauParId('au-clair-de-la-lune')!;
  const notes = parseVoix(m.mainDroite, m.chiffrage).filter((e) => e.notes.length).map((e) => pitchToMidi(e.notes[0]));
  expect(notes).toEqual(weckerlinSol.map((x) => x - 7));
});
