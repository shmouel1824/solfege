import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { genererMelodie, REGLAGES_GENERATEUR, TONALITES, type ReglagesGenerateur, type Tonalite } from '../morceaux/generateur';
import { garder } from '../morceaux/maReserve';
import { midiToPitch, pitchName } from '../theory/pitch';
import { MorceauVue } from './Morceau';
import '../morceaux/morceaux.css';

const CLE = 'solfege.morceaux.generateur';
const NOTES = Array.from({ length: 108 - 21 + 1 }, (_, i) => 21 + i);
const nouvelleGraine = () => 1 + Math.floor(Math.random() * 99999);

function lireReglages(): ReglagesGenerateur {
  try {
    const v = { ...REGLAGES_GENERATEUR, ...JSON.parse(localStorage.getItem(CLE) ?? '{}') };
    return v;
  } catch { return REGLAGES_GENERATEUR; }
}

export function Generateur() {
  const [r, setR] = useState<ReglagesGenerateur>(lireReglages);
  const [graine, setGraine] = useState(nouvelleGraine);
  const [titre, setTitre] = useState('');
  const [garde, setGarde] = useState<string | null>(null);
  const changer = (patch: Partial<ReglagesGenerateur>) => {
    const n = { ...r, ...patch };
    setR(n);
    setGarde(null);
    try { localStorage.setItem(CLE, JSON.stringify(n)); } catch { /* ignore */ }
  };
  const resultat = useMemo(() => {
    try { return { m: genererMelodie(r, graine) }; } catch (e) { return { erreur: (e as Error).message }; }
  }, [r, graine]);

  return (
    <div className="generateur">
      <header className="page-head">
        <Link to="/morceaux" className="muted small">← Tous les morceaux</Link>
        <h1>🎲 Mélodies d’exercice</h1>
        <p className="muted">
          Des mélodies inventées à volonté (sans IA), d’après vos réglages. Écoutez-les, jouez-les comme un morceau,
          et gardez celles qui vous plaisent dans « Ma réserve ».
        </p>
      </header>

      <section className="card generateur-reglages" aria-label="Réglages du générateur">
        <label className="field-inline">
          <span>Tonalité</span>
          <select aria-label="Tonalité" value={r.tonalite} onChange={(e) => changer({ tonalite: e.target.value as Tonalite })}>
            {(Object.keys(TONALITES) as Tonalite[]).map((t) => <option key={t} value={t}>{TONALITES[t].nom}</option>)}
          </select>
        </label>
        <label className="field-inline">
          <span>Zone : de</span>
          <select aria-label="De" value={r.de} onChange={(e) => changer({ de: Number(e.target.value) })}>
            {NOTES.map((n) => <option key={n} value={n}>{pitchName(midiToPitch(n))}</option>)}
          </select>
          <span>à</span>
          <select aria-label="À" value={r.a} onChange={(e) => changer({ a: Number(e.target.value) })}>
            {NOTES.map((n) => <option key={n} value={n}>{pitchName(midiToPitch(n))}</option>)}
          </select>
        </label>
        <label className="field-inline">
          <span>Mesures</span>
          <select aria-label="Mesures" value={r.mesures} onChange={(e) => changer({ mesures: Number(e.target.value) as 4 | 8 | 16 })}>
            {[4, 8, 16].map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </label>
        <label className="field-inline">
          <span>Mesure</span>
          <select aria-label="Mesure" value={r.chiffrage} onChange={(e) => changer({ chiffrage: e.target.value as ReglagesGenerateur['chiffrage'] })}>
            {['2/4', '3/4', '4/4'].map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
        <label className="field-inline">
          <span>Rythmes</span>
          <select aria-label="Rythmes" value={r.rythmes} onChange={(e) => changer({ rythmes: e.target.value as ReglagesGenerateur['rythmes'] })}>
            <option value="simples">Noires et blanches</option>
            <option value="croches">+ croches</option>
            <option value="pointees">+ notes pointées</option>
          </select>
        </label>
        <label className="field-inline">
          <span>Intervalles</span>
          <select aria-label="Intervalles" value={r.intervalles} onChange={(e) => changer({ intervalles: e.target.value as ReglagesGenerateur['intervalles'] })}>
            <option value="voisines">Notes voisines</option>
            <option value="tierces">Petits sauts (tierce)</option>
            <option value="quintes">Sauts jusqu’à la quinte</option>
          </select>
        </label>
        <div className="generateur-graine">
          <button className="btn btn-primary" onClick={() => { setGraine(nouvelleGraine()); setGarde(null); setTitre(''); }}>🎲 Nouvelle mélodie</button>
          <label className="field-inline">
            <span>N°</span>
            <input aria-label="Numéro de la mélodie" type="number" min={1} max={99999} value={graine}
              onChange={(e) => { const n = Number(e.target.value); if (Number.isInteger(n) && n >= 1) { setGraine(n); setGarde(null); } }} />
          </label>
        </div>
      </section>

      {'erreur' in resultat ? (
        <p className="card errors" role="alert">{resultat.erreur}</p>
      ) : (
        <MorceauVue
          key={resultat.m.id}
          m={resultat.m}
          retour={false}
          actions={(
            <div className="garder">
              <input aria-label="Titre" placeholder={resultat.m.titre} value={titre} onChange={(e) => setTitre(e.target.value)} />
              <button className="btn" onClick={() => setGarde(garder(resultat.m, titre).id)}>⭐ Garder dans ma réserve</button>
              {garde && <span role="status">Gardée ! <Link to={`/morceaux/${garde}`}>La voir dans « Ma réserve »</Link></span>}
            </div>
          )}
        />
      )}
    </div>
  );
}
