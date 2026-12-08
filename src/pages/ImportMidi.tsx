import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { analyserMidi, convertirMidi, type AnalyseMidi, type OptionsImport } from '../morceaux/importMidi';
import { garder } from '../morceaux/maReserve';
import { midiToPitch, pitchName } from '../theory/pitch';
import { MorceauVue } from './Morceau';
import '../morceaux/morceaux.css';

const nom = (m?: number) => (m === undefined ? '' : pitchName(midiToPitch(m)));

/** Choix par défaut : deux pistes → la plus aiguë à droite ; une seule → séparée à Do3. */
function choixInitial(a: AnalyseMidi): Pick<OptionsImport, 'droite' | 'gauche'> {
  const pleines = a.pistes.filter((p) => p.notes > 0);
  if (pleines.length === 0) return { droite: 0, gauche: null };
  if (pleines.length === 1) return { droite: pleines[0].index, gauche: 'separer' };
  const tri = [...pleines].sort((x, y) => (y.grave! + y.aigu!) - (x.grave! + x.aigu!));
  return { droite: tri[0].index, gauche: tri[1].index };
}

export function ImportMidi() {
  const [fichier, setFichier] = useState<{ nom: string; data: Uint8Array } | null>(null);
  const [analyse, setAnalyse] = useState<AnalyseMidi | null>(null);
  const [options, setOptions] = useState<Pick<OptionsImport, 'droite' | 'gauche' | 'grille'>>({ droite: 0, gauche: null, grille: 'dc' });
  const [titre, setTitre] = useState('');
  const [erreur, setErreur] = useState<string | null>(null);
  const [garde, setGarde] = useState<string | null>(null);

  const charger = async (f: File) => {
    setErreur(null); setGarde(null); setAnalyse(null);
    try {
      const data = new Uint8Array(await f.arrayBuffer());
      const a = analyserMidi(data);
      setFichier({ nom: f.name, data });
      setAnalyse(a);
      setOptions({ ...choixInitial(a), grille: 'dc' });
      setTitre(f.name.replace(/\.(mid|midi)$/i, ''));
    } catch (e) {
      setFichier(null);
      setErreur((e as Error).message);
    }
  };

  const resultat = useMemo(() => {
    if (!fichier || !analyse) return null;
    try { return convertirMidi(fichier.data, { ...options, titre, nomFichier: fichier.nom }); } catch (e) { return { erreur: (e as Error).message }; }
  }, [fichier, analyse, options, titre]);

  const changer = (patch: Partial<typeof options>) => { setOptions((o) => ({ ...o, ...patch })); setGarde(null); };
  const pistes = analyse?.pistes.filter((p) => p.notes > 0) ?? [];

  return (
    <div className="generateur">
      <header className="page-head">
        <Link to="/morceaux" className="muted small">← Tous les morceaux</Link>
        <h1>📥 Importer un fichier MIDI</h1>
        <p className="muted">
          Choisissez un fichier MIDI (.mid) qui vous appartient : l’application le lit <strong>dans votre navigateur</strong> — il n’est envoyé nulle part —
          et en fait une partition à écouter et à jouer. Gardez-la dans « Ma réserve » pour la retrouver.
        </p>
      </header>

      <section className="card generateur-reglages" aria-label="Fichier et pistes">
        <label className="field-inline">
          <span>Fichier</span>
          <input aria-label="Fichier MIDI" type="file" accept=".mid,.midi,audio/midi,audio/x-midi" onChange={(e) => e.target.files?.[0] && charger(e.target.files[0])} />
        </label>
        {analyse && (
          <>
            <label className="field-inline">
              <span>Main droite</span>
              <select aria-label="Main droite" value={Array.isArray(options.droite) ? options.droite[0] : options.droite} onChange={(e) => changer({ droite: Number(e.target.value) })}>
                {pistes.map((p) => <option key={p.index} value={p.index}>{p.nom} ({p.notes} notes, {nom(p.grave)}–{nom(p.aigu)})</option>)}
              </select>
            </label>
            <label className="field-inline">
              <span>Main gauche</span>
              <select aria-label="Main gauche" value={options.gauche === null ? 'aucune' : String(options.gauche)}
                onChange={(e) => changer({ gauche: e.target.value === 'aucune' ? null : e.target.value === 'separer' ? 'separer' : Number(e.target.value) })}>
                <option value="aucune">Aucune</option>
                <option value="separer">Même piste : les notes sous Do3</option>
                {pistes.filter((p) => p.index !== options.droite).map((p) => <option key={p.index} value={p.index}>{p.nom} ({p.notes} notes, {nom(p.grave)}–{nom(p.aigu)})</option>)}
              </select>
            </label>
            <label className="field-inline">
              <span>Précision</span>
              <select aria-label="Précision" value={options.grille} onChange={(e) => changer({ grille: e.target.value as 'dc' | 'c' })}>
                <option value="dc">À la double croche</option>
                <option value="c">À la croche (plus simple à lire)</option>
              </select>
            </label>
            <p className="muted small">Mesure du fichier : {analyse.chiffrage} · tempo : {Math.round(analyse.tempo)} à la noire. Si la partition paraît trop chargée, essayez « à la croche ».</p>
          </>
        )}
      </section>

      {erreur && <p className="card errors" role="alert">{erreur}</p>}
      {resultat && 'erreur' in resultat && <p className="card errors" role="alert">{resultat.erreur}</p>}
      {resultat && 'morceau' in resultat && (
        <>
          {resultat.avertissements.map((a) => <p key={a} className="card aide-attention" role="status">{a}</p>)}
          <MorceauVue
            key={`${resultat.morceau.id}-${titre}`}
            m={resultat.morceau}
            retour={false}
            actions={(
              <div className="garder">
                <input aria-label="Titre" value={titre} onChange={(e) => { setTitre(e.target.value); setGarde(null); }} />
                <button className="btn" onClick={() => setGarde(garder(resultat.morceau, titre).id)}>⭐ Garder dans ma réserve</button>
                {garde && <span role="status">Gardé ! <Link to={`/morceaux/${garde}`}>Le voir dans « Ma réserve »</Link></span>}
              </div>
            )}
          />
        </>
      )}
    </div>
  );
}
