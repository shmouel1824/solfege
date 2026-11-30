import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { lessonById } from '../cours/content';
import { makeSerie } from '../cours/generators';
import { stars } from '../cours/scoring';
import { getLessonProgress, recordNotion, saveLessonProgress } from '../storage/db';
import { ScreenView, ecranHasPiano } from '../cours/components/ScreenView';
import { SerieRunner } from '../cours/components/SerieRunner';
import { Anecdotes } from '../cours/components/Anecdotes';
import '../cours/cours.css';
import './reading.css';

type Phase = { kind: 'ecrans'; index: number } | { kind: 'serie'; attempt: number } | { kind: 'resultat'; score: number; total: number } | { kind: 'savoir' };

export function Lesson() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const lesson = lessonById(id);
  const [search] = useSearchParams();
  const directSerie = search.get('serie') === '1';
  const [phase, setPhase] = useState<Phase | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!lesson) return;
    if (directSerie) { setPhase({ kind: 'serie', attempt: 1 }); return; }
    getLessonProgress().then((p) => {
      const last = p.get(lesson.id)?.dernierEcran ?? 0;
      setPhase({ kind: 'ecrans', index: last < lesson.ecrans.length ? last : 0 });
    });
  }, [lesson?.id]);

  const goTo = (index: number) => {
    if (!lesson) return;
    setPhase({ kind: 'ecrans', index });
    saveLessonProgress({ id: lesson.id, etat: 'commencee', dernierEcran: index });
  };
  const next = () => {
    if (!lesson || phase?.kind !== 'ecrans' || !ready) return;
    if (phase.index + 1 < lesson.ecrans.length) goTo(phase.index + 1);
    else setPhase({ kind: 'serie', attempt: 1 });
  };
  const prev = () => { if (phase?.kind === 'ecrans' && phase.index > 0) goTo(phase.index - 1); };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!lesson || phase?.kind !== 'ecrans') return;
      const piano = ecranHasPiano(lesson.ecrans[phase.index]);
      if (e.code === 'Enter') { e.preventDefault(); next(); }
      else if (!piano && e.code === 'ArrowRight') next();
      else if (!piano && e.code === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const questions = useMemo(
    () => (lesson && phase?.kind === 'serie' ? makeSerie(lesson.serie, Math.random) : []),
    [lesson?.id, phase?.kind === 'serie' ? phase.attempt : 0],
  );

  if (!lesson) return <div className="card"><h1>Leçon introuvable</h1><Link className="btn" to="/cours">Retour aux cours</Link></div>;
  if (!phase) return <p className="muted">Chargement…</p>;

  const total = lesson.ecrans.length;
  return (
    <div className="lesson">
      <div className="lesson-head">
        <div>
          <p className="eyebrow">Niveau {lesson.niveau} · Leçon {lesson.id}</p>
          <h1>{lesson.titre}</h1>
        </div>
        <button className="btn" onClick={() => navigate('/cours')}>Quitter</button>
      </div>

      {phase.kind === 'ecrans' && (
        <>
          <div className="lesson-steps" aria-label={`Écran ${phase.index + 1} sur ${total}`}>
            {lesson.ecrans.map((e, i) => <span key={e.id} className={`dot ${i < phase.index ? 'dot--done' : i === phase.index ? 'dot--current' : ''}`} />)}
            <span className="dot dot--serie" title="Exercices" />
          </div>
          <ScreenView key={lesson.ecrans[phase.index].id} ecran={lesson.ecrans[phase.index]} onReady={setReady} />
          <div className="lesson-nav">
            <button className="btn" disabled={phase.index === 0} onClick={prev}>← Précédent</button>
            <button className="btn btn-primary" disabled={!ready} onClick={next}>
              {phase.index + 1 < total ? 'Suivant →' : 'Passer aux exercices →'}
            </button>
          </div>
        </>
      )}

      {phase.kind === 'serie' && (
        <SerieRunner
          key={phase.attempt}
          questions={questions}
          onAnswer={(q, juste) => { recordNotion(q.generateur, juste); }}
          onDone={(score) => {
            saveLessonProgress({ id: lesson.id, etat: 'terminee', meilleurScore: score, etoiles: stars(score) });
            setPhase({ kind: 'resultat', score, total: questions.length });
          }}
        />
      )}

      {phase.kind === 'resultat' && (
        <div className="card results-hero">
          <div className="stars big-stars" aria-label={`${stars(phase.score)} étoile(s) sur 3`}>
            {'★'.repeat(stars(phase.score))}<span className="star">{'★'.repeat(3 - stars(phase.score))}</span>
          </div>
          <h2>{stars(phase.score) === 3 ? 'Parfait !' : stars(phase.score) === 2 ? 'Très bien !' : stars(phase.score) === 1 ? 'Bon début !' : 'On s’accroche !'}</h2>
          <p className="muted">{(() => { const ok = Math.round(phase.score * phase.total); return `${ok} bonne${ok > 1 ? 's' : ''} réponse${ok > 1 ? 's' : ''} sur ${phase.total}`; })()} · {Math.round(phase.score * 100)} %</p>
          <div className="lesson-nav center">
            <button className="btn" onClick={() => setPhase({ kind: 'serie', attempt: Date.now() })}>↻ Rejouer la série</button>
            <button className="btn btn-primary" onClick={() => setPhase({ kind: 'savoir' })}>En savoir plus →</button>
          </div>
        </div>
      )}

      {phase.kind === 'savoir' && (
        <>
          <h2 className="section-title">En savoir plus</h2>
          <Anecdotes items={lesson.savoirPlus} />
          <div className="lesson-nav">
            <button className="btn" onClick={() => goTo(0)}>Revoir la leçon</button>
            <Link className="btn btn-primary" to="/cours">Retour aux cours</Link>
          </div>
        </>
      )}
    </div>
  );
}
