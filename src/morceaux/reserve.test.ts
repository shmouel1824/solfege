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

/** Notes (sans les silences ni les accords) d'une voix, en MIDI. */
const SEMI_SRC: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const midiSrc = (s: string) => 12 * (Number(s.slice(-1)) + 1) + SEMI_SRC[s[0]] + (s.includes('#') ? 1 : s.includes('b') ? -1 : 0);
const premieresNotes = (id: string, main: 'mainDroite' | 'mainGauche') => {
  const m = morceauParId(id)!;
  return parseVoix(m[main], m.chiffrage, m.levee).filter((e) => e.notes.length).map((e) => pitchToMidi(e.notes[e.notes.length - 1]));
};

/** Voix décodées des fichiers LilyPond du Mutopia Project (notation scientifique : C4 = Do central = Do3). */
describe('nouveaux morceaux : identiques aux sources Mutopia', () => {
  it('Schumann, Un choral : soprano et basse', () => {
    const sop = 'G4 A4 B4 A4 G4 F#4 E4 D4 G4 A4 B4 C5 B4 A4 G4';
    expect(premieresNotes('un-choral-schumann', 'mainDroite').slice(0, 15)).toEqual(sop.split(' ').map(midiSrc));
    const basse = 'G2 F#2 G2 F#2 E2 D2 A1 D2 E2 D2 G2 E2 D2 D2';
    expect(premieresNotes('un-choral-schumann', 'mainGauche').slice(0, 14)).toEqual(basse.split(' ').map(midiSrc));
  });
  it('Schumann, Gens et pays lointains : mélodie', () => {
    expect(premieresNotes('gens-et-pays-lointains', 'mainDroite')).toEqual(
      'B4 G5 F#5 E5 D5 B4 G5 F#5 E5 D5 B4 G5 E5 D5 C5 A4 D5 B4'.split(' ').map(midiSrc));
  });
  it('Mozart, Menuet K. 2 : main droite (sans le triolet de la mesure 7)', () => {
    const src = 'F5 A5 C5 C5 D5 F5 Bb4 Bb4 A4 C5 F4 E4 E4 F4 C4 E4 G4 G4 C4 F4 A4 A4';
    expect(premieresNotes('menuet-en-fa-mozart', 'mainDroite').slice(0, 22)).toEqual(src.split(' ').map(midiSrc));
  });
  it('Clementi, Sonatine op. 36 n° 1 : main droite, mesures 1-4', () => {
    const src = 'C5 E5 C5 G4 G4 C5 E5 C5 G4 G5 F5 E5 D5 C5 B4 C5 B4 C5 D5 C5 B4 A4 G4';
    expect(premieresNotes('sonatine-clementi', 'mainDroite').slice(0, 23)).toEqual(src.split(' ').map(midiSrc));
  });
  it('Haendel, Menuet II : main droite, mesures 1-8', () => {
    const src = 'F#5 G5 F#5 F#5 E5 F#5 C#5 D5 C#5 D5 E5 F#5 E5 F#5 E5 F#5 D5 E5 F#5 G5 F#5 E5 F#5 C#5 D5 E5 F#5 E5 D5';
    expect(premieresNotes('menuet-haendel', 'mainDroite').slice(0, 29)).toEqual(src.split(' ').map(midiSrc));
  });
  it('Schumann, Le gai laboureur : la mélodie de la main gauche', () => {
    const src = 'C3 F3 A3 C4 F3 Bb3 D4 F4 D4 C4 A3 Bb3 G3 C3 Bb3 A3 F3 C3 A3 E3 D3 C3 C3 G3 F3 E3 C3 G3 F3 E3 D3 E3 C3';
    expect(premieresNotes('gai-laboureur', 'mainGauche').slice(0, 33)).toEqual(src.split(' ').map(midiSrc));
  });
  it('Schumann, Chanson du chasseur : main droite', () => {
    const src = 'C4 F4 C4 F4 C4 F4 F4 C4 F4 A4 C5 F5 C5 D5 C5 A4 F4 G4 C4';
    expect(premieresNotes('chanson-du-chasseur', 'mainDroite').slice(0, 19)).toEqual(src.split(' ').map(midiSrc));
  });
  it('Satie, Gymnopédie n° 1 : mélodie et basses', () => {
    expect(premieresNotes('gymnopedie-1', 'mainDroite').slice(0, 10)).toEqual('F#5 A5 G5 F#5 C#5 B4 C#5 D5 A4 F#4'.split(' ').map(midiSrc));
    const m = morceauParId('gymnopedie-1')!;
    const basses = parseVoix(m.mainGauche, m.chiffrage).filter((e) => e.debut === 0).map((e) => pitchToMidi(e.notes[0]));
    expect(basses.slice(0, 4)).toEqual('G2 D2 G2 D2'.split(' ').map(midiSrc));
  });
  it('Bach, Prélude en do : main droite, mesures 1-8', () => {
    const src = ['G4 C5 E5', 'A4 D5 F5', 'G4 D5 F5', 'G4 C5 E5', 'A4 E5 A5', 'F#4 A4 D5', 'G4 D5 G5', 'E4 G4 C5'];
    const m = morceauParId('prelude-en-do-bach')!;
    const ev = parseVoix(m.mainDroite, m.chiffrage);
    src.forEach((trois, i) => {
      const notes = ev.filter((e) => e.mesure === i && e.notes.length).slice(0, 3).map((e) => pitchToMidi(e.notes[0]));
      expect({ mesure: i + 1, notes }).toEqual({ mesure: i + 1, notes: trois.split(' ').map(midiSrc) });
    });
  });
  it('Burgmüller, L’Arabesque : main droite, mesures 3-9', () => {
    const src = 'A4 B4 C5 B4 A4 A4 B4 C5 D5 E5 D5 E5 F5 G5 A5 A5 B5 C6 D6 E6 E5 E5 F5 D5 D5 D5 G5 D5 E5';
    expect(premieresNotes('arabesque-burgmuller', 'mainDroite').slice(0, 29)).toEqual(src.split(' ').map(midiSrc));
  });
});

describe('morceaux de décembre 2026 : identiques à leurs sources', () => {
  const egal = (id: string, main: 'mainDroite' | 'mainGauche', src: string, decalage = 0) => {
    const attendu = src.split(' ').map((n) => midiSrc(n) + decalage);
    expect(premieresNotes(id, main).slice(0, attendu.length)).toEqual(attendu);
  };
  // Widor (1883), fichiers MIDI du Projet Gutenberg n° 42711, en sol majeur : la réserve est transposée en do (−7 demi-tons)
  it('Sur le pont d’Avignon : refrain de Widor', () =>
    egal('sur-le-pont-d-avignon', 'mainDroite', 'G4 G4 G4 A4 A4 A4 B4 C5 D5 G4 F#4 G4 A4 D4 G4 G4 G4 A4 A4 A4 B4 C5 D5 G4 A4 F#4 G4', -7));
  it('J’ai du bon tabac : mélodie de Widor, en entier', () => {
    const a = 'G4 A4 B4 G4 A4 A4 B4 C5 C5 B4 B4 G4 A4 B4 G4 A4 A4 B4 C5 D5 G4';
    egal('j-ai-du-bon-tabac', 'mainDroite', `${a} D5 D5 C5 B4 A4 B4 C5 D5 A4 D4 D5 D5 C5 B4 A4 B4 C5 D5 A4 D4 ${a}`, -7);
    expect(premieresNotes('j-ai-du-bon-tabac', 'mainDroite')).toHaveLength(62);
  });
  it('Brahms, Berceuse : mélodie (Mutopia n° 481, en sol ; la réserve suit sa transposition en do)', () =>
    egal('berceuse-brahms', 'mainDroite', 'B4 B4 D5 B4 B4 D5 B4 D5 G5 F#5 E5 E5 D5 A4 B4 C5 A4 A4 B4 C5 A4 C5 F#5 E5 D5 F#5 G5 G4 G4 G5 E5 C5 D5 B4 G4 C5 D5 E5 B4 D5 G4 G4 G5 E5 C5 D5 B4 G4 C5 D5 C5 B4 A4 G4', -7));
  it('Sakura : les deux transcriptions ABC', () =>
    egal('sakura', 'mainDroite', 'A4 A4 B4 A4 A4 B4 A4 B4 C5 B4 A4 B4 A4 F4 E4 C4 E4 F4 E4 E4 C4 B3 A4 B4 C5 B4 A4 B4 A4 F4 E4 C4 E4 F4 E4 E4 C4 B3 A4 A4 B4 A4 A4 B4 E4 F4 B4 A4 F4 E4'));
  it('Greensleeves : soprano et basse (Mutopia n° 1247)', () => {
    egal('greensleeves', 'mainDroite', 'E4 G4 A4 B4 C5 B4 A4 F#4 D4 E4 F#4 G4 E4 E4 D#4 E4 F#4 B3 E4 G4 A4 B4 C5 B4 A4 F#4 D4 E4 F#4 G4 F#4 E4');
    egal('greensleeves', 'mainGauche', 'E3 E3 F#3 G3 G3 D3 D3 D3 D#3 E3 E3 C3 C3 B2 B2');
  });
  it('Petzold, Menuet en sol mineur : main droite (Mutopia n° 76)', () =>
    egal('menuet-en-sol-mineur', 'mainDroite', 'Bb5 A5 G5 A5 D5 D5 G5 G4 A4 Bb4 C5 D5 Eb5 F5 Eb5 D5 C5 D5 Eb5 D5 C5 Bb4 C5 D5 C5 Bb4 C5 A4 Bb5 A5'));
  it('Burgmüller, La Candeur : main droite (Mutopia n° 202)', () =>
    egal('la-candeur', 'mainDroite', 'G5 E5 D5 C5 G5 E5 D5 C5 C6 A5 G5 F5 C6 A5 G5 F5'));
  it('Mozart, K. 545 : main droite, mesures 1-5 (Mutopia n° 998)', () =>
    egal('sonate-facile-mozart', 'mainDroite', 'C5 E5 G5 B4 C5 D5 C5 A5 G5 C6 G5 F5 E5 F5 E5 A4 B4 C5'));
  it('Schumann, Mélodie : main droite, et reprise des 4 premières mesures (Mutopia n° 647)', () => {
    const debut = 'E5 D5 C5 B4 A4 C5 B4 D5 C5 G4 G5 F5 E5 C5 B4 A4 G4';
    egal('melodie-schumann', 'mainDroite', `${debut} ${debut} D5 C5 B4`);
  });
  it('Chopin, Prélude n° 7 : notes du haut (Mutopia n° 470)', () =>
    egal('prelude-7-chopin', 'mainDroite', 'E4 C#5 D5 B4 B4 B4 F#5 D#5 E5 A5 A5 A5 C#5 A#4 B4 D5 D5 D5 G#4 G#4'));
});
