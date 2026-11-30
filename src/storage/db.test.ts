import 'fake-indexeddb/auto';
import { saveSession, listSessions, noteStats, weakNoteWeights, exportData, importData, storageAvailable, resetDb } from './db';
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
