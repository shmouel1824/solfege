import { useEffect, useRef, useState } from 'react';
import type { Question } from '../types';
import { QuestionView } from './QuestionView';

export function SerieRunner({ questions, onDone, onAnswer }: {
  questions: Question[];
  onDone: (score: number) => void;
  onAnswer?: (q: Question, juste: boolean) => void;
}) {
  const [index, setIndex] = useState(0);
  const [answered, setAnswered] = useState(false);
  const correct = useRef(0);
  const last = index === questions.length - 1;
  const next = () => {
    if (!answered) return;
    if (last) onDone(correct.current / questions.length);
    else { setIndex((i) => i + 1); setAnswered(false); }
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.code === 'Enter' && answered) { e.preventDefault(); next(); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  return (
    <div className="serie">
      <div className="serie-head">
        <span className="stat-label">Question {index + 1} / {questions.length}</span>
        <div className="progress"><div className="progress-fill" style={{ width: `${(index / questions.length) * 100}%` }} /></div>
      </div>
      <QuestionView key={index} question={questions[index]} onAnswer={(juste) => {
        if (answered) return;
        if (juste) correct.current++;
        setAnswered(true);
        onAnswer?.(questions[index], juste);
      }} />
      <div className="lesson-nav">
        <button className="btn btn-primary" disabled={!answered} onClick={next}>{last ? 'Voir le résultat' : 'Suivant →'}</button>
      </div>
    </div>
  );
}
