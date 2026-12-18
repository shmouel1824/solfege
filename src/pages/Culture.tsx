import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { COMPOSITEURS, EPOQUES, FAMILLES, HISTOIRE, carteParId, compositeurParId } from '../culture/contenu';
import { compositeurDuJour, lireLus, marquerLu, retirerLu, serie, trierParNaissance } from '../culture/progression';
import type { Anecdote, Ecoute, Famille, Question, Source, Statut } from '../culture/types';
import { morceauParId } from '../morceaux/reserve';
import '../culture/culture.css';
import { MotsDuGlossaire } from './Glossaire';
import { Conseils } from '../ui/Astuces';

const CHRONO = trierParNaissance(COMPOSITEURS);
const youtube = (q: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
const STATUTS: Record<Statut, { icone: string; nom: string; aide: string }> = {
  atteste: { icone: '✅', nom: 'Attesté', aide: 'Rapporté par des documents ou des témoins de l’époque.' },
  discute: { icone: '❓', nom: 'Discuté', aide: 'Récit tardif, versions qui divergent ou hypothèse : les historiens ne sont pas d’accord.' },
  legende: { icone: '🎭', nom: 'Légende', aide: 'Histoire célèbre mais démentie, ou sans aucune preuve.' },
};

/** Accueil de la rubrique : le compositeur du jour, la frise, tous les compositeurs. */
export function Culture() {
  const [lus] = useState(() => lireLus());
  const [famille, setFamille] = useState<Famille | 'toutes'>('toutes');
  const jour = compositeurDuJour(COMPOSITEURS);
  const s = serie();
  const nbC = COMPOSITEURS.filter((c) => lus.has(`c:${c.id}`)).length;
  const nbH = HISTOIRE.filter((c) => lus.has(`h:${c.id}`)).length;
  const liste = CHRONO.filter((c) => famille === 'toutes' || c.famille === famille);
  return (
    <div className="culture">
      <header className="culture-tete">
        <h1>🎻 Culture musicale</h1>
        <p className="muted">Un grand musicien chaque jour — sa vie, ses combats, ses œuvres — et l’histoire de la musique en cartes de 5 minutes.</p>
      </header>
      <Conseils sujets={['culture', 'oreille']} titre="Le savais-tu ?" />

      <section className="card du-jour" aria-label="Compositeur du jour">
        <p className="eyebrow">Le compositeur du jour</p>
        <h2>{jour.nom}</h2>
        <p className="muted">{jour.dates} · {jour.pays} · {FAMILLES[jour.famille]}</p>
        <p className="accroche">{jour.accroche}</p>
        <div className="actions">
          <Link className="btn btn-primary" to={`/culture/compositeur/${jour.id}`}>Lire la fiche du jour{lus.has(`c:${jour.id}`) ? ' ✓' : ''}</Link>
          <span className="badge">{s > 0 ? `🔥 ${s} jour${s > 1 ? 's' : ''} d’affilée` : 'Lisez une fiche aujourd’hui pour commencer une série'}</span>
          <span className="badge">{nbC}/{COMPOSITEURS.length} compositeurs · {nbH}/{HISTOIRE.length} cartes</span>
        </div>
      </section>

      <section aria-labelledby="titre-frise">
        <h2 id="titre-frise">📜 L’histoire de la musique</h2>
        <p className="muted">Une carte = 5 minutes de lecture. Suivez la frise de gauche à droite, ou piochez.</p>
        <ol className="frise">
          {EPOQUES.map((e) => {
            const cartes = HISTOIRE.filter((c) => c.epoque === e.id);
            const comp = CHRONO.filter((c) => c.epoque === e.id);
            return (
              <li key={e.id} className="frise-epoque">
                <div className="frise-tete"><strong>{e.nom}</strong><span className="muted">{e.periode}</span></div>
                {cartes.map((c) => (
                  <Link key={c.id} to={`/culture/histoire/${c.id}`} className={`carte-histoire${lus.has(`h:${c.id}`) ? ' lue' : ''}`}>
                    <span>{c.titre}</span>
                    {lus.has(`h:${c.id}`) && <span aria-label="lue"> ✓</span>}
                  </Link>
                ))}
                {comp.length > 0 && (
                  <div className="frise-noms">
                    {comp.map((c) => <Link key={c.id} to={`/culture/compositeur/${c.id}`}>{c.nom.split(' (')[0]}</Link>)}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="titre-tous">
        <h2 id="titre-tous">🎼 Tous les compositeurs</h2>
        <div className="filtres-culture" role="group" aria-label="Famille de musique">
          {(['toutes', ...Object.keys(FAMILLES)] as (Famille | 'toutes')[]).map((f) => (
            <button key={f} className={`chip${famille === f ? ' on' : ''}`} aria-pressed={famille === f} onClick={() => setFamille(f)}>
              {f === 'toutes' ? 'Toutes' : FAMILLES[f]}
            </button>
          ))}
        </div>
        <div className="grid-cards">
          {liste.map((c) => (
            <Link key={c.id} to={`/culture/compositeur/${c.id}`} className="card feature-card compositeur-carte">
              <h3>{c.nom}{lus.has(`c:${c.id}`) && <span className="lu" aria-label="lu"> ✓</span>}</h3>
              <p className="muted">{c.dates} · {FAMILLES[c.famille]}</p>
              <p>{c.accroche}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function BoutonLu({ cle }: { cle: string }) {
  const [lu, setLu] = useState(() => lireLus().has(cle));
  return lu
    ? <button className="btn" onClick={() => { retirerLu(cle); setLu(false); }}>✓ Lu — annuler</button>
    : <button className="btn btn-primary" onClick={() => { marquerLu(cle); setLu(true); }}>J’ai lu ✓</button>;
}

function Quiz({ questions }: { questions: Question[] }) {
  const [rep, setRep] = useState<(number | null)[]>(() => questions.map(() => null));
  const fait = rep.every((r) => r !== null);
  const score = rep.filter((r, i) => r === questions[i].bonne).length;
  return (
    <section className="card quiz" aria-label="Petit quiz">
      <h2>🧠 Petit quiz</h2>
      {questions.map((q, i) => (
        <fieldset key={q.question}>
          <legend>{q.question}</legend>
          <div className="choix">
            {q.choix.map((c, k) => {
              const etat = rep[i] === null ? '' : k === q.bonne ? ' bonne' : rep[i] === k ? ' fausse' : '';
              return <button key={c} className={`btn choix-btn${etat}`} disabled={rep[i] !== null} onClick={() => setRep(rep.map((r, j) => (j === i ? k : r)))}>{c}</button>;
            })}
          </div>
          {rep[i] !== null && <p className={rep[i] === q.bonne ? 'ok' : 'err'}>{rep[i] === q.bonne ? 'Bravo ! ' : 'Pas tout à fait. '}{q.explication}</p>}
        </fieldset>
      ))}
      {fait && <p><strong>{score}/{questions.length}</strong> {score === questions.length ? '— parfait !' : ''}</p>}
    </section>
  );
}

function Ecouter({ liste }: { liste: Ecoute[] }) {
  return (
    <section className="card">
      <h2>🎧 À écouter</h2>
      <ul className="ecouter">
        {liste.map((e) => <li key={e.titre}><a href={youtube(e.recherche)} target="_blank" rel="noopener noreferrer">▶ {e.titre}</a></li>)}
      </ul>
      <p className="muted petit">Les liens ouvrent une recherche YouTube : choisissez l’interprétation qui vous plaît.</p>
    </section>
  );
}

function Morceaux({ liste }: { liste?: { id: string; note: string }[] }) {
  const ok = (liste ?? []).filter((m) => morceauParId(m.id));
  if (!ok.length) return null;
  return (
    <section className="card">
      <h2>🎹 À jouer dans l’application</h2>
      <ul className="ecouter">{ok.map((m) => <li key={m.id}><Link to={`/morceaux/${m.id}`}>{m.note}</Link></li>)}</ul>
    </section>
  );
}

function Sources({ liste }: { liste: Source[] }) {
  return (
    <section className="sources">
      <h2>Sources</h2>
      <ul>{liste.map((s) => <li key={s.titre}>{s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer">{s.titre}</a> : s.titre}</li>)}</ul>
    </section>
  );
}

function Anecdotes({ liste }: { liste: Anecdote[] }) {
  return (
    <section className="card">
      <h2>✨ Anecdotes</h2>
      {liste.map((a) => (
        <article key={a.titre} className={`anecdote ${a.statut}`}>
          <h3>{a.titre} <span className="statut" title={STATUTS[a.statut].aide}>{STATUTS[a.statut].icone} {STATUTS[a.statut].nom}</span></h3>
          <p>{a.texte}</p>
        </article>
      ))}
      <p className="muted petit">✅ attesté par des documents de l’époque · ❓ discuté par les historiens · 🎭 légende sans preuve.</p>
    </section>
  );
}

/** Une nouvelle fiche s'ouvre en haut de page. */
function useHaut(cle?: string) {
  useEffect(() => { try { window.scrollTo(0, 0); } catch { /* jsdom */ } }, [cle]);
}

function Introuvable() {
  return <div className="card"><h1>Page introuvable</h1><Link className="btn" to="/culture">Retour à la culture musicale</Link></div>;
}

export function CultureCompositeur() {
  const { id } = useParams();
  useHaut(id);
  const c = id ? compositeurParId(id) : undefined;
  if (!c) return <Introuvable />;
  const i = CHRONO.findIndex((x) => x.id === c.id);
  const prec = CHRONO[i - 1];
  const suiv = CHRONO[i + 1];
  const cartes = HISTOIRE.filter((h) => h.compositeurs.includes(c.id));
  return (
    <div className="culture fiche" key={c.id}>
      <Link to="/culture" className="retour">← Culture musicale</Link>
      <header className="culture-tete">
        <p className="eyebrow">{FAMILLES[c.famille]} · {EPOQUES.find((e) => e.id === c.epoque)?.nom}</p>
        <h1>{c.nom}</h1>
        <p className="muted">{c.dates} · {c.pays}</p>
        <p className="accroche">{c.accroche}</p>
      </header>
      <section className="card"><h2>📖 Sa vie</h2>{c.vie.map((p) => <p key={p}>{p}</p>)}</section>
      <section className="card combat"><h2>⚔️ Son combat</h2><p>{c.combat}</p></section>
      <Anecdotes liste={c.anecdotes} />
      <Ecouter liste={c.ecouter} />
      <Morceaux liste={c.morceaux} />
      <Quiz key={c.id} questions={c.quiz} />
      {cartes.length > 0 && (
        <p>Son époque en 5 minutes : {cartes.map((h, k) => <span key={h.id}>{k > 0 && ' · '}<Link to={`/culture/histoire/${h.id}`}>{h.titre}</Link></span>)}</p>
      )}
      <MotsDuGlossaire texte={[...c.vie, c.combat, ...c.anecdotes.map((a) => a.texte)].join(' ')} />
      <Sources liste={c.sources} />
      <nav className="fiche-nav" aria-label="Fiches voisines">
        {prec ? <Link className="btn" to={`/culture/compositeur/${prec.id}`}>← {prec.nom}</Link> : <span />}
        <BoutonLu key={c.id} cle={`c:${c.id}`} />
        {suiv ? <Link className="btn" to={`/culture/compositeur/${suiv.id}`}>{suiv.nom} →</Link> : <span />}
      </nav>
    </div>
  );
}

export function CultureHistoire() {
  const { id } = useParams();
  useHaut(id);
  const c = id ? carteParId(id) : undefined;
  if (!c) return <Introuvable />;
  const i = HISTOIRE.findIndex((x) => x.id === c.id);
  const prec = HISTOIRE[i - 1];
  const suiv = HISTOIRE[i + 1];
  return (
    <div className="culture fiche" key={c.id}>
      <Link to="/culture" className="retour">← Culture musicale</Link>
      <header className="culture-tete">
        <p className="eyebrow">Histoire de la musique · carte {i + 1}/{HISTOIRE.length} · ⏱ 5 minutes</p>
        <h1>{c.titre}</h1>
        <p className="muted">{c.periode}</p>
      </header>
      <section className="card">{c.paragraphes.map((p) => <p key={p}>{p}</p>)}</section>
      <section className="card a-retenir"><h2>📌 À retenir</h2><ul>{c.aRetenir.map((a) => <li key={a}>{a}</li>)}</ul></section>
      <Ecouter liste={c.ecouter} />
      <Morceaux liste={c.morceaux} />
      {c.compositeurs.length > 0 && (
        <section className="card">
          <h2>👤 Les musiciens de cette carte</h2>
          <div className="frise-noms">
            {c.compositeurs.map((cid) => compositeurParId(cid)).filter((x) => !!x).map((x) => <Link key={x!.id} to={`/culture/compositeur/${x!.id}`}>{x!.nom}</Link>)}
          </div>
        </section>
      )}
      <Quiz key={c.id} questions={c.quiz} />
      <MotsDuGlossaire texte={c.paragraphes.join(' ')} />
      <Sources liste={c.sources} />
      <nav className="fiche-nav" aria-label="Cartes voisines">
        {prec ? <Link className="btn" to={`/culture/histoire/${prec.id}`}>← {prec.titre}</Link> : <span />}
        <BoutonLu key={c.id} cle={`h:${c.id}`} />
        {suiv ? <Link className="btn" to={`/culture/histoire/${suiv.id}`}>{suiv.titre} →</Link> : <span />}
      </nav>
    </div>
  );
}
