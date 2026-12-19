import { useState } from 'react';
import { Staff } from '../../components/Staff/Staff';
import { porteeToStaff } from '../portee';
import type { Question } from '../types';
import { PianoAnswer } from './PianoAnswer';
import { QcmView } from './QcmView';

/** Une question d'exercice : une seule tentative, puis la bonne réponse et l'explication. */
export function QuestionView({ question, onAnswer }: { question: Question; onAnswer: (juste: boolean) => void }) {
  const [result, setResult] = useState<boolean | null>(null);
  const staff = question.portee ? porteeToStaff(question.portee, 520) : null;
  const r = question.reponse;
  return (
    <div className="question">
      <p className="qcm-question">{question.enonce}</p>
      {staff && (
        <div className="screen-staff card">
          <Staff layout={question.portee!.layout} notes={staff.notes} width={520} chiffrage={question.portee!.chiffrage} armure={question.portee!.armure} barlines={staff.barlines} ties={staff.ties} />
        </div>
      )}
      {r.type === 'choix' ? (
        <QcmView question="" choix={r.choix} correct={r.correct} explication={question.explication} onAnswered={onAnswer} />
      ) : (
        <>
          <PianoAnswer attendu={r.attendu} mode={r.mode} octaveExacte={r.octaveExacte} de={r.de} a={r.a} maxTries={1}
            onResult={({ juste }) => { setResult(juste); onAnswer(juste); }} />
          {result !== null && <p className={`feedback ${result ? 'ok' : 'err'}`}>{question.explication}</p>}
        </>
      )}
    </div>
  );
}
