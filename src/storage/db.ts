import { exporterOreille, importerOreille } from '../oreille/progres';
import { CLE_RESULTATS, lireResultats } from '../morceaux/progression';
import { importerMaReserve, lireMaReserve } from '../morceaux/maReserve';
import { exporterCulture, importerCulture } from '../culture/progression';
import { exporterChantiers, importerChantiers } from '../chantiers/etat';
import { openDB, deleteDB, type IDBPDatabase } from 'idb';
import type { SessionSummary } from '../exercise/session';
import { DEFAULT_SETTINGS, validateSettings, type ReadingSettings } from '../exercise/settings';
import { mergeProgress, type LessonProgress } from '../cours/scoring';
import type { GeneratorId } from '../cours/types';

const DB_NAME = 'solfege';
interface NoteStatRow { midi: number; ok: number; err: number; totalReactionMs: number }

let dbp: Promise<IDBPDatabase> | null = null;
function db(): Promise<IDBPDatabase> {
  if (!dbp) {
    dbp = openDB(DB_NAME, 2, {
      upgrade(d) {
        // Ne crée que les magasins absents : une base version 1 garde ses séances.
        if (!d.objectStoreNames.contains('sessions')) d.createObjectStore('sessions', { autoIncrement: true });
        if (!d.objectStoreNames.contains('noteStats')) d.createObjectStore('noteStats', { keyPath: 'midi' });
        if (!d.objectStoreNames.contains('lessons')) d.createObjectStore('lessons', { keyPath: 'id' });
        if (!d.objectStoreNames.contains('notions')) d.createObjectStore('notions', { keyPath: 'generateur' });
      },
    });
    dbp.catch(() => { dbp = null; });
  }
  return dbp;
}

/** Pour les tests : ferme et efface la base. */
export async function resetDb(): Promise<void> {
  if (dbp) { try { (await dbp).close(); } catch { /* ignore */ } }
  dbp = null;
  await deleteDB(DB_NAME);
}

export async function storageAvailable(): Promise<boolean> {
  try { await db(); return true; } catch { return false; }
}

const better = (a: SessionSummary, b: SessionSummary) =>
  a.accuracy > b.accuracy || (a.accuracy === b.accuracy && a.avgReactionMs < b.avgReactionMs);

export async function saveSession(s: SessionSummary): Promise<{ isRecord: boolean }> {
  try {
    const d = await db();
    const previous = ((await d.getAll('sessions')) as SessionSummary[]).filter((p) => p.settingsKey === s.settingsKey && !p.adjusted);
    const isRecord = !s.adjusted && previous.every((p) => better(s, p));
    const tx = d.transaction(['sessions', 'noteStats'], 'readwrite');
    await tx.objectStore('sessions').add(s);
    const ns = tx.objectStore('noteStats');
    for (const p of s.perNote) {
      const cur = ((await ns.get(p.midi)) as NoteStatRow | undefined) ?? { midi: p.midi, ok: 0, err: 0, totalReactionMs: 0 };
      await ns.put({ midi: p.midi, ok: cur.ok + p.ok, err: cur.err + p.err, totalReactionMs: cur.totalReactionMs + p.totalReactionMs });
    }
    await tx.done;
    return { isRecord };
  } catch {
    return { isRecord: false };
  }
}

export async function listSessions(limit?: number): Promise<SessionSummary[]> {
  try {
    const all = ((await (await db()).getAll('sessions')) as SessionSummary[]).sort((a, b) => b.date - a.date);
    return limit ? all.slice(0, limit) : all;
  } catch {
    return [];
  }
}

export async function noteStats(): Promise<Map<number, { ok: number; err: number; avgReactionMs: number }>> {
  const out = new Map<number, { ok: number; err: number; avgReactionMs: number }>();
  try {
    for (const r of (await (await db()).getAll('noteStats')) as NoteStatRow[]) {
      out.set(r.midi, { ok: r.ok, err: r.err, avgReactionMs: r.ok ? r.totalReactionMs / r.ok : 0 });
    }
  } catch { /* indisponible */ }
  return out;
}

/** Poids de révision ciblée : 1 + 9 × taux d'erreur. */
export async function weakNoteWeights(): Promise<Map<number, number>> {
  const out = new Map<number, number>();
  for (const [midi, s] of await noteStats()) {
    const total = s.ok + s.err;
    out.set(midi, 1 + 9 * (total ? s.err / total : 0));
  }
  return out;
}

export async function exportData(): Promise<string> {
  const d = await db();
  let settings: unknown = null;
  try { settings = JSON.parse(localStorage.getItem('solfege.reglages') ?? 'null'); } catch { /* ignore */ }
  return JSON.stringify({
    version: 2, settings,
    sessions: await d.getAll('sessions'), noteStats: await d.getAll('noteStats'),
    lessons: await d.getAll('lessons'), notions: await d.getAll('notions'),
    morceaux: lireResultats(), maReserve: lireMaReserve(), culture: exporterCulture(), chantiers: exporterChantiers(), oreille: exporterOreille(),
  });
}

export async function importData(json: string): Promise<void> {
  let data: { version?: number; settings?: unknown; sessions?: unknown; noteStats?: unknown; lessons?: unknown; notions?: unknown; morceaux?: unknown; maReserve?: unknown; culture?: unknown; chantiers?: unknown; oreille?: unknown };
  try { data = JSON.parse(json); } catch { throw new Error('Fichier de progression invalide.'); }
  const num = (v: unknown) => typeof v === 'number' && Number.isFinite(v);
  const validSession = (x: unknown): x is SessionSummary => {
    const v = x as SessionSummary;
    return !!v && typeof v.settingsKey === 'string' && num(v.date) && num(v.accuracy) && num(v.avgReactionMs)
      && Array.isArray(v.perNote) && !!v.settings && validateSettings({ ...DEFAULT_SETTINGS, ...v.settings }).length === 0;
  };
  const validStat = (x: unknown) => { const v = x as NoteStatRow; return !!v && num(v.midi) && num(v.ok) && num(v.err) && num(v.totalReactionMs); };
  const validLesson = (x: unknown) => {
    const v = x as LessonProgress;
    return !!v && typeof v.id === 'string' && ['a-faire', 'commencee', 'terminee', 'acquise'].includes(v.etat)
      && num(v.meilleurScore) && num(v.etoiles) && num(v.dernierEcran);
  };
  const validNotion = (x: unknown) => { const v = x as NotionRow; return !!v && typeof v.generateur === 'string' && num(v.ok) && num(v.err); };
  const v2 = data?.version === 2;
  if (!data || (data.version !== 1 && !v2) || !Array.isArray(data.sessions) || !Array.isArray(data.noteStats)
    || !data.sessions.every(validSession) || !data.noteStats.every(validStat)
    || (v2 && (!Array.isArray(data.lessons) || !Array.isArray(data.notions) || !data.lessons.every(validLesson) || !data.notions.every(validNotion))))
    throw new Error('Fichier de progression invalide.');
  const d = await db();
  // Un fichier version 1 ne contient pas les cours : on conserve ceux qui existent.
  const stores = v2 ? ['sessions', 'noteStats', 'lessons', 'notions'] : ['sessions', 'noteStats'];
  const tx = d.transaction(stores, 'readwrite');
  for (const st of stores) await tx.objectStore(st).clear();
  for (const s of data.sessions) await tx.objectStore('sessions').add(s);
  for (const n of data.noteStats) await tx.objectStore('noteStats').put(n);
  if (v2) {
    for (const l of data.lessons as unknown[]) await tx.objectStore('lessons').put(l);
    for (const n of data.notions as unknown[]) await tx.objectStore('notions').put(n);
  }
  await tx.done;
  if (data.morceaux && typeof data.morceaux === 'object' && !Array.isArray(data.morceaux)) {
    const ok = Object.values(data.morceaux as Record<string, unknown>).every((r) => {
      const v = r as { precision?: unknown; etoiles?: unknown; fois?: unknown };
      return !!v && num(v.precision) && num(v.etoiles) && num(v.fois);
    });
    if (ok) { try { localStorage.setItem(CLE_RESULTATS, JSON.stringify(data.morceaux)); } catch { /* ignore */ } }
  }
  if (data.maReserve !== undefined) importerMaReserve(data.maReserve);
  if (data.culture !== undefined) importerCulture(data.culture);
  if (data.chantiers !== undefined) importerChantiers(data.chantiers);
  if (data.oreille !== undefined) importerOreille(data.oreille);
  if (data.settings && typeof data.settings === 'object') {
    const merged = { ...DEFAULT_SETTINGS, ...(data.settings as Partial<ReadingSettings>) };
    if (validateSettings(merged).length === 0) {
      try { localStorage.setItem('solfege.reglages', JSON.stringify(merged)); } catch { /* ignore */ }
    }
  }
}

interface NotionRow { generateur: string; ok: number; err: number }

export async function getLessonProgress(): Promise<Map<string, LessonProgress>> {
  try {
    const rows = (await (await db()).getAll('lessons')) as LessonProgress[];
    return new Map(rows.map((r) => [r.id, r]));
  } catch {
    return new Map();
  }
}

/** Fusionne la mise à jour avec la progression existante (le meilleur score ne baisse jamais). */
export async function saveLessonProgress(update: Partial<LessonProgress> & { id: string }): Promise<LessonProgress> {
  const merged = mergeProgress(undefined, update);
  try {
    const d = await db();
    const tx = d.transaction('lessons', 'readwrite');
    const prev = (await tx.store.get(update.id)) as LessonProgress | undefined;
    const next = mergeProgress(prev, update);
    await tx.store.put(next);
    await tx.done;
    return next;
  } catch {
    return merged;
  }
}

export async function recordNotion(generateur: GeneratorId, correct: boolean): Promise<void> {
  try {
    const d = await db();
    const tx = d.transaction('notions', 'readwrite');
    const cur = ((await tx.store.get(generateur)) as NotionRow | undefined) ?? { generateur, ok: 0, err: 0 };
    await tx.store.put({ generateur, ok: cur.ok + (correct ? 1 : 0), err: cur.err + (correct ? 0 : 1) });
    await tx.done;
  } catch { /* stockage indisponible */ }
}

export async function notionStats(): Promise<Map<string, { ok: number; err: number }>> {
  try {
    const rows = (await (await db()).getAll('notions')) as NotionRow[];
    return new Map(rows.map((r) => [r.generateur, { ok: r.ok, err: r.err }]));
  } catch {
    return new Map();
  }
}
