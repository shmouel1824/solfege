import { openDB, deleteDB, type IDBPDatabase } from 'idb';
import type { SessionSummary } from '../exercise/session';
import { DEFAULT_SETTINGS, validateSettings, type ReadingSettings } from '../exercise/settings';

const DB_NAME = 'solfege';
interface NoteStatRow { midi: number; ok: number; err: number; totalReactionMs: number }

let dbp: Promise<IDBPDatabase> | null = null;
function db(): Promise<IDBPDatabase> {
  if (!dbp) {
    dbp = openDB(DB_NAME, 1, {
      upgrade(d) {
        d.createObjectStore('sessions', { autoIncrement: true });
        d.createObjectStore('noteStats', { keyPath: 'midi' });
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
    const previous = ((await d.getAll('sessions')) as SessionSummary[]).filter((p) => p.settingsKey === s.settingsKey);
    const isRecord = previous.every((p) => better(s, p));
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
  return JSON.stringify({ version: 1, settings, sessions: await d.getAll('sessions'), noteStats: await d.getAll('noteStats') });
}

export async function importData(json: string): Promise<void> {
  let data: { version?: number; settings?: unknown; sessions?: unknown; noteStats?: unknown };
  try { data = JSON.parse(json); } catch { throw new Error('Fichier de progression invalide.'); }
  const num = (v: unknown) => typeof v === 'number' && Number.isFinite(v);
  const validSession = (x: unknown): x is SessionSummary => {
    const v = x as SessionSummary;
    return !!v && typeof v.settingsKey === 'string' && num(v.date) && num(v.accuracy) && num(v.avgReactionMs)
      && Array.isArray(v.perNote) && !!v.settings && validateSettings({ ...DEFAULT_SETTINGS, ...v.settings }).length === 0;
  };
  const validStat = (x: unknown) => { const v = x as NoteStatRow; return !!v && num(v.midi) && num(v.ok) && num(v.err) && num(v.totalReactionMs); };
  if (!data || data.version !== 1 || !Array.isArray(data.sessions) || !Array.isArray(data.noteStats)
    || !data.sessions.every(validSession) || !data.noteStats.every(validStat))
    throw new Error('Fichier de progression invalide.');
  const d = await db();
  const tx = d.transaction(['sessions', 'noteStats'], 'readwrite');
  await tx.objectStore('sessions').clear();
  await tx.objectStore('noteStats').clear();
  for (const s of data.sessions) await tx.objectStore('sessions').add(s);
  for (const n of data.noteStats) await tx.objectStore('noteStats').put(n);
  await tx.done;
  if (data.settings && typeof data.settings === 'object') {
    const merged = { ...DEFAULT_SETTINGS, ...(data.settings as Partial<ReadingSettings>) };
    if (validateSettings(merged).length === 0) {
      try { localStorage.setItem('solfege.reglages', JSON.stringify(merged)); } catch { /* ignore */ }
    }
  }
}
