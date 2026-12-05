import { createSession, sessionReducer, isCorrect, summarize, effectiveSpeed, MISS_X, WAIT_X, type SessionState } from './session';
import { DEFAULT_SETTINGS, type ReadingSettings } from './settings';
import { pitchToMidi } from '../theory/pitch';
import { seededRng } from './testRng';

const start = (s: Partial<ReadingSettings> = {}) =>
  sessionReducer(createSession({ ...DEFAULT_SETTINGS, ...s }, seededRng(7)), { type: 'start', now: 0 });
const target = (st: SessionState) => st.notes.find((n) => n.id === st.targetId)!;
const targetMidi = (st: SessionState) => pitchToMidi(target(st).pitch);

describe('isCorrect', () => {
  it('octave exacte exigée', () => expect(isCorrect({ letter: 0, alter: 0, octave: 3 }, 72, true)).toBe(false));
  it('nom seul accepté', () => expect(isCorrect({ letter: 0, alter: 0, octave: 3 }, 72, false)).toBe(true));
  it('enharmonie : Si♯2 = touche Do3', () => expect(isCorrect({ letter: 6, alter: 1, octave: 2 }, 60, true)).toBe(true));
});

describe('mode statique', () => {
  it('bonne réponse : compte et passe à la note suivante', () => {
    let st = start();
    const first = st.targetId;
    st = sessionReducer(st, { type: 'answer', midi: targetMidi(st), now: 500 });
    expect(st.correct).toBe(1);
    expect(st.targetId).not.toBe(first);
    expect(st.lastFeedback?.kind).toBe('ok');
  });
  it('mauvaise réponse : erreur, même cible, bonne touche indiquée', () => {
    let st = start();
    const first = st.targetId;
    const expected = targetMidi(st);
    st = sessionReducer(st, { type: 'answer', midi: expected + 1, now: 500 });
    expect(st.wrong).toBe(1);
    expect(st.targetId).toBe(first);
    expect(st.lastFeedback).toMatchObject({ kind: 'err', midi: expected + 1, expected });
  });
  it('termine après noteCount bonnes réponses', () => {
    let st = start({ noteCount: 5 });
    for (let i = 0; i < 5; i++) st = sessionReducer(st, { type: 'answer', midi: targetMidi(st), now: 100 * (i + 1) });
    expect(st.finished).toBe(true);
    expect(st.correct).toBe(5);
  });
});

describe('mode flash', () => {
  it('la note se cache après flashMs mais reste la cible', () => {
    let st = start({ mode: 'flash', flashMs: 500 });
    const id = st.targetId;
    st = sessionReducer(st, { type: 'tick', now: 501, viewWidth: 800 });
    expect(target(st).shownUntil).toBeLessThan(st.elapsedMs);
    expect(st.targetId).toBe(id);
  });
});

describe('mode défilant', () => {
  it('une note non jouée sortie à gauche est manquée', () => {
    let st = start({ mode: 'defilant', speed: 60 });
    for (let t = 16; t <= 14000; t += 16) st = sessionReducer(st, { type: 'tick', now: t, viewWidth: 800 });
    expect(st.missed).toBeGreaterThanOrEqual(1);
  });
  it('les notes avancent vers la gauche', () => {
    let st = start({ mode: 'defilant', speed: 60 });
    st = sessionReducer(st, { type: 'tick', now: 0, viewWidth: 800 });
    const x0 = target(st).x;
    st = sessionReducer(st, { type: 'tick', now: 1000, viewWidth: 800 });
    expect(target(st).x).toBeCloseTo(x0 - 60);
  });
  it('fait apparaître de nouvelles notes', () => {
    let st = start({ mode: 'defilant', speed: 60 });
    for (let t = 16; t <= 6000; t += 16) st = sessionReducer(st, { type: 'tick', now: t, viewWidth: 800 });
    expect(st.notes.length).toBeGreaterThan(1);
  });
});

describe('pause', () => {
  it('rien n’est manqué et le temps ne compte pas pendant la pause', () => {
    let st = start({ mode: 'defilant', speed: 60 });
    st = sessionReducer(st, { type: 'tick', now: 1000, viewWidth: 800 });
    st = sessionReducer(st, { type: 'pause', now: 1000 });
    st = sessionReducer(st, { type: 'tick', now: 60000, viewWidth: 800 });
    st = sessionReducer(st, { type: 'resume', now: 60000 });
    st = sessionReducer(st, { type: 'tick', now: 60016, viewWidth: 800 });
    expect(st.missed).toBe(0);
    expect(st.elapsedMs).toBeCloseTo(1016);
  });
  it('une réponse en pause ou après la fin ne change rien', () => {
    let st = start();
    st = sessionReducer(st, { type: 'pause', now: 10 });
    const after = sessionReducer(st, { type: 'answer', midi: targetMidi(st), now: 20 });
    expect(after).toBe(st);
  });
});

it('summarize', () => {
  let st = start({ noteCount: 5 });
  const firstExpected = targetMidi(st);
  st = sessionReducer(st, { type: 'answer', midi: firstExpected + 1, now: 100 });
  for (let i = 0; i < 5; i++) st = sessionReducer(st, { type: 'answer', midi: targetMidi(st), now: 200 * (i + 1) });
  const sum = summarize(st, 2000);
  expect(sum.correct).toBe(5);
  expect(sum.wrong).toBe(1);
  expect(sum.accuracy).toBeCloseTo(5 / 6);
  const first = sum.perNote.find((p) => p.midi === firstExpected)!;
  expect(first.err).toBeGreaterThanOrEqual(1);
  expect(sum.avgReactionMs).toBeGreaterThan(0);
});

it('défilant : une note manquée disparaît vite pour ne pas couvrir la clé', () => {
  let st = sessionReducer(createSession({ ...DEFAULT_SETTINGS, mode: 'defilant', speed: 60 }, seededRng(7)), { type: 'start', now: 0 });
  let t = 0;
  while (st.missed === 0) { t += 16; st = sessionReducer(st, { type: 'tick', now: t, viewWidth: 800 }); }
  for (let i = 0; i < 40; i++) { t += 16; st = sessionReducer(st, { type: 'tick', now: t, viewWidth: 800 }); } // ~38 px plus loin
  expect(st.notes.some((n) => n.status === 'missed')).toBe(false);
});

it('la première note est centrée selon la largeur donnée au démarrage', () => {
  const st = sessionReducer(createSession(DEFAULT_SETTINGS, seededRng(7)), { type: 'start', now: 0, viewWidth: 440 });
  expect(st.notes[0].x).toBe(220);
});

describe('ajuster les réglages en cours de séance', () => {
  const play = (st: SessionState, n: number) => {
    for (let i = 0; i < n; i++) st = sessionReducer(st, { type: 'answer', midi: targetMidi(st), now: 100 * (i + 1) });
    return st;
  };
  it('la séance continue sans perdre les compteurs', () => {
    let st = play(start({ noteCount: 20 }), 3);
    st = sessionReducer(st, { type: 'adjust', patch: { noteCount: 30, speed: 120, flashMs: 500 } });
    expect(st.correct).toBe(3);
    expect(st.settings.noteCount).toBe(30);
    expect(st.settings.speed).toBe(120);
    expect(st.finished).toBe(false);
    expect(st.adjusted).toBe(true);
  });
  it('options d’affichage : pas marquée « ajustée »', () => {
    const st = sessionReducer(start(), { type: 'adjust', patch: { timer: false, showKeyLabels: true, pianoOctaves: 3 } });
    expect(st.adjusted).toBe(false);
    expect(st.settings.pianoOctaves).toBe(3);
  });
  it('même valeur : pas marquée « ajustée »', () => {
    const st = sessionReducer(start({ noteCount: 20 }), { type: 'adjust', patch: { noteCount: 20 } });
    expect(st.adjusted).toBe(false);
  });
  it('nombre de notes : jamais sous les notes déjà apparues, fin dès qu’il est atteint', () => {
    let st = play(start({ noteCount: 20 }), 6); // 7 notes apparues (6 jouées + la cible)
    st = sessionReducer(st, { type: 'adjust', patch: { noteCount: 5 } });
    expect(st.settings.noteCount).toBe(7);
    st = play(st, 1);
    expect(st.finished).toBe(true);
  });
  it('ignore les réglages de contenu', () => {
    const st = sessionReducer(start(), { type: 'adjust', patch: { low: 40, layout: 'fa' } });
    expect(st.settings.low).toBe(DEFAULT_SETTINGS.low);
    expect(st.settings.layout).toBe(DEFAULT_SETTINGS.layout);
  });
  it('summarize transmet « adjusted »', () => {
    const st = sessionReducer(start(), { type: 'adjust', patch: { flashMs: 400 } });
    expect(summarize(st, 0).adjusted).toBe(true);
  });
});

it('ajuster avant « Démarrer » : pas marquée « ajustée »', () => {
  const st = sessionReducer(createSession({ ...DEFAULT_SETTINGS }, seededRng(7)), { type: 'adjust', patch: { speed: 150 } });
  expect(st.settings.speed).toBe(150);
  expect(st.adjusted).toBe(false);
});

describe('« Montre-moi la note » (flash)', () => {
  const hidden = () => sessionReducer(start({ mode: 'flash', flashMs: 500 }), { type: 'tick', now: 600, viewWidth: 800 });
  it('réaffiche la note pendant la durée du flash et compte une erreur', () => {
    let st = hidden();
    st = sessionReducer(st, { type: 'reveal', now: 700 });
    expect(target(st).shownUntil).toBeGreaterThan(st.elapsedMs);
    expect(target(st).shownUntil! - st.elapsedMs).toBeLessThanOrEqual(500);
    expect(st.wrong).toBe(1);
    expect(st.hints).toBe(1);
    expect(target(st).errors).toBe(1);
  });
  it('répétable, une erreur à chaque fois', () => {
    let st = hidden();
    st = sessionReducer(st, { type: 'reveal', now: 700 });
    st = sessionReducer(st, { type: 'tick', now: 1300, viewWidth: 800 });
    st = sessionReducer(st, { type: 'reveal', now: 1400 });
    expect(st.wrong).toBe(2);
    expect(st.hints).toBe(2);
  });
  it('sans effet si la note est encore visible, hors flash ou en pause', () => {
    const visible = start({ mode: 'flash', flashMs: 5000 });
    expect(sessionReducer(visible, { type: 'reveal', now: 100 }).wrong).toBe(0);
    expect(sessionReducer(start(), { type: 'reveal', now: 100 }).wrong).toBe(0);
    const paused = sessionReducer(hidden(), { type: 'pause', now: 650 });
    expect(sessionReducer(paused, { type: 'reveal', now: 700 }).wrong).toBe(0);
  });
  it('summarize : aides et erreur sur la note', () => {
    const st = sessionReducer(hidden(), { type: 'reveal', now: 700 });
    const sum = summarize(st, 0);
    expect(sum.hints).toBe(1);
    expect(sum.accuracy).toBe(0);
    expect(sum.perNote.find((p) => p.midi === targetMidi(st))?.err).toBe(1);
  });
});

describe('défilant : attendre ma note', () => {
  const run = (st: SessionState, until: number, from = 16) => {
    for (let t = from; t <= until; t += 16) st = sessionReducer(st, { type: 'tick', now: t, viewWidth: 800 });
    return st;
  };
  it('aucune note manquée : la cible s’arrête avant la zone manquée', () => {
    const st = run(start({ mode: 'defilant', speed: 120, waitForNote: true }), 30000);
    expect(st.missed).toBe(0);
    expect(target(st).x).toBeGreaterThan(MISS_X);
    expect(target(st).x).toBeLessThanOrEqual(WAIT_X + 1);
  });
  it('ralentit avant de s’arrêter', () => {
    let st = start({ mode: 'defilant', speed: 120, waitForNote: true });
    st = run(st, 4500); // cible encore loin
    const far = target(st).x; st = run(st, 4516, 4516); const farStep = far - target(st).x;
    while (target(st).x > WAIT_X + 40) st = sessionReducer(st, { type: 'tick', now: st.lastTickAt + 16, viewWidth: 800 });
    const near = target(st).x; st = sessionReducer(st, { type: 'tick', now: st.lastTickAt + 16, viewWidth: 800 });
    expect(near - target(st).x).toBeLessThan(farStep);
  });
  it('repart quand la note est jouée', () => {
    let st = run(start({ mode: 'defilant', speed: 120, waitForNote: true }), 30000);
    const before = st.history.length + st.notes.length;
    st = sessionReducer(st, { type: 'answer', midi: targetMidi(st), now: 30010 });
    st = run(st, 33000, 30026);
    expect(st.correct).toBe(1);
    expect(st.spawned).toBeGreaterThan(before);
  });
});

describe('défilant : vitesse adaptative', () => {
  it('baisse après une erreur, reste dans les bornes', () => {
    let st = start({ mode: 'defilant', speed: 100, adaptiveSpeed: true });
    st = sessionReducer(st, { type: 'tick', now: 16, viewWidth: 800 });
    for (let i = 0; i < 30; i++) st = sessionReducer(st, { type: 'answer', midi: targetMidi(st) + 1, now: 20 + i });
    expect(st.speedFactor).toBeCloseTo(0.5);
    expect(effectiveSpeed(st)).toBe(50);
  });
  it('monte après une note jouée tôt', () => {
    let st = start({ mode: 'defilant', speed: 100, adaptiveSpeed: true });
    st = sessionReducer(st, { type: 'tick', now: 16, viewWidth: 800 });
    st = sessionReducer(st, { type: 'answer', midi: targetMidi(st), now: 20 });
    expect(st.speedFactor).toBeGreaterThan(1);
  });
  it('baisse après une note manquée', () => {
    let st = start({ mode: 'defilant', speed: 100, adaptiveSpeed: true });
    for (let t = 16; t <= 12000 && st.missed === 0; t += 16) st = sessionReducer(st, { type: 'tick', now: t, viewWidth: 800 });
    expect(st.speedFactor).toBeLessThan(1);
  });
  it('désactivée : facteur 1', () => {
    let st = start({ mode: 'defilant', speed: 100 });
    st = sessionReducer(st, { type: 'tick', now: 16, viewWidth: 800 });
    st = sessionReducer(st, { type: 'answer', midi: targetMidi(st) + 1, now: 20 });
    expect(st.speedFactor).toBe(1);
  });
});

it('attendre / adaptatif changés en cours de séance : « ajustée »', () => {
  const st = sessionReducer(start({ mode: 'defilant' }), { type: 'adjust', patch: { waitForNote: true } });
  expect(st.settings.waitForNote).toBe(true);
  expect(st.adjusted).toBe(true);
  const st2 = sessionReducer(start({ mode: 'defilant' }), { type: 'adjust', patch: { dimUpcoming: false } });
  expect(st2.settings.dimUpcoming).toBe(false);
  expect(st2.adjusted).toBe(false);
});
