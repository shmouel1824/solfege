import { basseSeule, extraireMesures, nombreMesures, rentrerDansClavier } from './extraire';
import { morceauParId } from '../morceaux/reserve';
import { dureesMesures, parseVoix } from '../morceaux/notation';
import { pitchToMidi } from '../theory/pitch';

const md = (v: string, ch: Parameters<typeof parseVoix>[1], levee?: number) =>
  parseVoix(v, ch, levee).filter((e) => e.notes.length).map((e) => [e.mesure, pitchToMidi(e.notes[0])]);

it('Ode à la joie : mesures 5 à 8, mêmes notes, renumérotées', () => {
  const m = morceauParId('ode-a-la-joie')!;
  const x = extraireMesures(m, 5, 8, 'x');
  expect(nombreMesures(x)).toBe(4);
  const avant = md(m.mainDroite, '4/4').filter(([k]) => k >= 4 && k <= 7).map(([k, n]) => [k - 4, n]);
  expect(md(x.mainDroite, '4/4')).toEqual(avant);
  expect(x.id).toBe('x');
});

it('Lettre à Élise (avec levée) : de la levée à la mesure 2, puis mesures 3 à 4 sans levée', () => {
  const m = morceauParId('lettre-a-elise')!;
  const a = extraireMesures(m, 0, 2, 'a');
  expect(a.levee).toBe(0.5);
  expect(dureesMesures(parseVoix(a.mainDroite, '3/8', 0.5))).toEqual([0.5, 1.5, 1.5]);
  const b = extraireMesures(m, 3, 4, 'b');
  expect(b.levee).toBeUndefined();
  expect(dureesMesures(parseVoix(b.mainDroite, '3/8'))).toEqual([1.5, 1.5]);
  expect(dureesMesures(parseVoix(b.mainGauche, '3/8'))).toEqual([1.5, 1.5]);
});

it('au-delà de la fin : coupé à la dernière mesure ; passage vide : erreur', () => {
  const m = morceauParId('au-clair-de-la-lune')!;
  expect(nombreMesures(extraireMesures(m, 3, 999, 'z'))).toBe(nombreMesures(m) - 2);
  expect(() => extraireMesures(m, 999, 1000, 'z')).toThrow();
});

it('numérotation : l’extrait garde les numéros de mesure de la partition complète', () => {
  const m = morceauParId('ode-a-la-joie')!;
  const x = extraireMesures(m, 5, 8, 'x');
  expect(x.numeroPremiereMesure).toBe(5);
  expect(extraireMesures(x, 6, 7, 'y').numeroPremiereMesure).toBe(6); // extrait d'un extrait : numéros d'origine
});

it('basse seule : la note la plus grave de chaque accord de la main gauche', () => {
  const m = { ...morceauParId('au-clair-de-la-lune')!, mainGauche: 'Do2+Mi2+Sol2:b Sol1+Ré2:b' };
  const x = basseSeule({ ...m, mainDroite: 'Do3:r' });
  expect(parseVoix(x.mainGauche, '4/4').map((e) => e.notes.map(pitchToMidi))).toEqual([[48], [43]]);
});

it('clavier de 61 touches : les notes trop graves remontent d’une octave', () => {
  const m = { ...morceauParId('au-clair-de-la-lune')!, mainDroite: 'Do3:r', mainGauche: 'La0:b Si0+Mi2:b' };
  const { morceau, deplacees } = rentrerDansClavier(m, 36, 96);
  expect(parseVoix(morceau.mainGauche, '4/4').map((e) => e.notes.map(pitchToMidi))).toEqual([[45], [47, 52]]);
  expect(deplacees).toBe(2);
  expect(rentrerDansClavier(morceauParId('ode-a-la-joie')!, 36, 96).deplacees).toBe(0);
});
