import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExempleSonore } from '../glossaire/ExempleSonore';
import { NIVEAUX, THEMES, TERMES, lettre, motDuJour, rechercher, termeParId, termesDans } from '../glossaire/glossaire';
import type { Niveau, Terme, Theme } from '../glossaire/types';
import '../glossaire/glossaire.css';

const youtube = (q: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
const LETTRES = [...new Set(TERMES.map(lettre))];

function Badges({ t }: { t: Terme }) {
  return (
    <span className="badges">
      <span className="badge">{THEMES[t.theme]}</span>
      <span className={`badge niveau-${t.niveau}`}>{NIVEAUX[t.niveau]}</span>
    </span>
  );
}

/** Le mode « cartes » : le terme au recto, la définition au verso. */
function Cartes({ liste, fermer }: { liste: Terme[]; fermer: () => void }) {
  const [ordre] = useState(() => [...liste].sort(() => Math.random() - 0.5));
  const [i, setI] = useState(0);
  const [verso, setVerso] = useState(false);
  const t = ordre[i];
  if (!t) return null;
  const aller = (k: number) => { setI((i + k + ordre.length) % ordre.length); setVerso(false); };
  return (
    <section className="card cartes" aria-label="Cartes de révision">
      <div className="cartes-tete">
        <h2>🃏 Cartes de révision</h2>
        <span className="muted">{i + 1} / {ordre.length}</span>
        <button className="btn" onClick={fermer}>Fermer</button>
      </div>
      <button className={`carte${verso ? ' verso' : ''}`} onClick={() => setVerso(!verso)} aria-label={verso ? 'Montrer le terme' : 'Montrer la définition'}>
        {verso
          ? <><strong>{t.terme}</strong><span>{t.definition}</span><em>{t.exemple}</em></>
          : <><span className="carte-terme">{t.terme}</span><span className="muted petit">Que veut dire ce terme ? Touchez la carte pour la retourner.</span></>}
      </button>
      <div className="cartes-nav">
        <button className="btn" onClick={() => aller(-1)}>← Précédente</button>
        <Link className="btn" to={`/glossaire/${t.id}`}>Ouvrir la fiche</Link>
        <button className="btn btn-primary" onClick={() => aller(1)}>Suivante →</button>
      </div>
    </section>
  );
}

export function Glossaire() {
  const [q, setQ] = useState('');
  const [theme, setTheme] = useState<Theme | null>(null);
  const [niveau, setNiveau] = useState<Niveau | null>(null);
  const [lettreChoisie, setLettre] = useState<string | null>(null);
  const [cartes, setCartes] = useState(false);
  const resultats = useMemo(() => rechercher({ q, theme, niveau, lettre: q ? null : lettreChoisie }), [q, theme, niveau, lettreChoisie]);
  const jour = motDuJour();
  return (
    <div className="glossaire">
      <header>
        <h1>📖 Glossaire</h1>
        <p className="muted">{TERMES.length} termes de musique, des plus courants aux plus rares : une idée claire en quelques secondes, toujours avec un exemple.</p>
      </header>

      <section className="card mot-du-jour" aria-label="Mot du jour">
        <p className="eyebrow">Le mot du jour</p>
        <h2><Link to={`/glossaire/${jour.id}`}>{jour.terme}</Link></h2>
        <p>{jour.definition}</p>
      </section>

      <section className="card recherche">
        <input type="search" placeholder="Chercher un terme (ex. : crescendo, quinte, D.C., rit.)…" value={q} aria-label="Chercher un terme"
          onChange={(e) => setQ(e.target.value)} />
        <nav className="alphabet" aria-label="Index alphabétique">
          <button className={!lettreChoisie ? 'on' : ''} onClick={() => setLettre(null)}>Tout</button>
          {LETTRES.map((l) => <button key={l} className={lettreChoisie === l ? 'on' : ''} aria-pressed={lettreChoisie === l} onClick={() => { setLettre(l); setQ(''); }}>{l}</button>)}
        </nav>
        <div className="filtres-glossaire">
          <select aria-label="Thème" value={theme ?? ''} onChange={(e) => setTheme((e.target.value || null) as Theme | null)}>
            <option value="">Tous les thèmes</option>
            {(Object.keys(THEMES) as Theme[]).map((t) => <option key={t} value={t}>{THEMES[t]}</option>)}
          </select>
          <div className="segmented" role="radiogroup" aria-label="Niveau">
            <button role="radio" aria-checked={!niveau} className={!niveau ? 'on' : ''} onClick={() => setNiveau(null)}>Tous</button>
            {(Object.keys(NIVEAUX) as Niveau[]).map((n) => <button key={n} role="radio" aria-checked={niveau === n} className={niveau === n ? 'on' : ''} onClick={() => setNiveau(n)}>{NIVEAUX[n]}</button>)}
          </div>
          <button className="btn" disabled={!resultats.length} onClick={() => setCartes(true)}>🃏 Réviser en cartes ({resultats.length})</button>
        </div>
      </section>

      {cartes && <Cartes key={resultats.map((t) => t.id).join()} liste={resultats} fermer={() => setCartes(false)} />}

      <p className="muted" aria-live="polite">{resultats.length} terme{resultats.length > 1 ? 's' : ''}</p>
      <ul className="liste-termes">
        {resultats.map((t) => (
          <li key={t.id}>
            <Link to={`/glossaire/${t.id}`}><strong>{t.terme}</strong>{t.notation && <span title="Exemple à écouter"> 🎵</span>}</Link>
            <span className="def">{t.definition}</span>
          </li>
        ))}
      </ul>
      {!resultats.length && <p>Aucun terme trouvé. Essayez un autre mot, ou retirez un filtre.</p>}
    </div>
  );
}

export function GlossaireTerme() {
  const { id } = useParams();
  const t = id ? termeParId(id) : undefined;
  useEffect(() => { try { window.scrollTo(0, 0); } catch { /* jsdom */ } }, [id]);
  if (!t) return <div className="card"><h1>Terme introuvable</h1><Link className="btn" to="/glossaire">Retour au glossaire</Link></div>;
  const i = TERMES.indexOf(t);
  const prec = TERMES[i - 1];
  const suiv = TERMES[i + 1];
  return (
    <div className="glossaire fiche-terme" key={t.id}>
      <Link to="/glossaire" className="retour">← Glossaire</Link>
      <header>
        <h1>{t.terme}</h1>
        {t.aussi && <p className="muted">Aussi : {t.aussi.join(' · ')}</p>}
        <Badges t={t} />
        {t.origine && <p className="origine">Origine : {t.origine}</p>}
      </header>
      <section className="card">
        <p className="definition">{t.definition}</p>
        <p className="exemple"><strong>Exemple :</strong> {t.exemple}</p>
        {t.notation && <ExempleSonore exemple={t.notation} titre={t.id} />}
        {t.ecouter && <p><a href={youtube(t.ecouter.recherche)} target="_blank" rel="noopener noreferrer">▶ Écouter : {t.ecouter.titre}</a></p>}
      </section>
      {t.voir && t.voir.length > 0 && (
        <section className="card">
          <h2>Voir aussi</h2>
          <div className="voir-aussi">{t.voir.map((v) => termeParId(v)).filter((x): x is Terme => !!x).map((x) => <Link key={x.id} to={`/glossaire/${x.id}`}>{x.terme}</Link>)}</div>
        </section>
      )}
      <nav className="fiche-nav" aria-label="Termes voisins">
        {prec ? <Link className="btn" to={`/glossaire/${prec.id}`}>← {prec.terme}</Link> : <span />}
        {suiv ? <Link className="btn" to={`/glossaire/${suiv.id}`}>{suiv.terme} →</Link> : <span />}
      </nav>
    </div>
  );
}

/** Petits liens vers les termes du glossaire présents dans un texte. */
export function MotsDuGlossaire({ texte }: { texte: string }) {
  const termes = useMemo(() => termesDans(texte), [texte]);
  if (!termes.length) return null;
  return (
    <p className="mots-glossaire">
      <span>📖 Dans le glossaire :</span>
      {termes.map((t) => <Link key={t.id} to={`/glossaire/${t.id}`}>{t.terme}</Link>)}
    </p>
  );
}
