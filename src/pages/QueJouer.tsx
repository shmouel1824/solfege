import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { GENRES, lienRecherche, niveauEleve, SITES_MIDI, suggerer, type Genre, type NiveauEleve, type Rythmes } from '../morceaux/catalogue';
import { morceauParId } from '../morceaux/reserve';
import { lireMaReserve } from '../morceaux/maReserve';
import { loadSettings } from '../storage/settingsStore';
import { midiToPitch, pitchName } from '../theory/pitch';
import { NIVEAUX_MORCEAUX } from './Morceaux';
import '../morceaux/morceaux.css';

const CLE = 'solfege.morceaux.queJouer';
const NOTES = Array.from({ length: 108 - 21 + 1 }, (_, i) => 21 + i);
const nom = (m: number) => pitchName(midiToPitch(m));
const normal = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/gi, '').toLowerCase();
const octaves = (x: number) => (x <= 0.75 ? 'moins d’une octave' : x <= 1 ? 'environ une octave' : `environ ${x.toLocaleString('fr-FR')} octaves`);

function lire(): NiveauEleve {
  const s = loadSettings().settings;
  const defaut: NiveauEleve = { de: s.low, a: s.high, rythmes: 'simples', mains: 'une', genres: [] };
  try { return { ...defaut, ...JSON.parse(localStorage.getItem(CLE) ?? '{}') }; } catch { return defaut; }
}

export function QueJouer() {
  const [n, setN] = useState<NiveauEleve>(lire);
  const changer = (patch: Partial<NiveauEleve>) => {
    const v = { ...n, ...patch };
    setN(v);
    try { localStorage.setItem(CLE, JSON.stringify(v)); } catch { /* ignore */ }
  };
  const miens = useMemo(() => lireMaReserve(), []);
  const dansMaReserve = (titre: string) => miens.find((m) => normal(m.titre) === normal(titre));
  const lienJouer = (e: { reserve?: string; titre: string }) => (e.reserve ? `/morceaux/${e.reserve}` : dansMaReserve(e.titre) ? `/morceaux/${dansMaReserve(e.titre)!.id}` : null);
  const suggestions = useMemo(() => suggerer(n, (id) => !!morceauParId(id) || miens.some((m) => m.id === id)), [n, miens]);
  const niv = niveauEleve(n);
  const genres = n.genres ?? [];
  const basculer = (g: Genre) => changer({ genres: genres.includes(g) ? genres.filter((x) => x !== g) : [...genres, g] });

  const section = (cat: 'portee' | 'defi') => {
    const liste = suggestions.filter((s) => s.categorie === cat);
    if (!liste.length) return null;
    return (
      <section className="level">
        <h2>{cat === 'portee' ? '✅ À votre portée' : '🚀 Un petit défi'}</h2>
        <div className="morceaux-grid">
          {liste.map(({ entree: e }) => {
            const jouer = lienJouer(e);
            return (
              <article key={e.id} className="card morceau-card suggestion">
                <h3>{e.titre}</h3>
                <p className="muted">{e.compositeur}</p>
                <p className="morceau-meta">
                  <span className="badge">{GENRES[e.genre]}</span>
                  <span>Niveau {e.niveau}</span>
                  <span>{e.mains === 'une' ? 'une main' : 'deux mains'}</span>
                </p>
                {!e.reserve && <p className="muted small">Main droite : {octaves(e.etendue)} (estimation)</p>}
                {jouer ? (
                  <Link className="btn btn-primary" to={jouer}>▶ Jouer maintenant</Link>
                ) : e.libre ? (
                  <>
                    <p className="small">Libre de droits — cherchez son MIDI, puis <Link to="/morceaux/importer">importez-le</Link> :</p>
                    <div className="liens-midi">
                      {SITES_MIDI.map((s) => (
                        <a key={s.domaine} className="btn" href={lienRecherche(s.domaine, e.recherche)} target="_blank" rel="noopener noreferrer" title={s.note}>🔎 {s.nom}</a>
                      ))}
                    </div>
                    <p className="muted small">Ou demandez à Claude de l’ajouter à la réserve, partition vérifiée.</p>
                  </>
                ) : (
                  <p className="small protege">
                    Œuvre protégée : pas de MIDI gratuit fiable. Achetez le fichier ou la partition, puis <Link to="/morceaux/importer">importez-le</Link>.
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </section>
    );
  };

  return (
    <div className="morceaux">
      <header className="page-head">
        <Link to="/morceaux" className="muted small">← Tous les morceaux</Link>
        <h1>🧭 Que jouer ?</h1>
        <p className="muted">Dites où vous en êtes : l’application vous propose des morceaux à votre portée, et un petit défi.</p>
      </header>

      <section className="card morceaux-filtres" aria-label="Mon niveau">
        <label className="field-inline">
          <span>Les notes que je lis : de</span>
          <select aria-label="Note la plus grave" value={n.de} onChange={(e) => changer({ de: Number(e.target.value) })}>
            {NOTES.map((x) => <option key={x} value={x}>{nom(x)}</option>)}
          </select>
          <span>à</span>
          <select aria-label="Note la plus aiguë" value={n.a} onChange={(e) => changer({ a: Number(e.target.value) })}>
            {NOTES.map((x) => <option key={x} value={x}>{nom(x)}</option>)}
          </select>
        </label>
        <label className="field-inline">
          <span>Rythmes que je connais</span>
          <select aria-label="Rythmes" value={n.rythmes} onChange={(e) => changer({ rythmes: e.target.value as Rythmes })}>
            <option value="simples">Noires et blanches</option>
            <option value="croches">+ croches</option>
            <option value="pointees">+ notes pointées</option>
            <option value="tout">Tous, y compris doubles croches</option>
          </select>
        </label>
        <label className="field-inline">
          <span>Je joue</span>
          <select aria-label="Mains" value={n.mains} onChange={(e) => changer({ mains: e.target.value as 'une' | 'deux' })}>
            <option value="une">D’une main</option>
            <option value="deux">Des deux mains</option>
          </select>
        </label>
        <div className="genres" role="group" aria-label="Genres">
          <span className="muted small">Genres (aucun coché = tous) :</span>
          {(Object.keys(GENRES) as Genre[]).map((g) => (
            <label key={g} className="check">
              <input type="checkbox" checked={genres.includes(g)} onChange={() => basculer(g)} />
              <span>{GENRES[g]}</span>
            </label>
          ))}
        </div>
        <p className="muted small">
          Votre niveau estimé : <strong>{niv} · {NIVEAUX_MORCEAUX[niv].titre}</strong>. La zone est reprise de votre Lecture de notes ; changez-la si besoin.
          Pour les morceaux qui ne sont pas dans la réserve, la difficulté et l’étendue sont des estimations.
        </p>
      </section>

      {suggestions.length === 0 && <p className="card">Aucun morceau ne correspond : élargissez votre zone, ajoutez des rythmes ou des genres.</p>}
      {section('portee')}
      {section('defi')}

      <section className="card sites-midi">
        <h2 className="section-title">Les sites de MIDI gratuits</h2>
        <ul>
          {SITES_MIDI.map((s) => <li key={s.domaine}><a href={`https://www.${s.domaine}`} target="_blank" rel="noopener noreferrer">{s.nom}</a> — {s.note}</li>)}
        </ul>
        <p className="muted small">Les boutons 🔎 lancent une recherche limitée à chaque site. Téléchargez le fichier .mid, puis importez-le dans l’application.</p>
      </section>
    </div>
  );
}
