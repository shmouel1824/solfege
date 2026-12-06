import { genererMelodie, REGLAGES_GENERATEUR, type ReglagesGenerateur } from './generateur';
import { dureesMesures, parseVoix } from './notation';
import { measureBeats } from '../theory/duration';
import { pitchToMidi } from '../theory/pitch';

const r = (o: Partial<ReglagesGenerateur> = {}): ReglagesGenerateur => ({ ...REGLAGES_GENERATEUR, ...o });
const notes = (t: string, ch: ReglagesGenerateur['chiffrage']) => parseVoix(t, ch).flatMap((e) => e.notes.map(pitchToMidi));

const COMBOS: ReglagesGenerateur[] = [];
for (const tonalite of ['do', 'sol', 'fa'] as const)
  for (const chiffrage of ['2/4', '3/4', '4/4'] as const)
    for (const rythmes of ['simples', 'croches', 'pointees'] as const)
      for (const intervalles of ['voisines', 'tierces', 'quintes'] as const)
        COMBOS.push(r({ tonalite, chiffrage, rythmes, intervalles }));

describe('toutes les combinaisons, plusieurs graines', () => {
  it.each(COMBOS.map((c, i) => [i, c] as const))('combinaison %i : mesures complètes, zone, gamme, fin sur la tonique', (_i, c) => {
    for (const graine of [1, 7, 42, 2026, 99999]) {
      const m = genererMelodie(c, graine);
      for (const voix of [m.mainDroite, m.mainGauche]) {
        const d = dureesMesures(parseVoix(voix, c.chiffrage));
        expect(d).toHaveLength(c.mesures);
        d.forEach((x) => expect(x).toBe(measureBeats(c.chiffrage)));
      }
      const md = notes(m.mainDroite, c.chiffrage);
      expect(Math.min(...md)).toBeGreaterThanOrEqual(c.de);
      expect(Math.max(...md)).toBeLessThanOrEqual(c.a);
      const gamme = { do: [0, 2, 4, 5, 7, 9, 11], sol: [0, 2, 4, 6, 7, 9, 11], fa: [0, 2, 4, 5, 7, 9, 10] }[c.tonalite];
      expect(md.every((x) => gamme.includes(x % 12))).toBe(true);
      const tonique = { do: 0, sol: 7, fa: 5 }[c.tonalite];
      expect(md.at(-1)! % 12).toBe(tonique);
      // la note d'avant est voisine de la tonique
      expect(Math.abs(md.at(-1)! - md.at(-2)!)).toBeLessThanOrEqual(2);
    }
  });
});

it('intervalles : « notes voisines » ne saute jamais plus d’un degré', () => {
  for (const graine of [3, 5, 8, 13, 21]) {
    const md = notes(genererMelodie(r({ intervalles: 'voisines' }), graine).mainDroite, '4/4');
    for (let i = 1; i < md.length; i++) expect(Math.abs(md[i] - md[i - 1])).toBeLessThanOrEqual(2);
  }
});

it('même graine, mêmes réglages : même mélodie ; autre graine : autre mélodie', () => {
  expect(genererMelodie(r(), 5).mainDroite).toBe(genererMelodie(r(), 5).mainDroite);
  expect(genererMelodie(r(), 5).mainDroite).not.toBe(genererMelodie(r(), 6).mainDroite);
});

it('rythmes « simples » : seulement des noires, blanches et rondes', () => {
  const m = genererMelodie(r({ rythmes: 'simples' }), 11);
  const ev = parseVoix(m.mainDroite, '4/4');
  expect(ev.every((e) => ['noire', 'blanche', 'ronde'].includes(e.duree.figure) && !e.duree.pointee)).toBe(true);
  expect(m.niveau).toBe(1);
  expect(genererMelodie(r({ rythmes: 'croches' }), 11).niveau).toBe(2);
});

it('zone trop étroite ou sans tonique : erreur claire', () => {
  expect(() => genererMelodie(r({ de: 62, a: 64 }), 1)).toThrow(/zone/i);
  expect(() => genererMelodie(r({ tonalite: 'sol', de: 60, a: 66 }), 1)).toThrow(/zone/i); // pas de Sol dedans
});

it('métadonnées : titre, compositeur, source', () => {
  const m = genererMelodie(r(), 77);
  expect(m.id).toMatch(/^exercice-/);
  expect(m.titre).toMatch(/77/);
  expect(m.compositeur).toMatch(/générateur/i);
});
