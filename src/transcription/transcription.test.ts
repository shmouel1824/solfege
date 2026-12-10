import { Midi } from '@tonejs/midi';
import { analyserPulsation, estimerTempo, premierTemps, suivreTemps, tempsDepuisTapes, type NoteBrute } from './pulsation';
import { positionEnTemps, quantifier, tempoMedian } from './quantifier';
import { decouper, ajouterTranche } from './tranches';

/** Une petite pièce en 4/4 : basse grave sur chaque premier temps, mélodie en noires et croches, à `bpm`, avec un rubato optionnel. */
function piece(bpm: number, rubato = 0, mesures = 16): { notes: NoteBrute[]; attendu: [number, number][] } {
  const p = 60 / bpm;
  // temps (en noires) → secondes, avec un tempo qui ondule
  const t = (b: number) => { let s = 0; for (let x = 0; x < b; x += 0.25) s += (0.25 * p) * (1 + rubato * Math.sin((2 * Math.PI * x) / 12)); return s; };
  const notes: NoteBrute[] = []; const attendu: [number, number][] = [];
  const add = (b: number, d: number, midi: number, v = 80) => { notes.push({ debut: t(b) + 0.004, fin: t(b + d) - 0.02, midi, velocite: v }); attendu.push([b * 4, midi]); };
  const melodie = [71, 71, 71, 74, 74, 72, 71, 67];
  for (let m = 0; m < mesures; m++) {
    add(m * 4, 2, 43, 90); add(m * 4 + 2, 2, 50, 70);
    for (let k = 0; k < 4; k++) add(m * 4 + k, k === 3 ? 0.5 : 1, melodie[(m * 4 + k) % 8]);
    add(m * 4 + 3.5, 0.5, 72, 60);
  }
  return { notes, attendu };
}
const positions = (data: Uint8Array) => { const m = new Midi(data); return m.tracks.flatMap((tr) => tr.notes.map((n) => [Math.round((n.ticks / m.header.ppq) * 4), n.midi] as [number, number])).sort((a, b) => a[0] - b[0] || a[1] - b[1]); };
const regler = (notes: NoteBrute[], temps: number[], premier = 0) => ({ chiffrage: '4/4' as const, temps, premier, grille: 'dc' as const, separation: 60, velociteMin: 0, dureeMin: 0, exclues: new Set<number>() });

describe('pulsation', () => {
  it('tempo : retrouve 90 et 120, pas leur double (les croches)', () => {
    expect(Math.abs(estimerTempo(piece(90).notes) - 90)).toBeLessThanOrEqual(2);
    expect(Math.abs(estimerTempo(piece(120).notes) - 120)).toBeLessThanOrEqual(2);
  });
  it('suit les temps malgré un rubato de ±12 % ; le premier temps est sur la basse', () => {
    const { notes } = piece(90, 0.12);
    const temps = suivreTemps(notes, estimerTempo(notes));
    expect(temps.length).toBeGreaterThanOrEqual(64);
    expect(premierTemps(notes, temps, 4)).toBe(0);
  });
  it('mesure trouvée seule : 4/4 pour la pièce en 4/4, 3/4 pour une valse (basse sur 1, accords sur 2 et 3)', () => {
    expect(analyserPulsation(piece(90, 0.08).notes).chiffrage).toBe('4/4');
    const valse: NoteBrute[] = [];
    const basses = [43, 38, 45, 40];
    for (let m = 0; m < 24; m++) {
      const t0 = 0.3 + m * 1.5;
      valse.push({ debut: t0, fin: t0 + 1.4, midi: basses[m % 4], velocite: 70 });
      for (const k of [1, 2]) for (const h of [55, 59, 62]) valse.push({ debut: t0 + k * 0.5, fin: t0 + k * 0.5 + 0.4, midi: h, velocite: 75 });
      valse.push({ debut: t0, fin: t0 + 1, midi: 74 + (m % 3), velocite: 85 });
    }
    const r = analyserPulsation(valse);
    expect(r.chiffrage).toBe('3/4');
    expect(Math.abs(r.bpm - 120)).toBeLessThanOrEqual(3);
    expect(Math.abs(r.temps[r.premier] - 0.3)).toBeLessThan(0.02);
  });
  it('tapes : recalées sur l’attaque la plus proche', () => {
    const notes: NoteBrute[] = [{ debut: 1, fin: 1.5, midi: 60, velocite: 80 }, { debut: 2, fin: 2.5, midi: 62, velocite: 80 }];
    expect(tempsDepuisTapes([2.05, 0.97, 3.3], notes)).toEqual([1, 2, 3.3]);
  });
});

describe('quantification', () => {
  it('position en temps : interpolation entre les temps, prolongée aux deux bouts', () => {
    const temps = [1, 2, 4];
    expect(positionEnTemps(1.5, temps)).toBe(0.5);
    expect(positionEnTemps(3, temps)).toBe(1.5);
    expect(positionEnTemps(0, temps)).toBe(-1);
    expect(positionEnTemps(5, temps)).toBe(2.5);
    expect(tempoMedian([0, 0.5, 1, 1.5], '4/4')).toBe(120);
  });
  it('de bout en bout : un jeu avec rubato redevient une partition exacte', () => {
    const { notes, attendu } = piece(90, 0.12);
    const temps = suivreTemps(notes, estimerTempo(notes));
    const q = quantifier(notes, regler(notes, temps, premierTemps(notes, temps, 4)));
    expect(positions(q.data)).toEqual(attendu.sort((a, b) => a[0] - b[0] || a[1] - b[1]));
    expect(q.mesures).toBe(16);
    const m = new Midi(q.data);
    expect(m.tracks[0].notes.every((n) => n.midi >= 60)).toBe(true);
    expect(m.tracks[1].notes.every((n) => n.midi < 60)).toBe(true);
    expect(m.header.timeSignatures[0].timeSignature).toEqual([4, 4]);
  });
  it('durées : par défaut, une note prolongée par la pédale s’arrête à l’attaque suivante de la même main', () => {
    const temps = [0, 0.5, 1, 1.5, 2, 2.5, 3];
    const notes: NoteBrute[] = [
      { debut: 0, fin: 2.4, midi: 72, velocite: 80 }, { debut: 0.5, fin: 2.4, midi: 74, velocite: 80 }, { debut: 1, fin: 2.4, midi: 76, velocite: 80 },
      { debut: 0, fin: 2.4, midi: 48, velocite: 80 },
    ];
    const duree = (q: { data: Uint8Array }) => new Midi(q.data).tracks.flatMap((t) => t.notes.map((n) => [n.midi, n.durationTicks / 480]));
    expect(duree(quantifier(notes, regler(notes, temps)))).toEqual([[72, 1], [74, 1], [76, 2.75], [48, 4.75]]);
    expect(duree(quantifier(notes, { ...regler(notes, temps), durees: 'jouees' }))).toEqual([[72, 4.75], [74, 3.75], [76, 2.75], [48, 4.75]]);
  });
  it('tempo : des écarts qui sautent de 0,48 à 0,512 s (attaques au 1/30 s près) donnent 121, pas 117', () => {
    const temps = Array.from({ length: 40 }, (_, i) => i * 0.496 + (i % 2) * 0.016);
    expect(Math.round(tempoMedian(temps, '4/4'))).toBe(121);
  });
  it('filtres : notes faibles, courtes ou supprimées à la main ignorées', () => {
    const notes: NoteBrute[] = [
      { debut: 0, fin: 0.5, midi: 60, velocite: 80 }, { debut: 0.5, fin: 0.52, midi: 62, velocite: 80 },
      { debut: 1, fin: 1.5, midi: 64, velocite: 10 }, { debut: 1.5, fin: 2, midi: 65, velocite: 80 },
    ];
    const q = quantifier(notes, { ...regler(notes, [0, 0.5, 1, 1.5, 2]), velociteMin: 20, dureeMin: 0.05, exclues: new Set([3]) });
    expect(positions(q.data).map((x) => x[1])).toEqual([60]);
  });
  it('levée : des notes avant le premier temps ajoutent une mesure devant', () => {
    const notes: NoteBrute[] = [{ debut: 0, fin: 0.4, midi: 67, velocite: 80 }, { debut: 0.5, fin: 1, midi: 72, velocite: 80 }, { debut: 0.5, fin: 2.4, midi: 48, velocite: 80 }];
    const temps = [0, 0.5, 1, 1.5, 2, 2.5];
    const q = quantifier(notes, regler(notes, temps, 1));
    expect(positions(q.data)).toEqual([[12, 67], [16, 48], [16, 72]]);
  });
});

it('découpage en tranches de 10 s avec 1 s de marge ; chaque instant gardé une seule fois', () => {
  const s = decouper(45);
  expect(s.map((x) => [x.debut, x.fin, x.garderDe])).toEqual([[0, 22, 0], [18, 42, 20], [38, 45, 40]]);
  expect(s[2].garderA).toBe(Infinity);
});

it('une note à la frontière de deux tranches est gardée une seule fois, une note entendue par une seule tranche est gardée', () => {
  const [a, b] = decouper(45);
  const n = (debut: number, midi: number) => ({ debut, fin: debut + 0.5, midi, velocite: 70 });
  const toutes: ReturnType<typeof n>[] = [];
  ajouterTranche(toutes, a, [n(5, 60), n(19.95, 62), n(21, 64)]);
  ajouterTranche(toutes, b, [n(19, 59), n(19.98, 62), n(20.1, 67), n(30, 65)]);
  expect(toutes.map((x) => [x.debut, x.midi])).toEqual([[5, 60], [19.95, 62], [20.1, 67], [30, 65]]);
});

describe('cas limites', () => {
  it('très peu de notes : pas de plantage, des temps croissants', () => {
    const une: NoteBrute[] = [{ debut: 0.2, fin: 0.8, midi: 60, velocite: 80 }];
    const t1 = suivreTemps(une, 90);
    expect(t1.length).toBeGreaterThan(0);
    expect(t1.every((x, i) => i === 0 || x > t1[i - 1])).toBe(true);
    expect(analyserPulsation(une).chiffrage).toBe('4/4');
  });
});
