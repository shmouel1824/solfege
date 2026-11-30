import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { LESSONS } from '../cours/content';
import { makePlacementTest } from '../cours/generators';
import { SerieRunner } from '../cours/components/SerieRunner';
import { recordNotion, saveLessonProgress } from '../storage/db';
import '../cours/cours.css';
import './reading.css';

/** Seuil de réussite du test d'entrée. */
export const PLACEMENT_THRESHOLD = 0.8;

export function PlacementTest() {
  const level1 = LESSONS.filter((l) => l.niveau === 1);
  const test = useMemo(() => makePlacementTest(level1, Math.random), []);
  const [phase, setPhase] = useState<'intro' | 'test' | 'fin'>('intro');
  const [missed, setMissed] = useState<Set<string>>(new Set());
  const [score, setScore] = useState(0);

  if (phase === 'intro') {
    return (
      <div className="lesson">
        <p className="eyebrow">Niveau 1</p>
        <h1>Test d’entrée</h1>
        <p className="screen-text">12 questions sur la portée, les clés, les notes, les octaves et les figures. Avec <strong>80 % ou plus</strong>, le niveau 1 est validé d’un coup.</p>
        <div className="lesson-nav">
          <Link className="btn" to="/cours">Retour</Link>
          <button className="btn btn-primary" onClick={() => setPhase('test')}>Commencer le test →</button>
        </div>
      </div>
    );
  }
  if (phase === 'test') {
    return (
      <div className="lesson">
        <h1>Test d’entrée · Niveau 1</h1>
        <SerieRunner
          questions={test.map((t) => t.question)}
          onAnswer={(q, juste) => {
            recordNotion(q.generateur, juste);
            if (!juste) {
              const item = test.find((t) => t.question === q);
              if (item) setMissed((m) => new Set(m).add(item.lessonId));
            }
          }}
          onDone={(s) => {
            setScore(s);
            if (s >= PLACEMENT_THRESHOLD) for (const l of level1) saveLessonProgress({ id: l.id, etat: 'acquise' });
            setPhase('fin');
          }}
        />
      </div>
    );
  }
  const ok = score >= PLACEMENT_THRESHOLD;
  const toReview = level1.filter((l) => missed.has(l.id));
  return (
    <div className="lesson">
      <div className="card results-hero">
        <h1>{ok ? 'Niveau 1 validé !' : 'Presque !'}</h1>
        <p className="muted">{Math.round(score * test.length)} bonne{Math.round(score * test.length) > 1 ? 's' : ''} réponse{Math.round(score * test.length) > 1 ? 's' : ''} sur {test.length} · {Math.round(score * 100)} %</p>
        {ok
          ? <p>Les leçons du niveau 1 sont marquées « acquises ». Tu peux passer au niveau 2, ou faire les séries pour gagner des étoiles.</p>
          : <p>Il faut 80 % pour valider le niveau. Encore un petit effort sur ces points :</p>}
      </div>
      {toReview.length > 0 && (
        <section className="card">
          <h2 className="section-title">À revoir</h2>
          <ul className="review-list">
            {toReview.map((l) => <li key={l.id}><Link to={`/cours/${l.id}`}>Leçon {l.id} · {l.titre}</Link></li>)}
          </ul>
        </section>
      )}
      <div className="lesson-nav">
        <Link className="btn btn-primary" to="/cours">Retour aux cours</Link>
      </div>
    </div>
  );
}
