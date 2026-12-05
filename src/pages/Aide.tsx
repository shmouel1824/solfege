import { useEffect } from 'react';
import { Link, NavLink, useParams } from 'react-router-dom';
import { SECTIONS } from '../aide/sections';
import '../aide/aide.css';

/** Sommaire du mode d'emploi. */
export function AideIndex() {
  return (
    <div className="aide">
      <header className="page-head">
        <h1>Mode d’emploi</h1>
        <p className="muted">Tout ce que fait l’application, rubrique par rubrique. Choisissez une page, puis passez de l’une à l’autre avec le menu ou les liens en bas.</p>
      </header>
      <ol className="aide-grid">
        {SECTIONS.map((s, i) => (
          <li key={s.id}>
            <Link to={`/aide/${s.id}`} className="card aide-card">
              <span className="aide-card-num">{i + 1}</span>
              <span className="aide-card-icone" aria-hidden>{s.icone}</span>
              <h2>{s.titre}</h2>
              <p className="muted">{s.resume}</p>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Une page du mode d'emploi, avec le menu et les liens précédent / suivant. */
export function AidePage() {
  const { section } = useParams();
  const i = SECTIONS.findIndex((s) => s.id === section);
  useEffect(() => { window.scrollTo?.(0, 0); }, [section]);
  if (i < 0) {
    return (
      <div className="card">
        <h1>Page introuvable</h1>
        <Link className="btn" to="/aide">Retour au mode d’emploi</Link>
      </div>
    );
  }
  const s = SECTIONS[i];
  const prev = SECTIONS[i - 1];
  const next = SECTIONS[i + 1];
  return (
    <div className="aide aide-layout">
      <nav className="aide-menu card" aria-label="Pages du mode d’emploi">
        <Link to="/aide" className="aide-menu-home">📖 Sommaire</Link>
        <ol>
          {SECTIONS.map((x) => (
            <li key={x.id}><NavLink to={`/aide/${x.id}`}>{x.icone} {x.titre}</NavLink></li>
          ))}
        </ol>
      </nav>
      <article className="aide-article card">
        <p className="eyebrow">Mode d’emploi · {i + 1} / {SECTIONS.length}</p>
        <h1>{s.icone} {s.titre}</h1>
        <p className="aide-resume">{s.resume}</p>
        {s.contenu}
        <nav className="aide-suite" aria-label="Pages voisines">
          {prev ? <Link className="btn" to={`/aide/${prev.id}`}>← {prev.titre}</Link> : <span />}
          {next ? <Link className="btn btn-primary" to={`/aide/${next.id}`}>{next.titre} →</Link> : <Link className="btn" to="/aide">Sommaire</Link>}
        </nav>
      </article>
    </div>
  );
}
