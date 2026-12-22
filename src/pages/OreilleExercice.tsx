import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Piano, type KeyMark } from '../components/Piano/Piano';
import { Staff, type StaffNote } from '../components/Staff/Staff';
import { loadPiano, playNote, releaseNote, unlockAudio } from '../audio/piano';
import { useNoteInput } from '../input/useNoteInput';
import type { Rng } from '../exercise/generator';
import { midiToPitch } from '../theory/pitch';
import type { StaffLayout } from '../theory/clef';
import {
  ACCORDS, AIDE_INTERVALLES, DO_REFERENCE, EXERCICES, classe, corrigerNotes, etenduePiano, nomClasse, nomNote,
  nomsProposes, normaliserReglages, nouvelleQuestion, type Question, type ReglagesOreille,
} from '../oreille/oreille';
import { jouer } from '../oreille/son';
import { ETAPES, avancerParcours, ecrireProgres, lireProgres, noterReponse, noterSeance } from '../oreille/progres';
import { lireReglages } from '../oreille/stockage';
import '../oreille/oreille.css';

type Phase = 'pret' | 'ecoute' | 'reponse' | 'correction' | 'fini';
interface Resultat { question: Question; juste: boolean; donnees: number[]; choix?: number; parNote?: boolean[] }

/** La portée de la correction : les groupes de notes de gauche à droite, une couleur par résultat. */
function PorteeSolution({ q, parNote }: { q: Question; parNote?: boolean[] }) {
  const tous = q.sons.flat();
  const layout: StaffLayout = tous.every((m) => m >= 57) ? 'sol' : tous.every((m) => m <= 64) ? 'fa' : 'grand';
  let k = 0;
  const notes: StaffNote[] = q.sons.flatMap((g, i) => g.map((m) => {
    const j = q.exercice === 'dictee' ? i : q.attendu.indexOf(m);
    const etat = parNote && j >= 0 ? (parNote[j] ? 'ok' : 'err') : 'idle';
    return { id: `s${k++}`, pitch: midiToPitch(m, m % 12 === 10 || m % 12 === 3 || m % 12 === 8 ? 'flat' : 'sharp'), x: 100 + i * 90, state: etat, nom: nomClasse(m) };
  }));
  const largeur = Math.max(260, 150 + q.sons.length * 90);
  return <div className="solution-portee"><div style={{ width: '100%', maxWidth: largeur * 1.15 }}><Staff layout={layout} notes={notes} width={largeur} /></div></div>;
}

export function OreilleExercice({ rng = Math.random }: { rng?: Rng }) {
  const location = useLocation();
  const etat = location.state as { reglages?: ReglagesOreille; parcours?: number } | null;
  const [r] = useState<ReglagesOreille>(() => normaliserReglages(etat?.reglages ?? lireReglages()));
  const parcours = etat?.parcours;
  const [phase, setPhase] = useState<Phase>(etat?.reglages ? 'ecoute' : 'pret');
  const [q, setQ] = useState<Question>(() => nouvelleQuestion(r, rng));
  const [index, setIndex] = useState(0);
  const [reecoutes, setReecoutes] = useState(0);
  const [donnees, setDonnees] = useState<number[]>([]);
  const [resultats, setResultats] = useState<Resultat[]>([]);
  const [marks, setMarks] = useState<Map<number, KeyMark>>(new Map());
  const [nouvelleEtape, setNouvelleEtape] = useState<number | null>(null);
  const lecture = useRef<{ stop(): void } | null>(null);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  const choix = q.choix !== undefined;
  const parPiano = !choix && r.reponse === 'piano';
  const exact = r.octaveExacte && parPiano;
  const [bas, haut] = useMemo(() => etenduePiano(r), [r]);
  const exo = EXERCICES.find((e) => e.id === r.exercice)!;
  const dernier = resultats[resultats.length - 1];

  useEffect(() => { loadPiano().catch(() => {}); return () => lecture.current?.stop(); }, []);

  const ecouter = useCallback((avecReference: boolean, sons?: number[][]) => {
    lecture.current?.stop();
    setPhase((p) => (p === 'correction' || p === 'fini' ? p : 'ecoute'));
    const l = jouer(sons ?? q.sons, r.duree, { reference: avecReference });
    lecture.current = l;
    l.done.then(() => { if (lecture.current === l) setPhase((p) => (p === 'ecoute' ? 'reponse' : p)); });
  }, [q, r.duree]);

  // Chaque nouvelle question se joue d'elle-même (avec le Do de référence si demandé).
  useEffect(() => {
    if (phase !== 'ecoute' || reecoutes !== 0 || donnees.length) return;
    ecouter(r.reference === 'chaque' || (r.reference === 'debut' && index === 0));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const commencer = () => { unlockAudio(); setPhase('ecoute'); ecouter(r.reference !== 'jamais'); };

  const valider = (res: Omit<Resultat, 'question'>) => {
    lecture.current?.stop();
    const complet: Resultat = { question: q, ...res };
    setResultats((rs) => [...rs, complet]);
    let p = lireProgres();
    const paires: [number, number | undefined][] = q.exercice === 'note' || q.exercice === 'dictee'
      ? q.attendu.map((m, i) => [m, q.exercice === 'dictee' ? res.donnees[i] : (res.parNote?.[i] ? m : res.donnees.find((d) => !q.attendu.some((a) => classe(a) === classe(d))))])
      : [];
    p = noterReponse(p, q.exercice, res.juste, paires);
    if (parcours !== undefined) {
      const a = avancerParcours(p, res.juste);
      p = a.progres;
      if (a.monte) setNouvelleEtape(p.parcours.etape);
    }
    ecrireProgres(p);
    const m = new Map<number, KeyMark>();
    if (parPiano) {
      res.donnees.forEach((d) => m.set(d, 'err'));
      q.attendu.forEach((a) => m.set(a, 'ok'));
    }
    setMarks(m);
    setPhase('correction');
  };

  const donneesRef = useRef<number[]>([]);
  donneesRef.current = donnees;
  const repondreNote = (midi: number) => {
    if (phaseRef.current !== 'reponse' && phaseRef.current !== 'ecoute') return;
    const ds = donneesRef.current;
    const deja = ds.findIndex((d) => (exact ? d === midi : classe(d) === classe(midi)));
    // « Quelle note ? » à plusieurs notes : toucher une note déjà choisie la retire.
    if (q.exercice === 'note' && deja >= 0) { const n = ds.filter((_, i) => i !== deja); donneesRef.current = n; setDonnees(n); return; }
    const n = [...ds, midi];
    donneesRef.current = n;
    setDonnees(n);
    if (n.length >= q.attendu.length) {
      const c = corrigerNotes(q, n, exact);
      valider({ juste: c.juste, donnees: n, parNote: c.parNote });
    }
  };

  const noteOn = useCallback((midi: number, velocity = 90) => {
    unlockAudio();
    playNote(midi, velocity / 127);
    if (parPiano) repondreNote(midi);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [parPiano, q, exact]);
  const noteOff = useCallback((midi: number) => releaseNote(midi), []);
  const { midiStatus } = useNoteInput({ onNoteOn: noteOn, onNoteOff: noteOff, enabled: phase !== 'pret' && phase !== 'fini', followOctave: Math.floor(bas / 12) - 2 });

  const suivante = useCallback(() => {
    if (index + 1 >= r.questions) {
      const ok = [...resultats].filter((x) => x.juste).length;
      ecrireProgres(noterSeance(lireProgres(), r.exercice, ok, resultats.length, parcours));
      setPhase('fini');
      return;
    }
    setIndex((i) => i + 1);
    setReecoutes(0);
    setDonnees([]);
    setMarks(new Map());
    setPhase('ecoute');
    setQ((prec) => nouvelleQuestion(r, rng, prec));
  }, [index, r, resultats, parcours, rng]);

  const recommencer = () => {
    unlockAudio();
    setIndex(0); setReecoutes(0); setDonnees([]); setResultats([]); setMarks(new Map()); setNouvelleEtape(null);
    setPhase('ecoute');
    setQ((prec) => nouvelleQuestion(r, rng, prec));
  };

  const reecouter = () => {
    if (r.reecoutes !== -1 && reecoutes >= r.reecoutes) return;
    setReecoutes((n) => n + 1);
    ecouter(false);
  };
  const peutReecouter = r.reecoutes === -1 || reecoutes < r.reecoutes;

  // Raccourcis : Espace = réécouter, Entrée = question suivante.
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(e.target.tagName)) return;
      if (e.code === 'Space' && (phase === 'reponse' || phase === 'ecoute')) { e.preventDefault(); reecouter(); }
      if (e.code === 'Enter' && phase === 'correction') { e.preventDefault(); suivante(); }
    };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  });

  const justes = resultats.filter((x) => x.juste).length;

  if (phase === 'fini') {
    const pc = Math.round((justes / Math.max(1, resultats.length)) * 100);
    const ratees = resultats.filter((x) => !x.juste);
    return (
      <div className="oreille oreille-fin">
        <section className="card o-resultat">
          <p className="eyebrow">{exo.icone} {exo.titre}{parcours !== undefined ? ` · parcours, étape ${parcours + 1}` : ''}</p>
          <h1>{pc >= 90 ? '🌟 Superbe oreille !' : pc >= 70 ? '👏 Très bien !' : pc >= 50 ? '🙂 C’est en bonne voie' : '💪 On continue'}</h1>
          <p className="score-grand"><strong>{justes}</strong> / {resultats.length} <span>({pc} %)</span></p>
          {nouvelleEtape !== null && (
            <div className="etape-debloquee" role="status">🎉 Nouvelle étape débloquée : <strong>{ETAPES[nouvelleEtape].titre}</strong></div>
          )}
          {ratees.length > 0 && (
            <>
              <h2>À réécouter</h2>
              <ul className="o-ratees">
                {ratees.map((x, i) => (
                  <li key={i}>
                    <button className="btn" onClick={() => jouer(x.question.sons, r.duree)}>🔊</button>
                    <span>{x.question.solution}{x.question.choix === undefined && x.donnees.length ? <span className="muted"> — vous : {x.donnees.map((d) => (exact ? nomNote(d) : nomClasse(d))).join(', ')}</span> : null}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
          <div className="o-actions">
            <button className="btn btn-primary" onClick={recommencer}>↻ Recommencer</button>
            <Link className="btn" to="/oreille">← Retour à l’Oreille musicale</Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="oreille oreille-exercice">
      <div className="exercice-barre">
        <Link to="/oreille" className="lien">✕ Arrêter</Link>
        <span className="exercice-titre">{exo.icone} {exo.titre}{parcours !== undefined ? ` · étape ${parcours + 1}` : ''}</span>
        <span className="exercice-score">✓ {justes} · question {Math.min(index + 1, r.questions)}/{r.questions}</span>
      </div>
      <div className="o-progression" aria-hidden><div style={{ width: `${(index / r.questions) * 100}%` }} /></div>

      {phase === 'pret' ? (
        <section className="card ecoute-zone">
          <h1>Prêt à écouter ?</h1>
          <p className="muted">Montez un peu le son. {r.reference !== 'jamais' ? 'Vous entendrez d’abord le Do de référence, puis la question.' : 'Pas de Do de référence : c’est le mode défi.'}</p>
          <button className="btn btn-primary o-grand" onClick={commencer}>▶ Commencer l’écoute</button>
        </section>
      ) : (
        <section className={`card ecoute-zone${phase === 'ecoute' ? ' o-joue' : ''}`}>
          <div className="haut-parleur" aria-hidden>
            <span className="cercle" /><span className="cercle" /><span className="icone">🎧</span>
          </div>
          <p className="o-consigne" aria-live="polite">
            {phase === 'ecoute' ? 'Écoutez…'
              : phase === 'correction' ? (dernier?.juste ? '✓ Juste !' : '✗ Pas tout à fait')
              : q.exercice === 'hauteur' ? 'Laquelle est la plus aiguë ?'
              : q.exercice === 'intervalle' ? 'Quel est cet intervalle ?'
              : q.exercice === 'accord' ? 'Quelle est la couleur de cet accord ?'
              : q.exercice === 'dictee' ? `Rejouez la mélodie (${donnees.length}/${q.attendu.length})`
              : q.attendu.length > 1 ? `Quelles sont ces ${q.attendu.length} notes ? (${donnees.length}/${q.attendu.length})` : 'Quelle est cette note ?'}
          </p>
          <div className="o-actions o-centre">
            <button className="btn" onClick={reecouter} disabled={!peutReecouter || phase === 'correction'}>
              🔊 Réécouter{r.reecoutes > 0 ? ` (${Math.max(0, r.reecoutes - reecoutes)})` : ''}
            </button>
            {r.reference !== 'jamais' && <button className="btn" onClick={() => jouer([[DO_REFERENCE]], r.duree)}>Do de référence</button>}
            {phase !== 'correction' && <button className="lien" onClick={() => valider({ juste: false, donnees })}>Je ne sais pas</button>}
          </div>

          {phase !== 'correction' && choix && (
            <div className="o-choix-reponses">
              {q.choix!.map((c, i) => <button key={c} className="btn o-reponse" onClick={() => valider({ juste: i === q.bonne, donnees: [], choix: i })}>{c}</button>)}
            </div>
          )}
          {phase !== 'correction' && !choix && r.reponse === 'noms' && (
            <div className="o-choix-reponses o-noms">
              {nomsProposes(r).map((c) => (
                <button key={c} className={`btn o-reponse${donnees.some((d) => classe(d) === c) ? ' o-choisi' : ''}`}
                  onClick={() => { unlockAudio(); repondreNote(DO_REFERENCE + c); }}>{nomClasse(c)}</button>
              ))}
            </div>
          )}
          {!choix && donnees.length > 0 && phase !== 'correction' && (
            <p className="o-donnees">Vos notes : {donnees.map((d) => (exact ? nomNote(d) : nomClasse(d))).join(' – ')} <button className="lien" onClick={() => setDonnees([])}>effacer</button></p>
          )}

          {phase === 'correction' && dernier && (
            <div className={`o-correction ${dernier.juste ? 'o-juste' : 'o-faux'}`}>
              <p className="o-solution">{q.solution}</p>
              {!dernier.juste && dernier.choix !== undefined && <p className="muted">Votre réponse : {q.choix![dernier.choix]}</p>}
              {!dernier.juste && !choix && dernier.donnees.length > 0 && <p className="muted">Vos notes : {dernier.donnees.map((d) => (exact ? nomNote(d) : nomClasse(d))).join(' – ')}</p>}
              {q.exercice === 'intervalle' && AIDE_INTERVALLES[Math.abs(q.attendu[1] - q.attendu[0])] && (
                <p className="o-aide">🎵 Pour s’en souvenir : {AIDE_INTERVALLES[Math.abs(q.attendu[1] - q.attendu[0])]}</p>
              )}
              {q.exercice === 'accord' && <p className="o-aide">🎨 {ACCORDS[(Object.keys(ACCORDS) as (keyof typeof ACCORDS)[]).find((a) => ACCORDS[a].nom === q.choix![q.bonne!])!].couleur}</p>}
              <PorteeSolution q={q} parNote={dernier.parNote ?? (q.choix ? q.attendu.map(() => dernier.juste) : undefined)} />
              <div className="o-actions o-centre">
                <button className="btn" onClick={() => jouer(q.sons, r.duree)}>🔊 La bonne réponse</button>
                {!dernier.juste && !choix && dernier.donnees.length > 0 && (
                  <button className="btn" onClick={() => jouer(q.exercice === 'note' ? [dernier.donnees, ...q.sons] : [...dernier.donnees.map((d) => [d]), ...q.sons], r.duree)}>🔁 La mienne, puis la bonne</button>
                )}
                {q.exercice === 'intervalle' && <button className="btn" onClick={() => jouer(q.sons.length === 1 ? q.sons[0].map((m) => [m]) : [q.sons.flat()], r.duree)}>{q.sons.length === 1 ? '🎵 Note par note' : '🎵 Ensemble'}</button>}
                <button className="btn btn-primary" onClick={suivante} autoFocus>{index + 1 >= r.questions ? 'Voir le résultat' : 'Question suivante ➜'}</button>
              </div>
            </div>
          )}
        </section>
      )}

      {parPiano && phase !== 'pret' && (
        <section className="oreille-piano">
          <Piano low={bas} high={haut} marks={marks} showLabels onNoteOn={(m) => noteOn(m)} onNoteOff={noteOff} />
          <p className="muted o-petit o-centre">
            {midiStatus === 'ok' ? '🎹 Clavier connecté : vous pouvez répondre sur votre piano.' : 'Touchez le piano de l’écran, ou utilisez le clavier de l’ordinateur.'}
            {' '}Espace : réécouter · Entrée : question suivante.
          </p>
        </section>
      )}
      {!parPiano && phase !== 'pret' && <p className="muted o-petit o-centre">Espace : réécouter · Entrée : question suivante.</p>}
      {parcours !== undefined && <p className="muted o-petit o-centre">Parcours : {ETAPES[parcours].conseil}</p>}
      {r.reference === 'jamais' && <p className="muted o-petit o-centre">Mode défi : sans Do de référence.</p>}
    </div>
  );
}
