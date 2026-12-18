import { useState } from 'react';
import { Link } from 'react-router-dom';
import { RESERVE } from '../morceaux/reserve';
import { parseVoix } from '../morceaux/notation';
import { correspond, etoilesDuMorceau, lireResultats, notesDuMorceau, type Filtre } from '../morceaux/progression';
import type { Morceau, Version } from '../morceaux/types';
import { lireMaReserve } from '../morceaux/maReserve';
import { midiToPitch, pitchName } from '../theory/pitch';
import '../morceaux/morceaux.css';
import { Conseils, PremiereVisite } from '../ui/Astuces';

export const NIVEAUX_MORCEAUX: Record<number, { titre: string; texte: string }> = {
  1: { titre: 'Premiers morceaux', texte: 'Moins d’une octave, noires et blanches.' },
  2: { titre: 'Premières croches', texte: 'Une octave, croches et notes pointées.' },
  3: { titre: 'Les deux mains', texte: 'Plus d’une octave, une vraie main gauche.' },
  4: { titre: 'Rythmes précis', texte: 'Doubles croches, silences, passages d’une main à l’autre.' },
  5: { titre: 'Pièces complètes', texte: 'Des morceaux entiers.' },
};

const CLE_FILTRE = 'solfege.morceaux.filtre';
const NOTES = Array.from({ length: 108 - 21 + 1 }, (_, i) => 21 + i);
const nom = (midi: number) => pitchName(midiToPitch(midi));

function lireFiltre(): Filtre {
  try { const v = JSON.parse(localStorage.getItem(CLE_FILTRE) ?? '{}'); return v && typeof v === 'object' ? v : {}; } catch { return {}; }
}
function lireVersion(): Version {
  try { return JSON.parse(localStorage.getItem('solfege.morceaux.version') ?? '"sol"') === 'sol-fa' ? 'sol-fa' : 'sol'; } catch { return 'sol'; }
}

export function Morceaux() {
  const [filtre, setFiltre] = useState<Filtre>(lireFiltre);
  const version = lireVersion();
  const resultats = lireResultats();
  const changer = (patch: Partial<Filtre>) => {
    const f = { ...filtre, ...patch };
    for (const k of Object.keys(f) as (keyof Filtre)[]) if (f[k] === undefined || Number.isNaN(f[k])) delete f[k];
    setFiltre(f);
    try { localStorage.setItem(CLE_FILTRE, JSON.stringify(f)); } catch { /* ignore */ }
  };
  const visibles = RESERVE.filter((m) => correspond(m, version, filtre));
  const miens = lireMaReserve().filter((m) => correspond(m, version, filtre));
  const carte = (m: Morceau) => {
    const mesures = parseVoix(m.mainDroite, m.chiffrage, m.levee).at(-1)!.mesure + 1;
    const notes = notesDuMorceau(m, version);
    const etoiles = etoilesDuMorceau(m.id, resultats);
    return (
      <Link key={m.id} to={`/morceaux/${m.id}`} className="card morceau-card">
        <h3>{m.titre}</h3>
        <p className="muted">{m.compositeur} · {m.epoque}</p>
        <p className="morceau-meta">
          <span className="badge">{m.chiffrage}</span><span>{mesures} mesures</span>
          <span>{nom(Math.min(...notes))}–{nom(Math.max(...notes))}</span>
          <span className="morceau-etoiles" aria-label={`${etoiles} étoile(s) sur 3`}>{'★'.repeat(etoiles)}{'☆'.repeat(3 - etoiles)}</span>
        </p>
      </Link>
    );
  };
  const niveaux = [...new Set(visibles.map((m) => m.niveau))];
  const actif = Object.keys(filtre).length > 0;
  return (
    <div className="morceaux">
      <header className="page-head">
        <h1>Morceaux</h1>
        <p className="muted">
          Des morceaux libres de droits, du plus simple au plus difficile. Choisissez-en un : vous verrez sa partition,
          en clé de sol seule ou avec la main gauche, et vous pourrez l’écouter avant de le jouer.
        </p>
      </header>
      <PremiereVisite id="morceaux" titre="Bienvenue dans les Morceaux" lignes={[
        'Choisissez un morceau de votre niveau, écoutez-le avec 🔊 Écouter.',
        'Cliquez sur 🎹 Jouer : « Attendre ma note » pour déchiffrer, « En rythme » quand les notes sont sûres.',
        'Avec votre vrai clavier branché, masquez le piano virtuel et faites défiler la partition (📜).',
      ]} />
      <Conseils sujets={['morceaux', 'piano']} />
      <section className="card morceaux-filtres" aria-label="Filtres">
        <strong>Trouver un morceau à ma portée</strong>
        <label className="field-inline">
          <span>Ma zone : de</span>
          <select aria-label="Note la plus grave" value={filtre.de ?? ''} onChange={(e) => changer({ de: e.target.value ? Number(e.target.value) : undefined })}>
            <option value="">—</option>
            {NOTES.map((n) => <option key={n} value={n}>{nom(n)}</option>)}
          </select>
          <span>à</span>
          <select aria-label="Note la plus aiguë" value={filtre.a ?? ''} onChange={(e) => changer({ a: e.target.value ? Number(e.target.value) : undefined })}>
            <option value="">—</option>
            {NOTES.map((n) => <option key={n} value={n}>{nom(n)}</option>)}
          </select>
        </label>
        <label className="field-inline">
          <span>Longueur maximale</span>
          <select aria-label="Longueur maximale" value={filtre.maxNotes ?? ''} onChange={(e) => changer({ maxNotes: e.target.value ? Number(e.target.value) : undefined })}>
            <option value="">Toutes</option>
            {[20, 40, 60, 100, 150].map((n) => <option key={n} value={n}>{n} notes</option>)}
          </select>
        </label>
        {actif && <button className="btn" onClick={() => { setFiltre({}); try { localStorage.removeItem(CLE_FILTRE); } catch { /* ignore */ } }}>Effacer les filtres</button>}
        <p className="muted small">
          Les filtres regardent la partition telle qu’elle est écrite, en version {version === 'sol' ? 'clé de sol' : 'sol + fa'} ;
          sur la page d’un morceau, vous pourrez encore le déplacer d’une octave ou n’en jouer qu’un extrait.
        </p>
      </section>
      <Link to="/morceaux/que-jouer" className="card morceau-card generateur-carte">
        <h3>🧭 Que jouer ?</h3>
        <p className="muted">Dites où vous en êtes : des morceaux à votre portée (dans la réserve, ou à chercher en MIDI gratuit) et un petit défi.</p>
      </Link>
      <Link to="/morceaux/exercice" className="card morceau-card generateur-carte">
        <h3>🎲 Mélodies d’exercice</h3>
        <p className="muted">Des mélodies inventées à volonté d’après vos réglages (tonalité, zone, rythmes, intervalles), à écouter, jouer et garder.</p>
      </Link>
      <Link to="/morceaux/importer" className="card morceau-card generateur-carte">
        <h3>📥 Importer un fichier MIDI</h3>
        <p className="muted">Vos propres morceaux, depuis un fichier .mid : lus dans votre navigateur, gardés dans « Ma réserve », jamais publiés.</p>
      </Link>
      <Link to="/transcrire" className="card morceau-card generateur-carte">
        <h3>🎙️ Audio → MIDI</h3>
        <p className="muted">L’enregistrement d’un pianiste (mp3, wav…) transformé en partition et en fichier MIDI, dans votre navigateur.</p>
      </Link>
      {miens.length > 0 && (
        <section className="level">
          <p className="eyebrow">Gardées par vous</p>
          <h2>⭐ Ma réserve</h2>
          <div className="morceaux-grid">{miens.map(carte)}</div>
        </section>
      )}
      {visibles.length === 0 && <p className="card">Aucun morceau ne tient dans ces filtres : élargissez votre zone ou la longueur.</p>}
      {niveaux.map((n) => (
        <section key={n} className="level">
          <p className="eyebrow">Niveau {n}</p>
          <h2>{NIVEAUX_MORCEAUX[n].titre}</h2>
          <p className="muted">{NIVEAUX_MORCEAUX[n].texte}</p>
          <div className="morceaux-grid">
            {visibles.filter((m) => m.niveau === n).map(carte)}
          </div>
        </section>
      ))}
      <p className="muted small">Vous souhaitez un autre morceau ? Demandez-le à Claude : il vérifie qu’il est libre de droits, écrit la partition et l’ajoute à la réserve.</p>
    </div>
  );
}
