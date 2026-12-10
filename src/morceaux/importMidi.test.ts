import { Midi } from '@tonejs/midi';
import { analyserMidi, convertirMidi, decomposer, toniqueProbable } from './importMidi';
import { dureesMesures, parseVoix } from './notation';
import { measureBeats } from '../theory/duration';
import { pitchToMidi } from '../theory/pitch';

const PPQ = 480;
/** Fabrique un fichier MIDI : pistes de [midi, début en noires, durée en noires]. */
function fichier(pistes: [number, number, number][][], o: { sig?: [number, number]; bpm?: number; noms?: string[] } = {}): Uint8Array {
  const m = new Midi();
  if (o.sig) m.header.timeSignatures.push({ ticks: 0, timeSignature: o.sig });
  if (o.bpm) m.header.setTempo(o.bpm);
  pistes.forEach((notes, i) => {
    const t = m.addTrack();
    t.name = o.noms?.[i] ?? `Piste ${i + 1}`;
    for (const [midi, debut, duree] of notes) t.addNote({ midi, ticks: debut * PPQ, durationTicks: duree * PPQ });
  });
  return m.toArray();
}
const notes = (voix: string, ch: Parameters<typeof parseVoix>[1]) => parseVoix(voix, ch).filter((e) => e.notes.length).map((e) => e.notes.map(pitchToMidi));

it('décompose une durée (en doubles croches) en figures liées', () => {
  expect(decomposer(16)).toEqual(['r']);
  expect(decomposer(12)).toEqual(['b.']);
  expect(decomposer(10)).toEqual(['b', 'c']);
  expect(decomposer(5)).toEqual(['n', 'dc']);
  expect(decomposer(7)).toEqual(['n.', 'dc']);
});

it('analyse : pistes, tempo, mesure', () => {
  const a = analyserMidi(fichier([[[60, 0, 1], [64, 1, 1]], [[48, 0, 2]]], { sig: [3, 4], bpm: 100, noms: ['Main droite', 'Main gauche'] }));
  expect(a.pistes.map((p) => [p.nom, p.notes])).toEqual([['Main droite', 2], ['Main gauche', 1]]);
  expect(a.chiffrage).toBe('3/4');
  expect(Math.round(a.tempo)).toBe(100);
});

it('deux pistes : main droite et main gauche, mesures complètes', () => {
  const data = fichier([
    [[60, 0, 1], [62, 1, 1], [64, 2, 2], [65, 4, 4]],
    [[48, 0, 4], [43, 4, 4]],
  ]);
  const { morceau } = convertirMidi(data, { droite: 0, gauche: 1, grille: 'dc', titre: 'Essai', nomFichier: 'essai.mid' });
  expect(notes(morceau.mainDroite, '4/4')).toEqual([[60], [62], [64], [65]]);
  expect(notes(morceau.mainGauche, '4/4')).toEqual([[48], [43]]);
  for (const v of [morceau.mainDroite, morceau.mainGauche]) {
    expect(dureesMesures(parseVoix(v, '4/4'))).toEqual([4, 4]);
  }
  expect(morceau.titre).toBe('Essai');
  expect(morceau.source).toMatch(/essai\.mid/);
});

it('une seule piste séparée à Do3 ; accords gardés', () => {
  const data = fichier([[[60, 0, 2], [64, 0, 2], [48, 0, 4], [67, 2, 2]]]);
  const { morceau } = convertirMidi(data, { droite: 0, gauche: 'separer', grille: 'dc' });
  expect(notes(morceau.mainDroite, '4/4')).toEqual([[60, 64], [67]]);
  expect(notes(morceau.mainGauche, '4/4')).toEqual([[48]]);
});

it('note qui traverse la barre de mesure : liée', () => {
  const data = fichier([[[60, 3, 2], [62, 5, 3]]], { sig: [4, 4] });
  const { morceau } = convertirMidi(data, { droite: 0, gauche: null, grille: 'dc' });
  const ev = parseVoix(morceau.mainDroite, '4/4');
  expect(dureesMesures(ev)).toEqual([4, 4]);
  const do3 = ev.filter((e) => e.notes.length && pitchToMidi(e.notes[0]) === 60);
  expect(do3).toHaveLength(2);
  expect(do3[0].lie).toBe(true);
  expect(morceau.mainGauche).toMatch(/^-:/); // pas de main gauche : silences
});

it('notes un peu décalées : arrondies à la grille', () => {
  const data = fichier([[[60, 0.02, 0.97], [62, 1.01, 0.5], [64, 1.49, 0.52]]]);
  const { morceau } = convertirMidi(data, { droite: 0, gauche: null, grille: 'c' });
  const ev = parseVoix(morceau.mainDroite, '4/4').filter((e) => e.notes.length);
  expect(ev.map((e) => [pitchToMidi(e.notes[0]), e.temps])).toEqual([[60, 0], [62, 1], [64, 1.5]]);
});

it('mesure non gérée : 4/4 avec un avertissement ; tempo et mesure repris', () => {
  const r = convertirMidi(fichier([[[60, 0, 1]]], { sig: [5, 4], bpm: 72 }), { droite: 0, gauche: null, grille: 'dc' });
  expect(r.morceau.chiffrage).toBe('4/4');
  expect(r.avertissements.join(' ')).toMatch(/5\/4/);
  expect(r.morceau.tempo).toBe(72);
  const ok = convertirMidi(fichier([[[60, 0, 1.5]]], { sig: [3, 8] }), { droite: 0, gauche: null, grille: 'dc' });
  expect(ok.morceau.chiffrage).toBe('3/8');
  expect(dureesMesures(parseVoix(ok.morceau.mainDroite, '3/8'))).toEqual([measureBeats('3/8')]);
});

it('fichier invalide ou vide : erreur claire', () => {
  expect(() => analyserMidi(new Uint8Array([1, 2, 3]))).toThrow(/fichier midi/i);
  expect(() => convertirMidi(fichier([[]]), { droite: 0, gauche: null, grille: 'dc' })).toThrow(/aucune note/i);
});

it('plusieurs pistes réunies pour la main droite (ex. une piste « 8va »)', () => {
  const data = fichier([[[48, 0, 4]], [[60, 0, 1], [64, 2, 1]], [[84, 1, 1]]]);
  const { morceau } = convertirMidi(data, { droite: [1, 2], gauche: 0, grille: 'c' });
  expect(notes(morceau.mainDroite, '4/4')).toEqual([[60], [84], [64]]);
  expect(notes(morceau.mainGauche, '4/4')).toEqual([[48]]);
});

it('mélodie seule : la voix du dessus, même quand une voix intérieure bouge sous une note tenue', () => {
  // Si4 tenue 4 temps ; dessous : Sol4 au temps 1 (accord), puis Mi4 au temps 3 (voix intérieure) ; Do5 au temps 4
  const data = fichier([[[67, 0, 2], [71, 0, 4], [64, 2, 1], [72, 4, 1]]]);
  const { morceau } = convertirMidi(data, { droite: 0, gauche: null, grille: 'c', melodie: true });
  expect(notes(morceau.mainDroite, '4/4')).toEqual([[71], [72]]);
});

it('combler : un jeu détaché ne laisse pas de petits silences', () => {
  // noires jouées un peu courtes (0,8 temps) : à la double croche, chacune laisserait un silence
  const data = fichier([[[60, 0, 0.8], [62, 1, 0.8], [64, 2, 0.8], [65, 3, 0.8]]]);
  const sans = convertirMidi(data, { droite: 0, gauche: null, grille: 'dc' }).morceau;
  const avec = convertirMidi(data, { droite: 0, gauche: null, grille: 'dc', combler: 1 }).morceau;
  expect(sans.mainDroite).toContain('-:');
  expect(avec.mainDroite).not.toContain('-:');
  expect(notes(avec.mainDroite, '4/4')).toEqual([[60], [62], [64], [65]]);
});

it('mélodie seule : une note brève suivie d’une note plus grave n’efface pas cette note', () => {
  const data = fichier([[[76, 0, 0.5], [72, 0.5, 0.5], [69, 1, 1]]]);
  const { morceau } = convertirMidi(data, { droite: 0, gauche: null, grille: 'dc', melodie: true, combler: 1 });
  expect(notes(morceau.mainDroite, '4/4')).toEqual([[76], [72], [69]]);
});

describe('altérations : bémols ou dièses quand le fichier n’a pas d’armure', () => {
  const gamme = (t: number, mode: number[] = [0, 2, 4, 5, 7, 9, 11]) => mode.map((d) => ({ midi: 60 + ((t + d) % 12), duree: 1 }));
  it('la gamme la plus probable', () => {
    expect(toniqueProbable(gamme(5))).toBe(5); // fa majeur
    expect(toniqueProbable(gamme(7))).toBe(7); // sol majeur
    expect(toniqueProbable(gamme(9, [0, 2, 3, 5, 7, 8, 10]))).toBe(0); // la mineur → do majeur (même armure)
    expect(toniqueProbable([])).toBe(0);
  });
  it('fa majeur sans armure : Si♭ et non La♯', () => {
    const data = fichier([[[65, 0, 1], [69, 1, 1], [70, 2, 1], [72, 3, 1], [70, 4, 1], [69, 5, 1], [67, 6, 1], [65, 7, 1]]], { sig: [4, 4] });
    expect(analyserMidi(data).bemols).toBe(true);
    const { morceau } = convertirMidi(data, { droite: 0, gauche: null, grille: 'dc' });
    expect(morceau.mainDroite).toMatch(/Si♭3/);
    expect(morceau.mainDroite).not.toMatch(/La♯|La#/);
  });
  it('sol majeur sans armure : Fa♯', () => {
    const data = fichier([[[67, 0, 1], [71, 1, 1], [74, 2, 1], [66, 3, 1], [67, 4, 2]]], { sig: [4, 4] });
    expect(analyserMidi(data).bemols).toBe(false);
  });
});

it('« couper » : une note allongée par la pédale s’arrête à la note suivante, et la mélodie réapparaît', () => {
  // accords Do–Mi–Sol avec, en haut, Do4 tenu (pédale) pendant que la mélodie descend Si♭3, La3
  const data = fichier([[[72, 0, 4], [64, 0, 1.5], [67, 0, 1.5], [70, 1.5, 0.5], [69, 2, 2], [65, 2, 2]]], { sig: [4, 4] });
  const sans = convertirMidi(data, { droite: 0, gauche: null, grille: 'dc', melodie: true }).morceau;
  const avec = convertirMidi(data, { droite: 0, gauche: null, grille: 'dc', melodie: true, couper: true }).morceau;
  expect(notes(sans.mainDroite, '4/4')).toEqual([[72]]);
  expect(notes(avec.mainDroite, '4/4')).toEqual([[72], [70], [69]]);
});
