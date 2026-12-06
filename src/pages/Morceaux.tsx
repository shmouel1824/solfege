import { Link } from 'react-router-dom';
import { RESERVE } from '../morceaux/reserve';
import { parseVoix } from '../morceaux/notation';
import '../morceaux/morceaux.css';

export const NIVEAUX_MORCEAUX: Record<number, { titre: string; texte: string }> = {
  1: { titre: 'Premiers morceaux', texte: 'Moins d’une octave, noires et blanches.' },
  2: { titre: 'Premières croches', texte: 'Une octave, croches et notes pointées.' },
  3: { titre: 'Les deux mains', texte: 'Plus d’une octave, une vraie main gauche.' },
  4: { titre: 'Rythmes précis', texte: 'Doubles croches, silences, passages d’une main à l’autre.' },
  5: { titre: 'Pièces complètes', texte: 'Des morceaux entiers.' },
};

export function Morceaux() {
  const niveaux = [...new Set(RESERVE.map((m) => m.niveau))];
  return (
    <div className="morceaux">
      <header className="page-head">
        <h1>Morceaux</h1>
        <p className="muted">
          Des morceaux libres de droits, du plus simple au plus difficile. Choisissez-en un : vous verrez sa partition,
          en clé de sol seule ou avec la main gauche, et vous pourrez l’écouter avant de le jouer.
        </p>
      </header>
      {niveaux.map((n) => (
        <section key={n} className="level">
          <p className="eyebrow">Niveau {n}</p>
          <h2>{NIVEAUX_MORCEAUX[n].titre}</h2>
          <p className="muted">{NIVEAUX_MORCEAUX[n].texte}</p>
          <div className="morceaux-grid">
            {RESERVE.filter((m) => m.niveau === n).map((m) => {
              const mesures = parseVoix(m.mainDroite, m.chiffrage, m.levee).at(-1)!.mesure + 1;
              return (
                <Link key={m.id} to={`/morceaux/${m.id}`} className="card morceau-card">
                  <h3>{m.titre}</h3>
                  <p className="muted">{m.compositeur} · {m.epoque}</p>
                  <p className="morceau-meta"><span className="badge">{m.chiffrage}</span><span>{mesures} mesures</span></p>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
      <p className="muted small">Vous souhaitez un autre morceau ? Demandez-le à Claude : il vérifie qu’il est libre de droits, écrit la partition et l’ajoute à la réserve.</p>
    </div>
  );
}
