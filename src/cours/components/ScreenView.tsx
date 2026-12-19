import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Staff } from '../../components/Staff/Staff';
import { Piano, type KeyMark } from '../../components/Piano/Piano';
import { playNote, releaseNote, unlockAudio } from '../../audio/piano';
import { parsePitch, pitchToMidi } from '../../theory/pitch';
import { porteeToStaff } from '../portee';
import { pianoRange } from '../generators/util';
import type { Ecran } from '../types';
import { PianoAnswer } from './PianoAnswer';
import { QcmView } from './QcmView';
import { EcouteButton } from './EcouteButton';
import '../cours.css';

const midiOf = (s: string) => pitchToMidi(parsePitch(s));

export function ecranHasPiano(e: Ecran): boolean {
  return Boolean(e.piano || e.defi);
}

/** Texte avec **gras** et *italique* (seules mises en forme prises en charge). */
export function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((p, i) => {
    if (p.startsWith('**') && p.endsWith('**') && p.length > 4) return <strong key={i}>{p.slice(2, -2)}</strong>;
    if (p.startsWith('*') && p.endsWith('*') && p.length > 2) return <em key={i}>{p.slice(1, -1)}</em>;
    return p;
  });
  return <>{parts}</>;
}

const STAFF_W = 640;

export function ScreenView({ ecran, onReady }: { ecran: Ecran; onReady: (ready: boolean) => void }) {
  const [step, setStep] = useState<number | null>(null);
  const [shown, setShown] = useState(ecran.portee?.animation === 'successive' ? 0 : Infinity);
  const interactive = Boolean(ecran.defi || ecran.qcm);

  useEffect(() => { onReady(!interactive); }, [ecran.id]);
  useEffect(() => {
    if (ecran.portee?.animation !== 'successive') return;
    const total = ecran.portee.notes.length;
    setShown(0);
    const t = setInterval(() => setShown((s) => { if (s >= total) { clearInterval(t); return s; } return s + 1; }), 450);
    return () => clearInterval(t);
  }, [ecran.id]);

  const staff = useMemo(() => (ecran.portee ? porteeToStaff(ecran.portee, STAFF_W) : null), [ecran]);
  // Pendant l'écoute, l'étape i correspond à la i-ème note qui sonne : on saute les notes liées à la précédente.
  const sounding = useMemo(() => {
    const ns = ecran.portee?.notes ?? [];
    const tied = new Set((ecran.portee?.liaisons ?? []).filter(([a, b]) => ns[a]?.note === ns[b]?.note).map(([, b]) => b));
    return (ecran.portee?.notes ?? []).map((_, i) => i).filter((i) => !tied.has(i) && !ns[i].ensemble);
  }, [ecran]);
  const litIndex = step === null ? null : sounding[step] ?? null;
  // une note jouée « ensemble » s'allume avec celle qu'elle accompagne
  const allumee = (i: number) => {
    if (litIndex === null) return false;
    let j = i;
    while (j > 0 && ecran.portee?.notes[j].ensemble) j--;
    return j === litIndex;
  };
  const staffNotes = staff?.notes
    .map((n, i) => (i < shown ? (allumee(i) ? { ...n, highlight: true } : n) : { ...n, state: 'hidden' as const }));

  const demo = ecran.piano;
  const demoMarks = useMemo(() => new Map<number, KeyMark>((demo?.illuminer ?? []).map((n) => [midiOf(n), 'hint'])), [demo]);
  const defiRange = ecran.defi
    ? (ecran.defi.piano
      ? { de: midiOf(ecran.defi.piano.de), a: midiOf(ecran.defi.piano.a) }
      : pianoRange(Math.min(...ecran.defi.attendu.map(midiOf)), Math.max(...ecran.defi.attendu.map(midiOf))))
    : null;
  const attendu = useMemo(() => ecran.defi?.attendu.map(midiOf) ?? [], [ecran]);
  const [defiDone, setDefiDone] = useState<boolean | null>(null);

  return (
    <div className="screen">
      {ecran.titre && <h2 className="screen-title">{ecran.titre}</h2>}
      {ecran.texte && <p className="screen-text"><RichText text={ecran.texte} /></p>}
      {staff && staffNotes && (
        <div className="screen-staff card">
          <Staff layout={ecran.portee!.layout} notes={staffNotes} width={STAFF_W} chiffrage={ecran.portee!.chiffrage} armure={ecran.portee!.armure} barlines={staff.barlines} ties={staff.ties} />
        </div>
      )}
      {ecran.ecoute && <EcouteButton spec={ecran.ecoute} onStep={setStep} />}
      {demo && !ecran.defi && (
        <Piano low={midiOf(demo.de)} high={midiOf(demo.a)} marks={demoMarks} showLabels={demo.etiquettes}
          onNoteOn={(m) => { unlockAudio(); playNote(m, 0.7); }} onNoteOff={releaseNote} />
      )}
      {ecran.defi && defiRange && (
        <div className="defi">
          <p className="defi-consigne"><span className="defi-badge">À toi de jouer</span> <RichText text={ecran.defi.consigne} /></p>
          <PianoAnswer
            attendu={attendu} mode={ecran.defi.mode} octaveExacte={ecran.defi.octaveExacte ?? true}
            de={defiRange.de} a={defiRange.a} maxTries={3}
            onResult={(r) => { setDefiDone(r.juste); onReady(true); }}
          />
          {defiDone === false && ecran.defi.explication && <p className="feedback err">{ecran.defi.explication}</p>}
          {defiDone === true && ecran.defi.explication && <p className="feedback ok">{ecran.defi.explication}</p>}
        </div>
      )}
      {ecran.qcm && (
        <QcmView {...ecran.qcm} onAnswered={() => onReady(true)} />
      )}
    </div>
  );
}
