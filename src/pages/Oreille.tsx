import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Piano, type KeyMark } from '../components/Piano/Piano';
import { loadPiano, playNote, releaseNote, unlockAudio } from '../audio/piano';
import { Conseils, PremiereVisite } from '../ui/Astuces';
import {
  ACCORDS, EXERCICES, GROUPES, NOMS_INTERVALLES, classe, nomClasse, nomNote, problemes,
  type AccordType, type ExerciceId, type ReglagesOreille, type Sens,
} from '../oreille/oreille';
import { ETAPES, SEUIL, TAILLE_FENETRE, confusionsPrincipales, ecrireProgres, lireProgres, progresVide, reglagesParcours, reussiteRecente } from '../oreille/progres';
import { ecrireReglages, lireReglages } from '../oreille/stockage';
import '../oreille/oreille.css';

const QUESTIONS = [5, 10, 20, 30];
const REECOUTES: { v: number; nom: string }[] = [{ v: -1, nom: 'Illimitées' }, { v: 0, nom: 'Aucune' }, { v: 1, nom: '1' }, { v: 2, nom: '2' }, { v: 3, nom: '3' }];
const SENS: { v: Sens; nom: string }[] = [{ v: 'montant', nom: '↗ Montant' }, { v: 'descendant', nom: '↘ Descendant' }, { v: 'ensemble', nom: '≡ Ensemble' }, { v: 'melange', nom: '🔀 Mélangé' }];

/** Petit groupe de boutons à choix unique. */
function Choix<T extends string | number>({ label, options, valeur, onChange }: { label: string; options: { v: T; nom: string }[]; valeur: T; onChange: (v: T) => void }) {
  return (
    <div className="segmented" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={String(o.v)} role="radio" aria-checked={valeur === o.v} className={valeur === o.v ? 'o-on' : ''} onClick={() => onChange(o.v)}>{o.nom}</button>
      ))}
    </div>
  );
}

export function Oreille() {
  const navigate = useNavigate();
  const [r, setR] = useState<ReglagesOreille>(lireReglages);
  const [progres, setProgres] = useState(lireProgres);
  const [clavierBas, setClavierBas] = useState(() => Math.max(36, Math.min(60, Math.floor(Math.min(...r.notes) / 12) * 12)));
  const etendue = typeof window !== 'undefined' && window.innerWidth < 640 ? 11 : 35;
  const changer = (p: Partial<ReglagesOreille>) => { const n = { ...r, ...p }; setR(n); ecrireReglages(n); };
  const basculerNote = (m: number) => changer({ notes: r.notes.includes(m) ? r.notes.filter((x) => x !== m) : [...r.notes, m].sort((a, b) => a - b) });
  const soucis = problemes(r);
  const commencer = (reglages: ReglagesOreille, parcours?: number) => {
    unlockAudio();
    loadPiano().catch(() => {});
    navigate('/oreille/exercice', { state: { reglages, parcours } });
  };

  const etape = progres.parcours.etape;
  const e = ETAPES[etape];
  const rec = reussiteRecente(progres);
  const marques = new Map<number, KeyMark>(r.notes.map((m) => [m, 'ok']));
  const choixReponses = r.exercice === 'hauteur' || r.exercice === 'intervalle' || r.exercice === 'accord';
  const notesConnues = Object.entries(progres.parNote).map(([c, s]) => ({ c: Number(c), ...s })).filter((s) => s.total > 0).sort((a, b) => a.c - b.c);
  const confusions = confusionsPrincipales(progres);

  return (
    <div className="oreille">
      <section className="oreille-hero">
        <div>
          <p className="eyebrow">Écouter · reconnaître · retrouver</p>
          <h1>👂 Oreille musicale</h1>
          <p>Apprenez à reconnaître les notes à leur son. Un <strong>Do de référence</strong> vous sert de repère : comme les musiciens, vous reconnaissez chaque note par rapport à lui.</p>
        </div>
        <div className="ondes" aria-hidden><span /><span /><span /></div>
      </section>

      <PremiereVisite id="oreille" titre="L’Oreille musicale en trois gestes" lignes={[
        'Écoutez : le Do de référence, puis la note mystère.',
        'Répondez sur votre piano connecté, sur le piano de l’écran ou avec les boutons Do, Ré, Mi…',
        'La correction rejoue la bonne note : comparez, réécoutez, et passez à la suivante.',
      ]} />
      <Conseils sujets={['oreille']} />

      <section className="card o-parcours">
        <div className="parcours-tete">
          <div>
            <p className="eyebrow">🧭 Parcours guidé · étape {etape + 1} sur {ETAPES.length}</p>
            <h2>{e.titre}</h2>
          </div>
          <div className="parcours-etapes" aria-hidden>
            {ETAPES.map((_, i) => <span key={i} className={i < etape ? 'o-faite' : i === etape ? 'o-en-cours' : ''} />)}
          </div>
        </div>
        <p className="o-chips">{[...new Set(e.notes.map((m) => nomClasse(m) + (m >= 72 ? ' aigu' : '')))].map((n) => <span key={n} className="o-chip">{n}</span>)}</p>
        <p className="muted">{e.conseil}</p>
        <div className="parcours-jauge" aria-label={`Réussite récente : ${rec.justes} sur ${rec.total}`}>
          <div style={{ width: `${(rec.justes / TAILLE_FENETRE) * 100}%` }} />
          <span className="o-seuil" style={{ left: `${SEUIL * 100}%` }} />
        </div>
        <p className="o-petit">
          {etape === ETAPES.length - 1
            ? 'Dernière étape : continuez à vous entraîner sur les 12 notes.'
            : `Réussissez ${Math.ceil(SEUIL * TAILLE_FENETRE)} réponses sur les ${TAILLE_FENETRE} dernières pour débloquer l’étape suivante (${rec.justes} sur ${rec.total} pour l’instant).`}
        </p>
        <div className="o-actions">
          <button className="btn btn-primary" onClick={() => commencer(reglagesParcours(etape, r), etape)}>▶ Continuer le parcours</button>
          <Choix label="Répondre avec" valeur={r.reponse} onChange={(v) => changer({ reponse: v })}
            options={[{ v: 'piano', nom: '🎹 Piano' }, { v: 'noms', nom: '🔤 Noms' }]} />
        </div>
      </section>

      <section className="card o-libre">
        <h2>🎛️ Exercice libre</h2>
        <div className="o-exercices" role="radiogroup" aria-label="Exercice">
          {EXERCICES.map((x) => (
            <button key={x.id} role="radio" aria-checked={r.exercice === x.id} className={`o-exercice${r.exercice === x.id ? ' o-on' : ''}`} onClick={() => changer({ exercice: x.id as ExerciceId })}>
              <span className="o-exercice-icone" aria-hidden>{x.icone}</span>
              <strong>{x.titre}</strong>
              <span>{x.resume}</span>
            </button>
          ))}
        </div>

        <div className="o-reglage">
          <h3>Les notes {r.exercice === 'intervalle' || r.exercice === 'accord' ? '(notes de départ)' : 'à entendre'}</h3>
          <p className="muted o-petit">Touchez les touches pour les ajouter ou les retirer, ou prenez un groupe tout prêt.</p>
          <div className="o-groupes">
            {GROUPES.map((g) => (
              <button key={g.id} className={`o-pastille${JSON.stringify(g.notes) === JSON.stringify(r.notes) ? ' o-on' : ''}`} onClick={() => { changer({ notes: g.notes }); setClavierBas(Math.max(36, Math.min(60, Math.floor(Math.min(...g.notes) / 12) * 12))); }}>{g.nom}</button>
            ))}
            <button className="o-pastille" onClick={() => changer({ notes: [] })}>Tout effacer</button>
          </div>
          <div className="clavier-choix">
            <button className="btn" aria-label="Octave plus grave" disabled={clavierBas <= 24} onClick={() => setClavierBas((b) => b - 12)}>◀</button>
            <div className="clavier-choix-piano">
              <Piano low={clavierBas} high={clavierBas + etendue} marks={marques} showLabels
                onNoteOn={(m) => { unlockAudio(); playNote(m, 0.7); basculerNote(m); }} onNoteOff={(m) => releaseNote(m)} />
            </div>
            <button className="btn" aria-label="Octave plus aiguë" disabled={clavierBas >= 84 - etendue} onClick={() => setClavierBas((b) => b + 12)}>▶</button>
          </div>
          <p className="o-petit" aria-live="polite">
            {r.notes.length ? <>Notes choisies ({r.notes.length}) : {r.notes.map(nomNote).join(', ')}</> : 'Aucune note choisie.'}
          </p>
        </div>

        {r.exercice === 'note' && (
          <div className="o-reglage">
            <h3>Combien de notes à la fois ?</h3>
            <Choix label="Notes jouées ensemble" valeur={r.simultanees} onChange={(v) => changer({ simultanees: v })}
              options={[{ v: 1, nom: 'Une note' }, { v: 2, nom: 'Deux ensemble' }, { v: 3, nom: 'Trois ensemble' }]} />
          </div>
        )}
        {r.exercice === 'dictee' && (
          <div className="o-reglage">
            <h3>Longueur de la mélodie</h3>
            <Choix label="Notes de la mélodie" valeur={r.longueur} onChange={(v) => changer({ longueur: v })}
              options={[2, 3, 4, 5, 6].map((v) => ({ v, nom: `${v} notes` }))} />
          </div>
        )}
        {r.exercice === 'intervalle' && (
          <div className="o-reglage">
            <h3>Les intervalles proposés</h3>
            <div className="o-groupes">
              {Object.entries(NOMS_INTERVALLES).map(([d, nom]) => {
                const v = Number(d), on = r.intervalles.includes(v);
                return <button key={d} role="checkbox" aria-checked={on} className={`o-pastille${on ? ' o-on' : ''}`}
                  onClick={() => changer({ intervalles: on ? (r.intervalles.length > 2 ? r.intervalles.filter((x) => x !== v) : r.intervalles) : [...r.intervalles, v].sort((a, b) => a - b) })}>{nom}</button>;
              })}
            </div>
            <h3>Sens</h3>
            <Choix label="Sens de l’intervalle" valeur={r.sens} onChange={(v) => changer({ sens: v })} options={SENS} />
          </div>
        )}
        {r.exercice === 'accord' && (
          <div className="o-reglage">
            <h3>Les accords proposés</h3>
            <div className="o-groupes">
              {(Object.keys(ACCORDS) as AccordType[]).map((a) => {
                const on = r.accords.includes(a);
                return <button key={a} role="checkbox" aria-checked={on} className={`o-pastille${on ? ' o-on' : ''}`}
                  onClick={() => changer({ accords: on ? (r.accords.length > 2 ? r.accords.filter((x) => x !== a) : r.accords) : [...r.accords, a] })}>
                  {ACCORDS[a].nom} <span className="muted">— {ACCORDS[a].couleur}</span></button>;
              })}
            </div>
          </div>
        )}

        <div className="o-reglages-grille">
          <div className="o-reglage">
            <h3>Durée du son : {r.duree.toFixed(1).replace('.', ',')} s</h3>
            <input type="range" aria-label="Durée du son" min={0.4} max={3} step={0.1} value={r.duree} onChange={(ev) => changer({ duree: Number(ev.target.value) })} />
          </div>
          <div className="o-reglage">
            <h3>Réécoutes permises</h3>
            <Choix label="Réécoutes" valeur={r.reecoutes} onChange={(v) => changer({ reecoutes: v })} options={REECOUTES.map((x) => ({ v: x.v, nom: x.nom }))} />
          </div>
          <div className="o-reglage">
            <h3>Do de référence</h3>
            <Choix label="Do de référence" valeur={r.reference} onChange={(v) => changer({ reference: v })}
              options={[{ v: 'chaque', nom: 'Avant chaque question' }, { v: 'debut', nom: 'Au début' }, { v: 'jamais', nom: 'Jamais (défi)' }]} />
          </div>
          {!choixReponses && (
            <div className="o-reglage">
              <h3>Répondre avec</h3>
              <Choix label="Répondre avec" valeur={r.reponse} onChange={(v) => changer({ reponse: v })}
                options={[{ v: 'piano', nom: '🎹 Piano (écran ou connecté)' }, { v: 'noms', nom: '🔤 Boutons Do, Ré, Mi…' }]} />
              {r.reponse === 'piano' && (
                <label className="o-check">
                  <input type="checkbox" checked={r.octaveExacte} onChange={(ev) => changer({ octaveExacte: ev.target.checked })} />
                  <span>Retrouver aussi la bonne <strong>octave</strong></span>
                </label>
              )}
            </div>
          )}
          <div className="o-reglage">
            <h3>Nombre de questions</h3>
            <Choix label="Nombre de questions" valeur={r.questions} onChange={(v) => changer({ questions: v })} options={QUESTIONS.map((v) => ({ v, nom: String(v) }))} />
          </div>
        </div>

        {soucis.length > 0 && <ul className="o-soucis">{soucis.map((s) => <li key={s}>{s}</li>)}</ul>}
        <button className="btn btn-primary o-grand" disabled={soucis.length > 0} onClick={() => commencer(r)}>▶ Commencer</button>
      </section>

      <section className="card o-progres">
        <h2>📈 Mes progrès</h2>
        {notesConnues.length === 0 && !progres.seances.length ? (
          <p className="muted">Vos résultats apparaîtront ici après votre première séance.</p>
        ) : (
          <>
            {notesConnues.length > 0 && (
              <>
                <h3>Réussite par note</h3>
                <div className="o-barres">
                  {notesConnues.map((s) => {
                    const pc = Math.round((s.ok / s.total) * 100);
                    return (
                      <div key={s.c} className="o-barre" title={`${s.ok} sur ${s.total}`}>
                        <div className="o-barre-fond"><div className={`o-barre-niveau${pc >= 85 ? ' o-bien' : pc < 60 ? ' o-faible' : ''}`} style={{ height: `${Math.max(4, pc)}%` }} /></div>
                        <strong>{nomClasse(s.c)}</strong>
                        <span>{pc} %</span>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
            {confusions.length > 0 && (
              <>
                <h3>Notes que vous confondez</h3>
                <ul className="o-confusions">{confusions.map((c) => <li key={c.texte}>{c.texte} <span className="muted">({c.fois} fois)</span></li>)}</ul>
                <p className="muted o-petit">Astuce : faites une séance avec seulement ces deux notes, et chantez-les.</p>
              </>
            )}
            <h3>Par exercice</h3>
            <ul className="o-par-exercice">
              {EXERCICES.filter((x) => progres.parExercice[x.id]?.total).map((x) => {
                const s = progres.parExercice[x.id]!;
                return <li key={x.id}>{x.icone} {x.titre} : <strong>{Math.round((s.ok / s.total) * 100)} %</strong> <span className="muted">({s.ok}/{s.total})</span></li>;
              })}
            </ul>
            {progres.seances.length > 0 && (
              <>
                <h3>Dernières séances</h3>
                <ul className="o-seances">
                  {[...progres.seances].reverse().slice(0, 6).map((s) => (
                    <li key={s.date}>{new Date(s.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })} · {EXERCICES.find((x) => x.id === s.exercice)?.titre}
                      {s.parcours !== undefined ? ` (parcours, étape ${s.parcours + 1})` : ''} : <strong>{s.ok}/{s.total}</strong></li>
                  ))}
                </ul>
              </>
            )}
            <button className="lien" onClick={() => { if (window.confirm('Effacer tous vos résultats d’Oreille musicale (et revenir au début du parcours) ?')) { const v = progresVide(); ecrireProgres(v); setProgres(v); } }}>Effacer mes résultats</button>
          </>
        )}
        <p className="o-petit"><Link to="/aide/oreille">Mode d’emploi de l’Oreille musicale</Link></p>
      </section>
    </div>
  );
}

/** Pour l'affichage : « Do · Mi · Sol » d'une liste de notes. */
export const resumeNotes = (notes: number[]) => [...new Set(notes.map((m) => classe(m)))].map(nomClasse).join(' · ');
