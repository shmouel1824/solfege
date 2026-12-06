import { detecterTonalite, REGLES_FACILE, REGLES_TRES_FACILE, simplifier, type Regles } from './simplifier';
import { dureesMesures, parseVoix } from './notation';
import { morceauParId, RESERVE } from './reserve';
import { genererMelodie, REGLAGES_GENERATEUR } from './generateur';
import { measureBeats } from '../theory/duration';
import { pitchToMidi } from '../theory/pitch';
import type { Morceau } from './types';

const ZONE = { de: 55, a: 77 }; // Sol2–Fa4
const aucune: Regles = { transposer: false, mainGauche: false, accords: false, zone: false, pointes: false, doubles: false, repetees: false };
const md = (m: Morceau) => parseVoix(m.mainDroite, m.chiffrage, m.levee).filter((e) => e.notes.length);
const mg = (m: Morceau) => parseVoix(m.mainGauche, m.chiffrage, m.levee).filter((e) => e.notes.length);
const complet = (m: Morceau) => {
  for (const v of [m.mainDroite, m.mainGauche]) {
    dureesMesures(parseVoix(v, m.chiffrage, m.levee)).forEach((d, i) => expect(d).toBe(i === 0 && m.levee ? m.levee : measureBeats(m.chiffrage)));
  }
};

it('tonalité : Menuet en sol majeur, Lettre à Élise en la mineur, Ode en do majeur', () => {
  expect(detecterTonalite(morceauParId('menuet-en-sol')!)).toEqual({ tonique: 7, mode: 'majeur' });
  expect(detecterTonalite(morceauParId('lettre-a-elise')!)).toEqual({ tonique: 9, mode: 'mineur' });
  expect(detecterTonalite(morceauParId('ode-a-la-joie')!)).toEqual({ tonique: 0, mode: 'majeur' });
});

it.each([...RESERVE.map((m) => [m.id, m] as const), ...[3, 8, 21].map((g) => [`générée ${g}`, genererMelodie({ ...REGLAGES_GENERATEUR, tonalite: 'sol', rythmes: 'pointees' }, g)] as const)])(
  '%s : facile et très facile gardent des mesures complètes et le même nombre de mesures', (_id, m) => {
    for (const r of [REGLES_FACILE, REGLES_TRES_FACILE]) {
      const { morceau } = simplifier(m, r, ZONE);
      complet(morceau);
      expect(dureesMesures(parseVoix(morceau.mainDroite, m.chiffrage, m.levee)).length).toBe(dureesMesures(parseVoix(m.mainDroite, m.chiffrage, m.levee)).length);
    }
  },
);

it('sans règle : le morceau est inchangé', () => {
  const m = morceauParId('menuet-en-sol')!;
  const { morceau, appliquees } = simplifier(m, aucune, ZONE);
  expect(md(morceau).map((e) => e.notes.map(pitchToMidi))).toEqual(md(m).map((e) => e.notes.map(pitchToMidi)));
  expect(appliquees).toEqual([]);
});

it('transposer : le Menuet passe en do majeur, mêmes intervalles, plus aucun Fa♯', () => {
  const m = morceauParId('menuet-en-sol')!;
  const { morceau, appliquees } = simplifier(m, { ...aucune, transposer: true }, ZONE);
  const avant = md(m).map((e) => pitchToMidi(e.notes[0]));
  const apres = md(morceau).map((e) => pitchToMidi(e.notes[0]));
  const d = apres[0] - avant[0];
  expect(((d % 12) + 12) % 12).toBe(5); // sol → do (5 demi-tons plus haut ou 7 plus bas)
  expect(apres).toEqual(avant.map((x) => x + d));
  expect(morceau.mainDroite).not.toMatch(/♯|♭/);
  expect(appliquees.join(' ')).toMatch(/do majeur/);
});

it('main gauche : une basse par mesure (la plus grave du premier moment)', () => {
  const m = morceauParId('lettre-a-elise')!;
  const { morceau } = simplifier(m, { ...aucune, mainGauche: true }, ZONE);
  const g = mg(morceau);
  expect(g.map((e) => [e.mesure, pitchToMidi(e.notes[0])])).toEqual([[2, 45], [3, 40], [4, 45], [6, 45], [7, 40], [8, 45]]);
  expect(g.every((e) => e.debut === 0)).toBe(true);
});

it('notes répétées fusionnées et pointés redressés (Ode à la joie, mesure 4)', () => {
  const m = morceauParId('ode-a-la-joie')!;
  const { morceau } = simplifier(m, { ...aucune, pointes: true, repetees: true }, ZONE);
  const m4 = parseVoix(morceau.mainDroite, '4/4').filter((e) => e.mesure === 3);
  expect(m4.map((e) => [pitchToMidi(e.notes[0]), e.duree.figure, !!e.duree.pointee])).toEqual([[64, 'noire', false], [62, 'blanche', true]]);
});

it('doubles croches allégées : Lettre à Élise, mesure 1', () => {
  const m = morceauParId('lettre-a-elise')!;
  const { morceau } = simplifier(m, { ...aucune, doubles: true }, ZONE);
  const m1 = parseVoix(morceau.mainDroite, '3/8', 0.5).filter((e) => e.mesure === 1);
  expect(m1.map((e) => [pitchToMidi(e.notes[0]), e.duree.figure])).toEqual([[76, 'croche'], [76, 'croche'], [74, 'croche']]);
});

it('zone : les notes hors zone sont rapprochées d’une octave', () => {
  const m = morceauParId('menuet-en-sol')!; // monte jusqu'à Sol4 (79)
  const { morceau } = simplifier(m, { ...aucune, zone: true }, { de: 60, a: 74 });
  expect(Math.max(...md(morceau).map((e) => pitchToMidi(e.notes[0])))).toBeLessThanOrEqual(74);
  expect(Math.min(...md(morceau).map((e) => pitchToMidi(e.notes[0])))).toBeGreaterThanOrEqual(60);
});

it('accords de la main droite : la note du haut', () => {
  const m: Morceau = { ...morceauParId('au-clair-de-la-lune')!, mainDroite: 'Do3+Mi3+Sol3:r', mainGauche: 'Do2:r' };
  const { morceau } = simplifier(m, { ...aucune, accords: true }, ZONE);
  expect(md(morceau).map((e) => e.notes.map(pitchToMidi))).toEqual([[67]]);
});

it('identifiant et titre distincts ; liste de ce qui a été fait', () => {
  const m = morceauParId('lettre-a-elise')!;
  const f = simplifier(m, REGLES_FACILE, ZONE);
  const tf = simplifier(m, REGLES_TRES_FACILE, ZONE);
  expect(f.morceau.id).not.toBe(m.id);
  expect(tf.morceau.id).not.toBe(f.morceau.id);
  expect(tf.appliquees.length).toBeGreaterThan(f.appliquees.length);
});
