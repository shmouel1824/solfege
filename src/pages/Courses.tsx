import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LESSONS, LEVELS } from '../cours/content';
import { getLessonProgress } from '../storage/db';
import type { LessonProgress } from '../cours/scoring';
import '../cours/cours.css';
import { Conseils, PremiereVisite } from '../ui/Astuces';

const ETAT_LABEL: Record<LessonProgress['etat'], string> = { 'a-faire': 'À faire', commencee: 'En cours', terminee: 'Terminée', acquise: 'Acquise' };

export function Courses() {
  const [progress, setProgress] = useState<Map<string, LessonProgress> | null>(null);
  useEffect(() => { getLessonProgress().then(setProgress); }, []);
  if (!progress) return <p className="muted">Chargement…</p>;
  return (
    <div className="courses">
      <header className="page-head">
        <h1>Cours de théorie</h1>
        <p className="muted">Chaque leçon se pratique au piano. Suivez l’ordre conseillé ou piochez librement.</p>
      </header>
      <PremiereVisite id="cours" titre="Les cours, pas à pas" lignes={[
        'Suivez l’ordre conseillé : chaque leçon s’appuie sur la précédente.',
        'Chaque cours se termine par un exercice au piano : faites-le tout de suite.',
        '« En savoir plus » approfondit la notion quand vous êtes prêt.',
      ]} />
      <Conseils sujets={['cours', 'rythme']} />
      {LEVELS.map((lv) => (
        <section key={lv.niveau} className="level">
          <div className="level-head">
            <div>
              <p className="eyebrow">Niveau {lv.niveau}</p>
              <h2>{lv.titre}</h2>
              <p className="muted">{lv.sousTitre}</p>
            </div>
            {lv.niveau === 1 && <Link className="btn" to="/cours/test-niveau-1">Je connais déjà : passer le test</Link>}
          </div>
          <div className="lesson-grid">
            {LESSONS.filter((l) => l.niveau === lv.niveau).map((l) => {
              const p = progress.get(l.id);
              const etat = p?.etat ?? 'a-faire';
              const st = p?.etoiles ?? 0;
              return (
                <div key={l.id} className={`lesson-card card etat--${etat}`}>
                  <Link to={`/cours/${l.id}`} className="lesson-card-main">
                    <span className="lesson-num">{l.id}</span>
                    <h3>{l.titre}</h3>
                    <p className="muted">{l.resume}</p>
                    <span className="lesson-meta">
                      <span className="lesson-stars" aria-label={`${st} étoile(s) sur 3`}>{'★'.repeat(st)}{'☆'.repeat(3 - st)}</span>
                      <span className={`badge badge--${etat}`}>{ETAT_LABEL[etat]}</span>
                    </span>
                  </Link>
                  <div className="card-links">
                    {(etat === 'terminee' || etat === 'acquise') && <Link to={`/cours/${l.id}?serie=1`} className="savoir-link">↻ Rejouer la série</Link>}
                    <Link to={`/cours/${l.id}/en-savoir-plus`} className="savoir-link">En savoir plus</Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
