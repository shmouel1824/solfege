import { Link, useLocation, useNavigate } from 'react-router-dom';
import type { SessionSummary } from '../exercise/session';
import { midiToPitch, pitchName } from '../theory/pitch';
import { canProgress, extendRange, neighborName, stayWeights, type Direction } from '../exercise/progression';
import { saveSettings } from '../storage/settingsStore';
import './reading.css';

const pct = (x: number) => `${Math.round(x * 100)} %`;
const secs = (ms: number) => `${(ms / 1000).toLocaleString('fr-FR', { maximumFractionDigits: 2 })} s`;

export function ReadingResults() {
  const navigate = useNavigate();
  const state = useLocation().state as { summary?: SessionSummary; isRecord?: boolean; weights?: [number, number][]; recent?: number[] } | null;
  const s = state?.summary;
  if (!s) {
    return (
      <div className="card">
        <h1>Résultats</h1>
        <p className="muted">Aucun exercice terminé pour l’instant.</p>
        <Link className="btn btn-primary" to="/lecture">Lancer un exercice</Link>
      </div>
    );
  }
  const minutes = s.durationMs / 60000;
  const perMinute = minutes > 0 ? Math.round(s.correct / minutes) : 0;
  const weakest = [...s.perNote].filter((p) => p.err > 0).sort((a, b) => b.err - a.err).slice(0, 5);
  const recent = state?.recent ?? [];
  const passed = canProgress(s.accuracy);
  const steps = (['up', 'down'] as Direction[])
    .map((dir) => ({ dir, next: extendRange(s.settings, dir) }))
    .filter((x): x is { dir: Direction; next: NonNullable<ReturnType<typeof extendRange>> } => x.next !== null);
  const addNote = (next: NonNullable<ReturnType<typeof extendRange>>) => {
    saveSettings(next.settings);
    navigate('/lecture/nouvelle-note', { state: { settings: next.settings, midi: next.midi, recent } });
  };
  const stay = () => navigate('/lecture/exercice', {
    state: { settings: s.settings, weights: stayWeights(recent, s.perNote), recent },
  });
  const stars = s.accuracy >= 0.95 ? 3 : s.accuracy >= 0.8 ? 2 : s.accuracy >= 0.6 ? 1 : 0;

  return (
    <div className="results">
      <div className="card results-hero">
        <div className="stars" aria-label={`${stars} étoile${stars > 1 ? 's' : ''} sur 3`}>
          {[0, 1, 2].map((i) => <span key={i} className={i < stars ? 'star star--on' : 'star'}>★</span>)}
        </div>
        <h1>{stars === 3 ? 'Magnifique !' : stars === 2 ? 'Très bien !' : stars === 1 ? 'Bon travail !' : 'Continuez, ça vient !'}</h1>
        {state?.isRecord && <p className="record">🏆 Nouveau record !</p>}
        {s.adjusted && <p className="muted">Réglages modifiés pendant la séance : pas de record pour celle-ci.</p>}
        <div className="results-grid">
          <div><span className="stat-label">Précision</span><p className="big" aria-label={`Précision : ${pct(s.accuracy)}`}>{pct(s.accuracy)}</p></div>
          <div><span className="stat-label">Temps de réaction moyen</span><p className="big">{secs(s.avgReactionMs)}</p></div>
          <div><span className="stat-label">Notes par minute</span><p className="big">{perMinute}</p></div>
          <div><span className="stat-label">Durée</span><p className="big">{secs(s.durationMs)}</p></div>
        </div>
        <p className="muted">{s.correct} justes · {s.wrong} erreurs · {s.missed} manquées{s.hints ? ` · dont ${s.hints} aide${s.hints > 1 ? 's' : ''} (👁)` : ''}</p>
      </div>
      {passed ? (
        <div className="card progress-card">
          <h2 className="section-title">Et maintenant ?</h2>
          <p className="muted">Vous maîtrisez cette zone : ajoutez une note, ou restez-y pour consolider.</p>
          <div className="progress-actions">
            {steps.map(({ dir, next }) => (
              <button key={dir} className="btn btn-primary" onClick={() => addNote(next)}>
                Ajouter {neighborName(next.midi, dir)} {dir === 'up' ? '↑' : '↓'}
              </button>
            ))}
            <button className="btn" onClick={stay}>Rester sur cette zone</button>
          </div>
        </div>
      ) : (
        <p className="card progress-hint">Atteignez 90 % pour débloquer une nouvelle note. Vous y êtes presque !</p>
      )}
      {weakest.length > 0 && (
        <div className="card">
          <h2 className="section-title">Notes à retravailler</h2>
          <ul className="weak-list">
            {weakest.map((w) => <li key={w.midi}><strong>{pitchName(midiToPitch(w.midi))}</strong> — {w.err} erreur{w.err > 1 ? 's' : ''}</li>)}
          </ul>
        </div>
      )}
      <div className="setup-actions">
        <button className="btn btn-primary btn-lg" onClick={() => navigate('/lecture/exercice', { state: { settings: s.settings, weights: state?.weights, recent } })}>Recommencer</button>
        <Link className="btn" to="/lecture">Modifier les réglages</Link>
      </div>
    </div>
  );
}
