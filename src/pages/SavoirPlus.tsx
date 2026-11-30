import { Link, useParams } from 'react-router-dom';
import { lessonById } from '../cours/content';
import { Anecdotes } from '../cours/components/Anecdotes';
import '../cours/cours.css';

export function SavoirPlus() {
  const lesson = lessonById(useParams().id ?? '');
  if (!lesson) return <div className="card"><h1>Leçon introuvable</h1><Link className="btn" to="/cours">Retour aux cours</Link></div>;
  return (
    <div className="lesson">
      <p className="eyebrow">Leçon {lesson.id} · En savoir plus</p>
      <h1>{lesson.titre}</h1>
      <Anecdotes items={lesson.savoirPlus} />
      <div className="lesson-nav">
        <Link className="btn btn-primary" to={`/cours/${lesson.id}`}>Ouvrir la leçon</Link>
        <Link className="btn" to="/cours">Retour aux cours</Link>
      </div>
    </div>
  );
}
