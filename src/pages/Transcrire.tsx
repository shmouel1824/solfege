import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { convertirMidi } from '../morceaux/importMidi';
import { garder } from '../morceaux/maReserve';
import { midiToPitch, pitchName } from '../theory/pitch';
import { decoderAudio, transcrire } from '../transcription/moteur';
import { analyserPulsation, premierTemps, suivreTemps, tempsDepuisTapes, type NoteBrute } from '../transcription/pulsation';
import { notesGardees, quantifier, tempoMedian, tempsParMesure, type ChiffrageTranscription } from '../transcription/quantifier';
import { garderDerniere, lireDerniere } from '../transcription/stockage';
import { MorceauVue } from './Morceau';
import '../morceaux/morceaux.css';
import '../transcription/transcrire.css';
import { Conseils, PremiereVisite } from '../ui/Astuces';

const nom = (m: number) => pitchName(midiToPitch(m));
const duree2 = (ms: number) => { const s = Math.round(ms / 1000); return s < 60 ? `${s} s` : `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')} s`; };
/** Temps restant estimé, d'après la vitesse des tranches déjà écoutées. */
function restant(e: { fait: number; total: number; debutEcoute: number | null }): string | null {
  if (!e.debutEcoute || e.fait < 1) return null;
  return duree2(((Date.now() - e.debutEcoute) / e.fait) * (e.total - e.fait));
}
const CHIFFRAGES: ChiffrageTranscription[] = ['4/4', '3/4', '2/4', '6/8'];

type Etat =
  | { etape: 'vide' }
  | { etape: 'pret'; audio: AudioBuffer }
  | { etape: 'calcul'; audio: AudioBuffer; fait: number; total: number; moteur: string | null; debut: number; debutEcoute: number | null }
  | { etape: 'fini' };

export function Transcrire() {
  const [etat, setEtat] = useState<Etat>({ etape: 'vide' });
  const [url, setUrl] = useState<string | null>(null);
  const [titre, setTitre] = useState('');
  const [duree, setDuree] = useState(0);
  const [notes, setNotes] = useState<NoteBrute[] | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const annuler = useRef(false);
  const [limite, setLimite] = useState<number>(Infinity);
  const [, setTic] = useState(0);
  const derniere = useMemo(() => lireDerniere(), []);

  // réglages de pulsation et de nettoyage
  const [chiffrage, setChiffrage] = useState<ChiffrageTranscription>('4/4');
  const [bpm, setBpm] = useState(90);
  const [tapes, setTapes] = useState<number[] | null>(null);
  const [decalage, setDecalage] = useState(0);
  const [grille, setGrille] = useState<'c' | 'dc'>('dc');
  const [durees, setDurees] = useState<'partition' | 'jouees'>('partition');
  const [separation, setSeparation] = useState(60);
  const [velociteMin, setVelociteMin] = useState(0);
  const [dureeMinMs, setDureeMinMs] = useState(0);
  const [exclues, setExclues] = useState<Set<number>>(new Set());
  const [garde, setGarde] = useState<string | null>(null);

  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);
  useEffect(() => {
    if (etat.etape !== 'calcul') return;
    const id = setInterval(() => setTic((x) => x + 1), 1000);
    return () => clearInterval(id);
  }, [etat.etape]);

  const demarrerAvec = (n: NoteBrute[]) => {
    setNotes(n);
    const pulsation = analyserPulsation(n);
    setBpm(pulsation.bpm);
    setChiffrage(pulsation.chiffrage);
    setTapes(null); setDecalage(0); setExclues(new Set()); setGarde(null);
    setEtat({ etape: 'fini' });
  };

  const charger = async (f: File) => {
    setErreur(null); setNotes(null); setGarde(null);
    try {
      const audio = await decoderAudio(f);
      if (url) URL.revokeObjectURL(url);
      setUrl(URL.createObjectURL(f));
      setTitre(f.name.replace(/\.[^.]+$/, ''));
      setDuree(audio.duration);
      setEtat({ etape: 'pret', audio });
    } catch (e) { setErreur((e as Error).message); setEtat({ etape: 'vide' }); }
  };

  const lancer = async () => {
    if (etat.etape !== 'pret') return;
    const audio = etat.audio;
    annuler.current = false;
    setErreur(null);
    const debut = Date.now();
    let moteur: string | null = null;
    let debutEcoute: number | null = null;
    setEtat({ etape: 'calcul', audio, fait: 0, total: 1, moteur, debut, debutEcoute });
    try {
      const n = await transcrire(audio, {
        limite,
        onModelePret: (mo) => { moteur = mo; debutEcoute = Date.now(); setEtat({ etape: 'calcul', audio, fait: 0, total: 1, moteur, debut, debutEcoute }); },
        onProgres: (fait, total) => setEtat({ etape: 'calcul', audio, fait, total, moteur, debut, debutEcoute }),
        annule: () => annuler.current,
      });
      if (!n.length) throw new Error('Aucune note n’a été reconnue. Est-ce bien un enregistrement de piano ?');
      garderDerniere({ titre, duree: audio.duration, notes: n, date: new Date().toISOString() });
      demarrerAvec(n);
    } catch (e) {
      console.warn('Transcription :', e);
      setErreur((e as Error).message.includes('fetch') ? 'Le modèle n’a pas pu être téléchargé : vérifiez votre connexion Internet, puis réessayez.' : (e as Error).message);
      setEtat({ etape: 'pret', audio });
    }
  };

  const parMesure = tempsParMesure(chiffrage);
  const tempsAuto = useMemo(() => (notes ? suivreTemps(notes, chiffrage === '6/8' ? bpm / 1.5 : bpm) : []), [notes, bpm, chiffrage]);
  const temps = useMemo(() => (tapes && notes ? tempsDepuisTapes(tapes, notes) : tempsAuto), [tapes, tempsAuto, notes]);
  const premierAuto = useMemo(() => (notes && temps.length ? premierTemps(notes, temps, parMesure) : 0), [notes, temps, parMesure]);
  const premier = Math.max(0, premierAuto + decalage);

  const resultat = useMemo(() => {
    if (!notes || temps.length < 2) return null;
    try {
      const q = quantifier(notes, { chiffrage, temps, premier, grille, separation, velociteMin, dureeMin: dureeMinMs / 1000, exclues, durees });
      const { morceau } = convertirMidi(q.data, { droite: 0, gauche: 1, grille, combler: 1, titre, nomFichier: `${titre}.mid` });
      return { ...q, morceau: { ...morceau, compositeur: 'Transcrit d’un enregistrement', presentation: 'Transcrit automatiquement depuis votre enregistrement. Il reste uniquement dans votre navigateur.' } };
    } catch (e) { return { erreur: (e as Error).message }; }
  }, [notes, temps, premier, chiffrage, grille, separation, velociteMin, dureeMinMs, exclues, durees, titre]);

  const telecharger = () => {
    if (!resultat || 'erreur' in resultat) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([resultat.data as Uint8Array<ArrayBuffer>], { type: 'audio/midi' }));
    a.download = `${(titre || 'transcription').replace(/[^\p{L}\p{N} ._-]/gu, '')}.mid`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  const gardees = useMemo(() => new Set(notes ? notesGardees(notes, { velociteMin, dureeMin: dureeMinMs / 1000, exclues }) : []), [notes, velociteMin, dureeMinMs, exclues]);

  return (
    <div className="generateur transcrire">
      <header className="page-head">
        <Link to="/morceaux" className="muted small">← Tous les morceaux</Link>
        <h1>🎙️ Audio → MIDI</h1>
        <p className="muted">
          Transformez l’enregistrement d’un pianiste en partition et en fichier MIDI. Tout se passe <strong>dans votre navigateur</strong> :
          l’enregistrement n’est envoyé nulle part. Le modèle de reconnaissance (Onsets and Frames, de Google Magenta, ≈ 60 Mo) est téléchargé
          une seule fois. Pour un usage personnel, avec des enregistrements de <strong>piano seul</strong>.
        </p>
      </header>
      <PremiereVisite id="transcrire" titre="De l’enregistrement à la partition" lignes={[
        'Choisissez un enregistrement de piano seul, puis essayez d’abord les 30 premières secondes.',
        'Vérifiez la pulsation et la mesure ; en cas de doute, tapez la pulsation en écoutant.',
        'Nettoyez les notes parasites, puis gardez la partition dans votre réserve ou téléchargez le MIDI.',
      ]} />
      <Conseils sujets={['transcrire']} />

      <section className="card" aria-labelledby="t-etape1">
        <h2 id="t-etape1" className="section-title">1. L’enregistrement</h2>
        <div className="generateur-reglages">
          <label className="field-inline">
            <span>Fichier audio</span>
            <input aria-label="Fichier audio" type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.flac" onChange={(e) => e.target.files?.[0] && charger(e.target.files[0])} />
          </label>
          {derniere && !notes && etat.etape === 'vide' && (
            <button className="btn btn-secondary" onClick={() => { setTitre(derniere.titre); setDuree(derniere.duree); demarrerAvec(derniere.notes); }}>
              ↩️ Reprendre « {derniere.titre} » (dernière transcription)
            </button>
          )}
        </div>
        {url && <audio className="transcrire-audio" controls src={url} aria-label="Écouter l’enregistrement" />}
        {etat.etape === 'pret' && (
          <div className="transcrire-lancer">
            <p className="muted small">Durée : {Math.floor(duree / 60)} min {String(Math.round(duree % 60)).padStart(2, '0')} s. La transcription prend en général moins de temps que l’enregistrement lui-même (souvent la moitié), selon l’ordinateur.{duree > 480 && ' C’est long : pour commencer, essayez plutôt un extrait de quelques minutes.'}</p>
            <label className="field-inline"><span>Transcrire</span>
              <select aria-label="Partie à transcrire" value={String(limite)} onChange={(e) => setLimite(Number(e.target.value))}>
                <option value="30">les 30 premières secondes (essai rapide)</option>
                <option value="60">la première minute</option>
                <option value="Infinity">tout l’enregistrement</option>
              </select>
            </label>
            <button className="btn" onClick={lancer}>🎹 Transcrire</button>
          </div>
        )}
        {etat.etape === 'calcul' && (
          <div className="transcrire-progres" role="status">
            <p>{!etat.moteur ? 'Téléchargement du modèle (environ 60 Mo la première fois, puis gardé par le navigateur)…' : `Écoute en cours : ${Math.round((etat.fait / etat.total) * 100)} %`}
              <span className="muted"> · {duree2(Date.now() - etat.debut)} écoulées{restant(etat) ? ` · encore environ ${restant(etat)}` : ''}</span></p>
            <progress max={etat.total} value={etat.fait} aria-label="Progression de la transcription" />
            <button className="btn btn-secondary" onClick={() => { annuler.current = true; }}>Annuler</button>
            {etat.moteur === 'cpu' && (
              <p className="errors" role="alert">Votre navigateur n’a pas pu utiliser le moteur rapide : la transcription sera très lente. Essayez Chrome, Edge ou Firefox à jour, ou un extrait plus court.</p>
            )}
            {etat.moteur && <p className="muted small">Le calcul se fait en arrière-plan : la page reste utilisable. Gardez simplement cet onglet ouvert.</p>}
          </div>
        )}
        {erreur && <p className="errors" role="alert">{erreur}</p>}
      </section>

      {notes && (
        <>
          <section className="card" aria-labelledby="t-etape2">
            <h2 id="t-etape2" className="section-title">2. La pulsation et les mesures</h2>
            <p className="muted small">
              {notes.length} notes reconnues. L’application a cherché la pulsation, la mesure (3/4 ou 4/4 ; choisissez vous-même 2/4 ou 6/8)
              et le premier temps. Si les barres de mesure tombent mal dans la partition plus bas, corrigez ici — ou, plus sûr encore,
              <strong> tapez la pulsation</strong> en écoutant.
            </p>
            <div className="generateur-reglages">
              <label className="field-inline"><span>Mesure</span>
                <select aria-label="Mesure" value={chiffrage} onChange={(e) => { setChiffrage(e.target.value as ChiffrageTranscription); setDecalage(0); }}>
                  {CHIFFRAGES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </label>
              <label className="field-inline"><span>Tempo</span>
                <input aria-label="Tempo trouvé" type="number" min={30} max={240} value={tapes ? Math.round(tempoMedian(temps, chiffrage)) : bpm} disabled={!!tapes}
                  onChange={(e) => setBpm(Math.min(240, Math.max(30, Number(e.target.value) || 90)))} />
                <span className="muted small">à la noire</span>
              </label>
              {!tapes && (
                <span className="transcrire-boutons">
                  <button className="btn btn-secondary" onClick={() => setBpm((b) => Math.max(30, Math.round(b / 2)))}>÷ 2</button>
                  <button className="btn btn-secondary" onClick={() => setBpm((b) => Math.min(240, Math.round(b * 2)))}>× 2</button>
                </span>
              )}
              {!tapes && bpm > 120 && (
                <p className="muted small transcrire-astuce">Tempo rapide : si la partition plus bas est pleine de doubles croches et que chaque mesure passe en un éclair, essayez <strong>÷ 2</strong>.</p>
              )}
              <span className="field-inline"><span>Premier temps</span>
                <button className="btn btn-secondary" aria-label="Premier temps plus tôt" onClick={() => setDecalage((d) => d - 1)} disabled={premier === 0}>◀</button>
                <button className="btn btn-secondary" aria-label="Premier temps plus tard" onClick={() => setDecalage((d) => d + 1)}>▶</button>
              </span>
              <label className="field-inline"><span>Précision</span>
                <select aria-label="Précision" value={grille} onChange={(e) => setGrille(e.target.value as 'c' | 'dc')}>
                  <option value="dc">À la double croche</option>
                  <option value="c">À la croche (plus simple à lire)</option>
                </select>
              </label>
            </div>
            {url ? <Tapeur url={url} onFini={setTapes} actif={!!tapes} onAuto={() => setTapes(null)} /> : (
              <p className="muted small">Pour taper la pulsation, rechargez le fichier audio.</p>
            )}
          </section>

          <section className="card" aria-labelledby="t-etape3">
            <h2 id="t-etape3" className="section-title">3. Nettoyer</h2>
            <div className="generateur-reglages">
              <label className="field-inline"><span>Notes trop faibles</span>
                <input aria-label="Seuil de nuance" type="range" min={0} max={90} value={velociteMin} onChange={(e) => setVelociteMin(Number(e.target.value))} />
                <span className="muted small">{velociteMin === 0 ? 'toutes gardées' : `sous ${velociteMin} ignorées`}</span>
              </label>
              <label className="field-inline"><span>Notes trop courtes</span>
                <input aria-label="Durée minimale" type="range" min={0} max={150} step={10} value={dureeMinMs} onChange={(e) => setDureeMinMs(Number(e.target.value))} />
                <span className="muted small">{dureeMinMs === 0 ? 'toutes gardées' : `sous ${dureeMinMs} ms ignorées`}</span>
              </label>
              <label className="field-inline"><span>Durées</span>
                <select aria-label="Durées" value={durees} onChange={(e) => setDurees(e.target.value as 'partition' | 'jouees')}>
                  <option value="partition">Comme sur une partition</option>
                  <option value="jouees">Comme jouées (pédale comprise)</option>
                </select>
              </label>
              <label className="field-inline"><span>Partage des mains</span>
                <input aria-label="Partage des mains" type="range" min={48} max={72} value={separation} onChange={(e) => setSeparation(Number(e.target.value))} />
                <span className="muted small">main droite à partir de {nom(separation)}</span>
              </label>
            </div>
            <p className="muted small">Ci-dessous, chaque rectangle est une note (de gauche à droite : le temps ; de bas en haut : la hauteur). <strong>Cliquez sur une fausse note</strong> pour la supprimer, et cliquez de nouveau pour la remettre. Les traits verticaux sont les temps, les traits épais les barres de mesure.</p>
            <PianoRoll notes={notes} gardees={gardees} exclues={exclues} temps={temps} premier={premier} parMesure={parMesure} separation={separation}
              basculer={(i) => { setExclues((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; }); setGarde(null); }} />
            {exclues.size > 0 && <button className="lien" onClick={() => setExclues(new Set())}>Rétablir les {exclues.size} notes supprimées</button>}
          </section>

          <section aria-labelledby="t-etape4">
            <h2 id="t-etape4" className="section-title">4. Le résultat</h2>
            {resultat && 'erreur' in resultat && <p className="card errors" role="alert">{resultat.erreur}</p>}
            {resultat && 'morceau' in resultat && (
              <MorceauVue
                key={`${resultat.morceau.id}-${titre}`}
                m={resultat.morceau}
                retour={false}
                actions={(
                  <div className="garder">
                    <input aria-label="Titre" value={titre} onChange={(e) => { setTitre(e.target.value); setGarde(null); }} />
                    <button className="btn" onClick={() => setGarde(garder(resultat.morceau, titre).id)}>⭐ Garder dans ma réserve</button>
                    <button className="btn btn-secondary" onClick={telecharger}>⬇️ Télécharger le fichier MIDI</button>
                    {garde && <span role="status">Gardé ! <Link to={`/morceaux/${garde}`}>Le voir dans « Ma réserve »</Link></span>}
                  </div>
                )}
              />
            )}
          </section>
        </>
      )}
    </div>
  );
}

/** Écouter l'enregistrement et taper chaque temps (bouton ou barre d'espace). */
function Tapeur({ url, onFini, actif, onAuto }: { url: string; onFini: (t: number[]) => void; actif: boolean; onAuto: () => void }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [enCours, setEnCours] = useState(false);
  const tapes = useRef<number[]>([]);
  const [n, setN] = useState(0);
  const taper = () => { if (audio.current && enCours) { tapes.current.push(audio.current.currentTime); setN(tapes.current.length); } };
  useEffect(() => {
    if (!enCours) return;
    const k = (e: KeyboardEvent) => { if (e.code === 'Space') { e.preventDefault(); taper(); } };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  });
  const terminer = () => {
    audio.current?.pause();
    setEnCours(false);
    if (tapes.current.length >= 4) onFini([...tapes.current]);
  };
  return (
    <div className="tapeur">
      <audio ref={audio} src={url} onEnded={terminer} />
      {!enCours ? (
        <>
          <button className="btn btn-secondary" onClick={() => { tapes.current = []; setN(0); setEnCours(true); if (audio.current) { audio.current.currentTime = 0; void audio.current.play(); } }}>
            👆 Taper la pulsation en écoutant
          </button>
          {actif && <><span role="status"> Pulsation tapée utilisée.</span> <button className="lien" onClick={onAuto}>Revenir à la détection automatique</button></>}
        </>
      ) : (
        <>
          <button className="btn tapeur-bouton" onClick={taper}>Taper ici (ou barre d’espace) · {n}</button>
          <button className="btn btn-secondary" onClick={terminer}>Terminer</button>
          <p className="muted small">Tapez chaque temps (chaque noire ; en 6/8, chaque noire pointée) depuis le tout premier son jusqu’à la fin — comme si vous battiez la mesure du pied. Vos tapes sont ensuite recalées sur les notes les plus proches.</p>
        </>
      )}
    </div>
  );
}

const PX_S = 70;
const PX_NOTE = 4;

function PianoRoll({ notes, gardees, exclues, temps, premier, parMesure, separation, basculer }: {
  notes: NoteBrute[]; gardees: Set<number>; exclues: Set<number>; temps: number[]; premier: number; parMesure: number; separation: number; basculer: (i: number) => void;
}) {
  const bas = Math.min(...notes.map((n) => n.midi)) - 2;
  const haut = Math.max(...notes.map((n) => n.midi)) + 2;
  const fin = Math.max(...notes.map((n) => n.fin)) + 1;
  const h = (haut - bas) * PX_NOTE;
  const y = (m: number) => (haut - m) * PX_NOTE;
  return (
    <div className="piano-roll" aria-label="Notes reconnues">
      <svg width={fin * PX_S} height={h + 18} role="img" aria-label={`${notes.length} notes reconnues`}>
        <line x1={0} x2={fin * PX_S} y1={y(separation) + PX_NOTE} y2={y(separation) + PX_NOTE} className="pr-separation" />
        {temps.map((t, i) => {
          const mesure = i >= premier && (i - premier) % parMesure === 0;
          return (
            <g key={i}>
              <line x1={t * PX_S} x2={t * PX_S} y1={0} y2={h} className={mesure ? 'pr-mesure' : 'pr-temps'} />
              {mesure && <text x={t * PX_S + 2} y={h + 13} className="pr-numero">{(i - premier) / parMesure + 1}</text>}
            </g>
          );
        })}
        {notes.map((n, i) => (
          <rect key={i} x={n.debut * PX_S} y={y(n.midi)} width={Math.max(3, (n.fin - n.debut) * PX_S)} height={PX_NOTE}
            className={gardees.has(i) ? (n.midi >= separation ? 'pr-note droite' : 'pr-note gauche') : exclues.has(i) ? 'pr-note supprimee' : 'pr-note filtree'}
            onClick={() => basculer(i)}>
            <title>{`${nom(n.midi)} — ${n.debut.toFixed(2)} s${exclues.has(i) ? ' (supprimée)' : ''}`}</title>
          </rect>
        ))}
      </svg>
    </div>
  );
}
