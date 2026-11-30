import { useEffect, useState } from 'react';

export function QcmView({ question, choix, correct, explication, onAnswered }: {
  question: string; choix: string[]; correct: number; explication: string; onAnswered: (juste: boolean) => void;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const answer = (i: number) => {
    if (picked !== null || i >= choix.length) return;
    setPicked(i);
    onAnswered(i === correct);
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const m = e.code.match(/^(?:Digit|Numpad)([1-4])$/);
      if (m) answer(Number(m[1]) - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  return (
    <div className="qcm">
      {question && <p className="qcm-question">{question}</p>}
      <div className="choices">
        {choix.map((c, i) => {
          const cls = picked === null ? '' : i === correct ? 'choice--correct' : i === picked ? 'choice--wrong' : 'choice--dim';
          return (
            <button key={c} className={`choice ${cls}`} onClick={() => answer(i)} disabled={picked !== null && i !== correct && i !== picked}>
              <span className="choice-key" aria-hidden>{i + 1}</span>{c}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className={`feedback ${picked === correct ? 'ok' : 'err'}`} role="status">
          <strong>{picked === correct ? 'Juste !' : 'Pas tout à fait…'}</strong> <span>{explication}</span>
        </div>
      )}
    </div>
  );
}
