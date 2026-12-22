import { seededRng } from '../exercise/testRng';
import {
  ACCORDS, EXERCICES, GROUPES, NOMS_INTERVALLES, REGLAGES_DEFAUT, classe, corrigerNotes, etenduePiano, nomNote, nomsProposes,
  normaliserReglages, nouvelleQuestion, problemes, type ReglagesOreille,
} from './oreille';
import {
  ETAPES, SEUIL, TAILLE_FENETRE, avancerParcours, confusionsPrincipales, ecrireProgres, lireProgres, noterReponse, noterSeance,
  progresVide, reglagesParcours,
} from './progres';

const R = (p: Partial<ReglagesOreille>) => normaliserReglages({ ...REGLAGES_DEFAUT, ...p });

it('noms des notes : Do3 = 60, dièses et bémols usuels', () => {
  expect(nomNote(60)).toBe('Do3');
  expect(nomNote(66)).toBe('Fa♯3');
  expect(nomNote(70)).toBe('Si♭3');
  expect(nomNote(48)).toBe('Do2');
  expect(classe(73)).toBe(1);
});

it('réglages abîmés : valeurs ramenées dans les bornes', () => {
  const r = normaliserReglages({ notes: [60, 60, 200, 64], duree: 99, simultanees: 7 as 1, intervalles: [4], questions: 0, exercice: 'xx' as 'note', reecoutes: 9 });
  expect(r.notes).toEqual([60, 64]);
  expect(r.duree).toBe(3);
  expect(r.simultanees).toBe(1);
  expect(r.intervalles).toEqual(REGLAGES_DEFAUT.intervalles);
  expect(r.questions).toBe(1);
  expect(r.exercice).toBe('note');
  expect(r.reecoutes).toBe(5);
  expect(normaliserReglages(null)).toEqual(REGLAGES_DEFAUT);
});

it('problèmes signalés avant de commencer', () => {
  expect(problemes(R({ notes: [60] }))).toHaveLength(1);
  expect(problemes(R({ notes: [60, 72], simultanees: 2 }))[0]).toMatch(/2 notes/);
  expect(problemes(R({ notes: [60, 72], simultanees: 2, octaveExacte: true }))).toEqual([]);
  expect(problemes(REGLAGES_DEFAUT)).toEqual([]);
});

describe.each(EXERCICES.map((e) => e.id))('exercice %s', (exercice) => {
  it('les questions respectent les réglages', () => {
    const r = R({ exercice, notes: GROUPES.find((g) => g.id === 'gamme')!.notes, simultanees: 2, longueur: 4 });
    const rng = seededRng(3);
    let prec;
    for (let i = 0; i < 200; i++) {
      const q = nouvelleQuestion(r, rng, prec);
      expect(q.sons.length).toBeGreaterThan(0);
      expect(q.solution.length).toBeGreaterThan(3);
      for (const g of q.sons) for (const m of g) expect(m).toBeGreaterThanOrEqual(24);
      if (q.choix) { expect(q.bonne).toBeGreaterThanOrEqual(0); expect(q.bonne).toBeLessThan(q.choix.length); expect(new Set(q.choix).size).toBe(q.choix.length); }
      if (exercice === 'note') { expect(q.sons).toHaveLength(1); expect(q.sons[0]).toHaveLength(2); expect(new Set(q.sons[0].map(classe)).size).toBe(2); q.sons[0].forEach((m) => expect(r.notes).toContain(m)); }
      if (exercice === 'dictee') { expect(q.attendu).toHaveLength(4); q.attendu.forEach((m) => expect(r.notes).toContain(m)); }
      if (exercice === 'hauteur') { const [[a], [b]] = q.sons; expect(a).not.toBe(b); expect(q.bonne).toBe(a > b ? 0 : 1); }
      if (exercice === 'intervalle') { const ns = q.sons.flat(); expect(Math.abs(ns[1] - ns[0])).toBe(r.intervalles[q.bonne!]); expect(q.choix![q.bonne!]).toBe(NOMS_INTERVALLES[r.intervalles[q.bonne!]]); }
      if (exercice === 'accord') { const [f, ...autres] = q.sons[0]; expect(autres.map((m) => m - f)).toEqual(ACCORDS[r.accords[q.bonne!]].demiTons.slice(1)); }
      if (prec && i > 0) expect(JSON.stringify(q.sons) === JSON.stringify(prec.sons) && r.notes.length > 3).toBe(false);
      prec = q;
    }
  });
});

it('intervalles : sens montant, descendant, ensemble', () => {
  const rng = seededRng(5);
  const q1 = nouvelleQuestion(R({ exercice: 'intervalle', sens: 'montant' }), rng);
  expect(q1.sons).toHaveLength(2); expect(q1.sons[1][0]).toBeGreaterThan(q1.sons[0][0]);
  const q2 = nouvelleQuestion(R({ exercice: 'intervalle', sens: 'descendant' }), rng);
  expect(q2.sons[1][0]).toBeLessThan(q2.sons[0][0]);
  const q3 = nouvelleQuestion(R({ exercice: 'intervalle', sens: 'ensemble' }), rng);
  expect(q3.sons).toHaveLength(1); expect(q3.sons[0]).toHaveLength(2);
});

it('correction : octave exacte ou non, ordre libre pour les notes ensemble, ordre imposé pour la dictée', () => {
  const q = { exercice: 'note' as const, sons: [[60, 64]], attendu: [60, 64], solution: '' };
  expect(corrigerNotes(q, [64, 72], false)).toEqual({ juste: true, parNote: [true, true] });
  expect(corrigerNotes(q, [64, 72], true)).toEqual({ juste: false, parNote: [false, true] });
  expect(corrigerNotes(q, [64, 62], false).parNote).toEqual([false, true]);
  const d = { exercice: 'dictee' as const, sons: [[60], [62], [64]], attendu: [60, 62, 64], solution: '' };
  expect(corrigerNotes(d, [60, 62, 64], true).juste).toBe(true);
  expect(corrigerNotes(d, [62, 60, 64], true)).toEqual({ juste: false, parNote: [false, false, true] });
  expect(corrigerNotes(d, [60, 62], true).juste).toBe(false);
});

it('boutons de noms et étendue du piano', () => {
  expect(nomsProposes(R({ notes: [72, 60, 64, 67] }))).toEqual([0, 4, 7]);
  const [bas, haut] = etenduePiano(R({ notes: [60, 62, 64] }));
  expect(bas).toBe(60); expect(haut - bas).toBeGreaterThanOrEqual(23);
  const [b2, h2] = etenduePiano(R({ notes: [48, 72] }));
  expect(b2).toBeLessThanOrEqual(48); expect(h2).toBeGreaterThanOrEqual(72);
});

describe('progrès', () => {
  beforeEach(() => localStorage.clear());
  it('réussite par note, confusions, séances ; enregistrés sur l’appareil', () => {
    let p = progresVide();
    p = noterReponse(p, 'note', false, [[62, 64]]);
    p = noterReponse(p, 'note', false, [[62, 64]]);
    p = noterReponse(p, 'note', true, [[67, 67]]);
    p = noterSeance(p, 'note', 1, 3, undefined, new Date(2026, 11, 22));
    expect(p.parNote[2]).toEqual({ ok: 0, total: 2 });
    expect(p.parNote[7]).toEqual({ ok: 1, total: 1 });
    expect(p.parExercice.note).toEqual({ ok: 1, total: 3 });
    expect(confusionsPrincipales(p)[0]).toMatchObject({ texte: 'Ré pris pour Mi', fois: 2 });
    ecrireProgres(p);
    expect(lireProgres()).toEqual(p);
    localStorage.setItem('solfege.oreille.progres', '{abîmé');
    expect(lireProgres()).toEqual(progresVide());
  });
  it('parcours : on monte d’une étape après 20 réponses à 85 % au moins', () => {
    expect(ETAPES[0].notes).toEqual([60, 67]);
    expect(ETAPES.every((e, i) => i === 0 || e.notes.length > ETAPES[i - 1].notes.length)).toBe(true);
    let p = progresVide();
    let monte = false;
    for (let i = 0; i < TAILLE_FENETRE; i++) ({ progres: p, monte } = avancerParcours(p, i % 10 !== 0));
    expect(18 / 20).toBeGreaterThanOrEqual(SEUIL);
    expect(monte).toBe(true);
    expect(p.parcours).toEqual({ etape: 1, recents: [] });
    for (let i = 0; i < TAILLE_FENETRE; i++) ({ progres: p, monte } = avancerParcours(p, i % 4 !== 0));
    expect(p.parcours.etape).toBe(1);
    const r = reglagesParcours(1, { reponse: 'noms', duree: 1 });
    expect(r).toMatchObject({ exercice: 'note', notes: [60, 64, 67], reference: 'chaque', reponse: 'noms' });
  });
});
