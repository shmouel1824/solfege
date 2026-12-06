import 'fake-indexeddb/auto';
import { saveSession, listSessions, noteStats, weakNoteWeights, exportData, importData, storageAvailable, resetDb, getLessonProgress, saveLessonProgress, recordNotion, notionStats } from './db';
import type { SessionSummary } from '../exercise/session';
import { DEFAULT_SETTINGS } from '../exercise/settings';

const sum = (accuracy: number, perNote: SessionSummary['perNote'] = [], date = 1, avg = 800): SessionSummary => ({
  settingsKey: 'k', settings: DEFAULT_SETTINGS, date, durationMs: 1000, correct: 1, wrong: 0, missed: 0,
  accuracy, avgReactionMs: avg, perNote,
});

beforeEach(async () => { await resetDb(); });

it('détecte les records par configuration', async () => {
  await saveSession(sum(0.8));
  expect((await saveSession(sum(0.9))).isRecord).toBe(true);
  expect((await saveSession(sum(0.85))).isRecord).toBe(false);
  expect((await saveSession(sum(0.9, [], 1, 500))).isRecord).toBe(true); // même précision, plus rapide
});
it('séance ajustée : jamais un record, ni une référence, mais comptée', async () => {
  await saveSession(sum(0.8));
  expect((await saveSession({ ...sum(1), adjusted: true })).isRecord).toBe(false);
  expect((await saveSession(sum(0.9))).isRecord).toBe(true);
  expect((await listSessions()).length).toBe(3);
});
it('liste les séances, plus récentes d’abord', async () => {
  await saveSession(sum(0.5, [], 1));
  await saveSession(sum(0.6, [], 2));
  expect((await listSessions()).map((s) => s.date)).toEqual([2, 1]);
});
it('agrège les statistiques par note', async () => {
  await saveSession(sum(1, [{ midi: 60, ok: 2, err: 0, totalReactionMs: 1000 }]));
  await saveSession(sum(1, [{ midi: 60, ok: 1, err: 1, totalReactionMs: 500 }, { midi: 62, ok: 0, err: 3, totalReactionMs: 0 }]));
  const st = await noteStats();
  expect(st.get(60)).toEqual({ ok: 3, err: 1, avgReactionMs: 500 });
  expect(st.get(62)?.err).toBe(3);
});
it('poids de révision ciblée', async () => {
  await saveSession(sum(1, [{ midi: 60, ok: 3, err: 0, totalReactionMs: 900 }, { midi: 62, ok: 0, err: 2, totalReactionMs: 0 }]));
  const w = await weakNoteWeights();
  expect(w.get(60)).toBe(1);
  expect(w.get(62)).toBe(10);
});
it('export puis import', async () => {
  await saveSession(sum(0.7, [{ midi: 64, ok: 1, err: 1, totalReactionMs: 700 }]));
  const json = await exportData();
  await resetDb();
  expect(await listSessions()).toEqual([]);
  await importData(json);
  expect((await listSessions())).toHaveLength(1);
  expect((await noteStats()).get(64)?.ok).toBe(1);
});
it('import invalide', async () => {
  await expect(importData('{}')).rejects.toThrow('Fichier de progression invalide.');
  await expect(importData('pas du json')).rejects.toThrow('Fichier de progression invalide.');
});
it('stockage disponible', async () => expect(await storageAvailable()).toBe(true));
it('import : des réglages invalides ne sont pas écrits', async () => {
  localStorage.clear();
  await importData(JSON.stringify({ version: 1, settings: { layout: 'treble' }, sessions: [], noteStats: [] }));
  expect(localStorage.getItem('solfege.reglages')).toBeNull();
});
it('import : séances malformées refusées', async () => {
  await expect(importData(JSON.stringify({ version: 1, sessions: [{ foo: 1 }], noteStats: [] }))).rejects.toThrow('Fichier de progression invalide.');
});

describe('version 2 : cours', () => {
  it('migre une base version 1 sans perdre de séance', async () => {
    await resetDb();
    const { openDB } = await import('idb');
    const old = await openDB('solfege', 1, { upgrade(d) { d.createObjectStore('sessions', { autoIncrement: true }); d.createObjectStore('noteStats', { keyPath: 'midi' }); } });
    await old.add('sessions', sum(0.5, [], 7));
    old.close();
    expect((await listSessions()).map((s) => s.date)).toEqual([7]);
    expect((await getLessonProgress()).size).toBe(0);
  });
  it('enregistre la progression d’une leçon', async () => {
    await saveLessonProgress({ id: '1.1', etat: 'commencee', dernierEcran: 3 });
    expect((await getLessonProgress()).get('1.1')).toMatchObject({ etat: 'commencee', dernierEcran: 3 });
    await saveLessonProgress({ id: '1.1', etat: 'terminee', meilleurScore: 0.8, etoiles: 2 });
    await saveLessonProgress({ id: '1.1', meilleurScore: 0.5, etoiles: 1 });
    expect((await getLessonProgress()).get('1.1')).toMatchObject({ etat: 'terminee', etoiles: 2, meilleurScore: 0.8 });
  });
  it('compte les réponses par notion sans toucher aux statistiques de lecture', async () => {
    await recordNotion('demi-ton', false);
    await recordNotion('demi-ton', false);
    await recordNotion('demi-ton', true);
    expect((await notionStats()).get('demi-ton')).toEqual({ ok: 1, err: 2 });
    expect((await noteStats()).size).toBe(0);
  });
  it('export version 2', async () => {
    await saveLessonProgress({ id: '2.1', etat: 'commencee' });
    const data = JSON.parse(await exportData());
    expect(data.version).toBe(2);
    expect(data.lessons).toHaveLength(1);
    expect(data.notions).toEqual([]);
  });
  it('import d’un ancien fichier (version 1) : la progression des cours est conservée', async () => {
    await saveLessonProgress({ id: '1.2', etat: 'terminee', meilleurScore: 1, etoiles: 3 });
    await saveSession(sum(0.4, [], 1));
    await importData(JSON.stringify({ version: 1, sessions: [sum(0.9, [], 2)], noteStats: [] }));
    expect((await listSessions()).map((s) => s.date)).toEqual([2]);
    expect((await getLessonProgress()).get('1.2')?.etoiles).toBe(3);
  });
  it('import version 2 : tout est remplacé', async () => {
    await saveLessonProgress({ id: '1.2', etat: 'terminee', meilleurScore: 1, etoiles: 3 });
    await importData(JSON.stringify({ version: 2, sessions: [], noteStats: [], lessons: [{ id: '1.1', etat: 'commencee', meilleurScore: 0, etoiles: 0, dernierEcran: 2, misAJour: 1 }], notions: [{ generateur: 'ton', ok: 1, err: 0 }] }));
    const lp = await getLessonProgress();
    expect([...lp.keys()]).toEqual(['1.1']);
    expect((await notionStats()).get('ton')).toEqual({ ok: 1, err: 0 });
  });
  it('import version 2 avec une leçon malformée', async () => {
    await expect(importData(JSON.stringify({ version: 2, sessions: [], noteStats: [], lessons: [{ id: 3 }], notions: [] })))
      .rejects.toThrow('Fichier de progression invalide.');
  });
});

it('export / import : les résultats des morceaux suivent', async () => {
  localStorage.setItem('solfege.morceaux.resultats', JSON.stringify({ 'frere-jacques|sol|attente|droite': { precision: 1, etoiles: 3, date: 1, fois: 2 } }));
  const json = await exportData();
  localStorage.removeItem('solfege.morceaux.resultats');
  await importData(json);
  expect(JSON.parse(localStorage.getItem('solfege.morceaux.resultats')!)['frere-jacques|sol|attente|droite'].etoiles).toBe(3);
});

it('export / import : « Ma réserve » suit', async () => {
  const { garder, lireMaReserve } = await import('../morceaux/maReserve');
  const { genererMelodie, REGLAGES_GENERATEUR } = await import('../morceaux/generateur');
  garder(genererMelodie(REGLAGES_GENERATEUR, 4), 'Gardée');
  const json = await exportData();
  localStorage.removeItem('solfege.morceaux.perso');
  await importData(json);
  expect(lireMaReserve().map((m) => m.titre)).toEqual(['Gardée']);
});
