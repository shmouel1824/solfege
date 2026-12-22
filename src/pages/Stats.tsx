import { ETAPES, lireProgres } from '../oreille/progres';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { listSessions, noteStats, exportData, importData } from '../storage/db';
import type { SessionSummary } from '../exercise/session';
import { MODE_LABELS } from '../exercise/settings';
import { CLEF_LABELS } from '../theory/clef';
import { midiToPitch, pitchName } from '../theory/pitch';
import { Piano } from '../components/Piano/Piano';
import './reading.css';
import { Conseils } from '../ui/Astuces';

const pct = (x: number) => `${Math.round(x * 100)} %`;
const note = (m: number) => pitchName(midiToPitch(m));
export const describeSettings = (s: SessionSummary['settings']) =>
  `${CLEF_LABELS[s.layout]} · ${note(s.low)}–${note(s.high)} · ${MODE_LABELS[s.mode].label} · ${s.noteCount} notes`;

export function Stats() {
  const [sessions, setSessions] = useState<SessionSummary[] | null>(null);
  const [heat, setHeat] = useState<Map<number, number>>(new Map());
  const [weak, setWeak] = useState<{ midi: number; rate: number; total: number }[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const refresh = async () => {
    const [list, stats] = await Promise.all([listSessions(), noteStats()]);
    setSessions(list);
    const h = new Map<number, number>();
    const w: { midi: number; rate: number; total: number }[] = [];
    for (const [midi, st] of stats) {
      const total = st.ok + st.err;
      if (!total) continue;
      const rate = st.err / total;
      h.set(midi, Math.round(rate * 5));
      if (st.err > 0) w.push({ midi, rate, total });
    }
    setHeat(h);
    setWeak(w.sort((a, b) => b.rate - a.rate).slice(0, 8));
  };
  useEffect(() => { refresh(); }, []);

  const doExport = async () => {
    const json = await exportData();
    const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `solfege-progression-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };
  const doImport = async (file: File) => {
    try {
      await importData(await file.text());
      setMessage('Progression importée avec succès.');
      await refresh();
    } catch (e) {
      setMessage(e instanceof Error ? e.message : 'Import impossible.');
    }
  };

  if (sessions === null) return <p className="muted">Chargement…</p>;

  const records = new Map<string, SessionSummary>();
  for (const s of sessions) {
    const r = records.get(s.settingsKey);
    if (!r || s.accuracy > r.accuracy || (s.accuracy === r.accuracy && s.avgReactionMs < r.avgReactionMs)) records.set(s.settingsKey, s);
  }

  return (
    <div className="stats">
      <header className="page-head">
        <h1>Statistiques</h1>
        <p className="muted">Votre progression est enregistrée dans ce navigateur.</p>
      </header>
      <Conseils sujets={['travail']} />

      {sessions.length === 0 ? (
        <div className="card">
          <p>Aucune séance pour l’instant. Lancez un exercice de lecture !</p>
          <Link className="btn btn-primary" to="/lecture">Lecture de notes</Link>
        </div>
      ) : (
        <>
          <section className="card">
            <h2 className="section-title">Carte des erreurs</h2>
            <p className="muted small">Plus une touche est rouge, plus la note est souvent ratée.</p>
            <Piano low={21} high={108} onNoteOn={() => {}} heatmap={heat} />
            {weak.length > 0 && (
              <p className="weak-inline">À retravailler : {weak.map((w) => <strong key={w.midi}>{note(w.midi)} ({pct(w.rate)})</strong>)}</p>
            )}
          </section>

          <section className="card">
            <h2 className="section-title">Records</h2>
            <ul className="records">
              {[...records.values()].map((r) => (
                <li key={r.settingsKey}><span>{describeSettings(r.settings)}</span><strong>{pct(r.accuracy)} · {(r.avgReactionMs / 1000).toLocaleString('fr-FR', { maximumFractionDigits: 2 })} s</strong></li>
              ))}
            </ul>
          </section>

          <section className="card">
            <h2 className="section-title">Séances récentes</h2>
            <table className="sessions">
              <thead><tr><th>Date</th><th>Exercice</th><th>Précision</th><th>Réaction</th></tr></thead>
              <tbody>
                {sessions.slice(0, 30).map((s, i) => (
                  <tr key={i}>
                    <td>{new Date(s.date).toLocaleDateString('fr-FR')}</td>
                    <td>{describeSettings(s.settings)}</td>
                    <td>{pct(s.accuracy)}</td>
                    <td>{(s.avgReactionMs / 1000).toLocaleString('fr-FR', { maximumFractionDigits: 2 })} s</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}

      <OreilleResume />

      <section className="card">
        <h2 className="section-title">Sauvegarde</h2>
        <p className="muted small">Exportez votre progression dans un fichier pour ne pas la perdre si le navigateur est vidé.</p>
        <div className="setup-actions">
          <button className="btn" onClick={doExport}>⬇ Exporter ma progression</button>
          <button className="btn" onClick={() => fileRef.current?.click()}>⬆ Importer une progression</button>
          <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => e.target.files?.[0] && doImport(e.target.files[0])} />
        </div>
        {message && <p role="status">{message}</p>}
      </section>
    </div>
  );
}

/** Résumé de l'Oreille musicale (ses statistiques détaillées sont sur sa page). */
function OreilleResume() {
  const p = lireProgres();
  const tot = Object.values(p.parExercice).reduce((a, s) => ({ ok: a.ok + (s?.ok ?? 0), total: a.total + (s?.total ?? 0) }), { ok: 0, total: 0 });
  return (
    <section className="card">
      <h2 className="section-title">👂 Oreille musicale</h2>
      {tot.total === 0 ? (
        <p className="muted">Pas encore de séance d’écoute.</p>
      ) : (
        <p>
          {tot.total} réponses, <strong>{Math.round((tot.ok / tot.total) * 100)} % justes</strong> · parcours guidé : étape {p.parcours.etape + 1} sur {ETAPES.length} ({ETAPES[p.parcours.etape].titre}) · {p.seances.length} séance{p.seances.length > 1 ? 's' : ''} récente{p.seances.length > 1 ? 's' : ''}.
        </p>
      )}
      <Link className="btn" to="/oreille">Ouvrir l’Oreille musicale</Link>
    </section>
  );
}
