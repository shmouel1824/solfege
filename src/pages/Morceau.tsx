import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Staff } from '../components/Staff/Staff';
import { loadPiano, playNote, releaseNote, unlockAudio } from '../audio/piano';
import { morceauParId } from '../morceaux/reserve';
import { miseEnPage, LARGEUR_LIGNE } from '../morceaux/mise-en-page';
import type { Version } from '../morceaux/types';
import { NIVEAUX_MORCEAUX } from './Morceaux';
import '../morceaux/morceaux.css';

const CLE_VERSION = 'solfege.morceaux.version';
const CLE_TEMPO = 'solfege.morceaux.tempo';

function lire<T>(cle: string, defaut: T, ok: (v: unknown) => v is T): T {
  try {
    const v = JSON.parse(localStorage.getItem(cle) ?? 'null');
    return ok(v) ? v : defaut;
  } catch { return defaut; }
}
function ecrire(cle: string, v: unknown) {
  try { localStorage.setItem(cle, JSON.stringify(v)); } catch { /* stockage indisponible */ }
}

export function Morceau() {
  const { id } = useParams();
  const m = id ? morceauParId(id) : undefined;
  const [version, setVersion] = useState<Version>(() => lire(CLE_VERSION, 'sol', (v): v is Version => v === 'sol' || v === 'sol-fa'));
  const [tempoPct, setTempoPct] = useState<number>(() => lire(CLE_TEMPO, 100, (v): v is number => typeof v === 'number' && v >= 50 && v <= 120));
  const [enLecture, setEnLecture] = useState(false);
  const [actives, setActives] = useState<Set<string>>(new Set());
  const [video, setVideo] = useState(false);
  const minuteries = useRef<number[]>([]);
  const sonnantes = useRef<Set<number>>(new Set());
  const lignesRef = useRef<(HTMLDivElement | null)[]>([]);

  const partition = useMemo(() => (m ? miseEnPage(m, version) : null), [m, version]);

  const arreter = useCallback(() => {
    minuteries.current.forEach((t) => window.clearTimeout(t));
    minuteries.current = [];
    sonnantes.current.forEach((midi) => releaseNote(midi));
    sonnantes.current.clear();
    setActives(new Set());
    setEnLecture(false);
  }, []);

  useEffect(() => arreter, [arreter, version, id]);

  if (!m || !partition) {
    return (
      <div className="card">
        <h1>Morceau introuvable</h1>
        <Link className="btn" to="/morceaux">Retour aux morceaux</Link>
      </div>
    );
  }

  const ecouter = async () => {
    arreter();
    await unlockAudio().catch(() => {});
    await loadPiano().catch(() => {});
    setEnLecture(true);
    const msParNoire = 60000 / (m.tempo * tempoPct / 100);
    let derniereLigne = -1;
    const plan = (ms: number, f: () => void) => minuteries.current.push(window.setTimeout(f, ms));
    for (const mo of partition.moments) {
      const debut = mo.temps * msParNoire;
      const fin = (mo.temps + mo.duree) * msParNoire;
      plan(debut, () => {
        if (!mo.lieeAvant) mo.midis.forEach((midi) => { playNote(midi); sonnantes.current.add(midi); });
        setActives((s) => new Set([...s, ...mo.ids]));
        if (mo.ligne !== derniereLigne) {
          derniereLigne = mo.ligne;
          lignesRef.current[mo.ligne]?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
        }
      });
      plan(Math.max(debut + 40, fin - 25), () => {
        mo.midis.forEach((midi) => { releaseNote(midi); sonnantes.current.delete(midi); });
        setActives((s) => { const n = new Set(s); mo.ids.forEach((x) => n.delete(x)); return n; });
      });
    }
    plan(partition.total * msParNoire + 200, () => setEnLecture(false));
  };

  const changerVersion = (v: Version) => { setVersion(v); ecrire(CLE_VERSION, v); };
  const changerTempo = (p: number) => { setTempoPct(p); ecrire(CLE_TEMPO, p); };
  const lienYoutube = m.youtube
    ? `https://www.youtube.com/watch?v=${m.youtube.id}`
    : `https://www.youtube.com/results?search_query=${encodeURIComponent(m.rechercheYoutube)}`;

  return (
    <div className="morceau">
      <header className="morceau-head">
        <Link to="/morceaux" className="muted small">← Tous les morceaux</Link>
        <p className="eyebrow">Niveau {m.niveau} · {NIVEAUX_MORCEAUX[m.niveau].titre}</p>
        <h1>{m.titre}</h1>
        <p className="muted">{m.compositeur} · {m.epoque}</p>
        <p>{m.presentation}</p>
      </header>

      <div className="morceau-barre card">
        <div className="segmented" role="radiogroup" aria-label="Version">
          <button role="radio" aria-checked={version === 'sol'} className={version === 'sol' ? 'on' : ''} onClick={() => changerVersion('sol')}>𝄞 Clé de sol</button>
          <button role="radio" aria-checked={version === 'sol-fa'} className={version === 'sol-fa' ? 'on' : ''} onClick={() => changerVersion('sol-fa')}>𝄞 + 𝄢 Sol + fa</button>
        </div>
        <div className="morceau-ecoute">
          {enLecture
            ? <button className="btn" onClick={arreter}>⏹ Arrêter</button>
            : <button className="btn btn-primary" onClick={ecouter}>🔊 Écouter</button>}
          <label className="tempo">
            <span>Tempo : {tempoPct} % <small className="muted">({Math.round(m.tempo * tempoPct / 100)} à la noire)</small></span>
            <input type="range" aria-label="Tempo" min={50} max={120} step={5} value={tempoPct} disabled={enLecture} onChange={(e) => changerTempo(Number(e.target.value))} />
          </label>
        </div>
        <div className="morceau-video">
          <a className="btn" href={lienYoutube} target="_blank" rel="noopener noreferrer">▶ {m.youtube ? 'Voir sur YouTube' : 'Chercher sur YouTube'}</a>
          {m.youtube && <button className="btn" onClick={() => setVideo((v) => !v)}>{video ? 'Masquer la vidéo' : 'Afficher la vidéo ici'}</button>}
        </div>
      </div>

      {video && m.youtube && (
        <div className="morceau-iframe card">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${m.youtube.id}`}
            title={m.youtube.titre}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}

      <section className="partition card" aria-label="Partition">
        {partition.lignes.map((l, i) => (
          <div key={i} className="partition-ligne" ref={(el) => { lignesRef.current[i] = el; }}>
            <span className="numero-mesure">{l.premiereMesure}</span>
            <Staff
              layout={l.layout}
              width={LARGEUR_LIGNE}
              notes={l.notes.map((n) => (actives.has(n.id) ? { ...n, state: 'target' } : n))}
              barlines={l.barlines}
              ties={l.ties}
              chiffrage={l.chiffrage}
              extent={l.extent}
            />
          </div>
        ))}
      </section>

      <footer className="morceau-source muted small">
        <p><strong>Source :</strong> {m.source}</p>
        {m.adaptation && <p><strong>Adaptation :</strong> {m.adaptation}</p>}
        {version === 'sol-fa' && m.accompagnement && <p><strong>Main gauche :</strong> {m.accompagnement}</p>}
        <p>Œuvre du domaine public ; partition écrite pour cette application.</p>
      </footer>
    </div>
  );
}
