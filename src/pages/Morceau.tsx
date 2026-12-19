import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Staff, type StaffNote } from '../components/Staff/Staff';
import { Piano, type KeyMark } from '../components/Piano/Piano';
import { loadPiano, playNote, releaseNote, unlockAudio } from '../audio/piano';
import { useNoteInput } from '../input/useNoteInput';
import { morceauParId } from '../morceaux/reserve';
import { miseEnPage, tailleLignes } from '../morceaux/mise-en-page';
import { ecouterApparence, lireApparence } from '../storage/apparence';
import { creerJeu, jeuReducer, momentDe, resultat, type Jeu, type Mains, type ModeJeu, type Resultat } from '../morceaux/jeu';
import { cleResultat, enregistrerResultat } from '../morceaux/progression';
import { debutsDesLignes, positionAuTemps, tempsALaPosition } from '../morceaux/defilement';
import { mesuresAFaire, prochainPas } from '../morceaux/bilan';
import type { Morceau as MorceauT, Version } from '../morceaux/types';
import { lierVideo, persoParId, retirer } from '../morceaux/maReserve';
import { LIBELLES, REGLES_FACILE, REGLES_TRES_FACILE, simplifier, type Regles } from '../morceaux/simplifier';
import { loadSettings } from '../storage/settingsStore';
import { useNavigate } from 'react-router-dom';
import { MIDI_MAX, MIDI_MIN, midiToPitch, pitchName, pitchToMidi } from '../theory/pitch';
import { NIVEAUX_MORCEAUX } from './Morceaux';
import '../morceaux/morceaux.css';
import { Conseils } from '../ui/Astuces';

const CLE_VERSION = 'solfege.morceaux.version';
const CLE_TEMPO = 'solfege.morceaux.tempo';
const CLE_JEU = 'solfege.morceaux.jeu';
const CLE_PIANO = 'solfege.morceaux.pianoVisible';
const CLE_DEFIL = 'solfege.morceaux.vitesseDefilement';
const CLE_ATTENDRE = 'solfege.morceaux.attendreMoi';

interface ReglagesJeu { mode: ModeJeu; mains: Mains; octave: number; extrait: number }
const JEU_DEFAUT: ReglagesJeu = { mode: 'attente', mains: 'deux', octave: 0, extrait: 0 };

function lire<T>(cle: string, defaut: T, ok: (v: unknown) => v is T): T {
  try {
    const v = JSON.parse(localStorage.getItem(cle) ?? 'null');
    return ok(v) ? v : defaut;
  } catch { return defaut; }
}
function ecrire(cle: string, v: unknown) {
  try { localStorage.setItem(cle, JSON.stringify(v)); } catch { /* stockage indisponible */ }
}
const estReglages = (v: unknown): v is ReglagesJeu => {
  const r = v as ReglagesJeu;
  return !!r && ['attente', 'rythme'].includes(r.mode) && ['deux', 'droite', 'gauche'].includes(r.mains)
    && [-1, 0, 1].includes(r.octave) && [0, 8, 16, 32].includes(r.extrait);
};
const nom = (midi: number) => pitchName(midiToPitch(midi));
const pct = (x: number) => `${Math.round(x * 100)} %`;

/** Page d'un morceau de la réserve ou de « Ma réserve ». */
export function Morceau() {
  const { id } = useParams();
  const [, relire] = useState(0);
  const m = id ? morceauParId(id) ?? persoParId(id) : undefined;
  if (!m) {
    return (
      <div className="card">
        <h1>Morceau introuvable</h1>
        <Link className="btn" to="/morceaux">Retour aux morceaux</Link>
      </div>
    );
  }
  return <MorceauVue key={m.id} m={m} actions={m.id.startsWith('perso-')
    ? <div className="perso-actions"><LierVideo m={m} onChange={() => relire((n) => n + 1)} /><Retirer id={m.id} /></div>
    : undefined} />;
}

/** Coller le lien d'une vidéo YouTube pour un morceau de « Ma réserve ». */
function LierVideo({ m, onChange }: { m: MorceauT; onChange: () => void }) {
  const [ouvert, setOuvert] = useState(false);
  const [lien, setLien] = useState('');
  const [erreur, setErreur] = useState(false);
  if (!ouvert) {
    return (
      <span className="lier-video">
        <button className="btn" onClick={() => { setOuvert(true); setErreur(false); setLien(''); }}>
          📌 {m.youtube ? 'Changer la vidéo' : 'Lier une vidéo'}
        </button>
        {m.youtube && <button className="btn" onClick={() => { lierVideo(m.id, null); onChange(); }}>Retirer la vidéo</button>}
      </span>
    );
  }
  const enregistrer = () => {
    if (lierVideo(m.id, lien)) { setOuvert(false); onChange(); } else setErreur(true);
  };
  return (
    <form className="lier-video" onSubmit={(e) => { e.preventDefault(); enregistrer(); }}>
      <label>
        Lien de la vidéo YouTube
        <input type="text" inputMode="url" placeholder="https://www.youtube.com/watch?v=…" value={lien} autoFocus
          onChange={(e) => { setLien(e.target.value); setErreur(false); }} />
      </label>
      <button className="btn primary" type="submit">Enregistrer</button>
      <button className="btn" type="button" onClick={() => setOuvert(false)}>Annuler</button>
      {erreur && <p className="erreur">Ce n’est pas un lien YouTube reconnu. Copiez l’adresse de la vidéo (bouton « Partager » sur YouTube).</p>}
    </form>
  );
}

function Retirer({ id }: { id: string }) {
  const [confirmer, setConfirmer] = useState(false);
  const navigate = useNavigate();
  return confirmer
    ? <p className="garder">Retirer ce morceau de « Ma réserve » ?{' '}
        <button className="btn" onClick={() => { retirer(id); navigate('/morceaux'); }}>Oui, retirer</button>{' '}
        <button className="btn" onClick={() => setConfirmer(false)}>Annuler</button></p>
    : <p className="garder"><span className="badge">Ma réserve</span> <button className="btn" onClick={() => setConfirmer(true)}>🗑 Retirer de ma réserve</button></p>;
}

/** Partition, écoute et jeu d'un morceau ; `actions` s'affiche sous la présentation. */
type ModeFacile = 'original' | 'facile' | 'tres';
interface ReglagesFacile { mode: ModeFacile; exclues: (keyof Regles)[] }
const CLE_FACILE = 'solfege.morceaux.facile';
const estFacile = (v: unknown): v is ReglagesFacile => {
  const r = v as ReglagesFacile;
  return !!r && ['original', 'facile', 'tres'].includes(r.mode) && Array.isArray(r.exclues);
};

/** Réglages imposés à l'ouverture (chantiers) et rappel à la fin de chaque partie. */
export interface DepartJeu { version?: Version; mains?: Mains; mode?: ReglagesJeu['mode']; tempoPct?: number }
export interface PartieJouee { precision: number; tempoPct: number; mode: ReglagesJeu['mode']; mains: Mains; facile: boolean }

export function MorceauVue({ m: original, actions, retour = true, entete = true, depart, onPartie }: {
  m: MorceauT; actions?: ReactNode; retour?: boolean; entete?: boolean; depart?: DepartJeu; onPartie?: (p: PartieJouee) => void;
}) {
  const [facile, setFacile] = useState<ReglagesFacile>(() => lire(CLE_FACILE, { mode: 'original', exclues: [] }, estFacile));
  const simplification = useMemo(() => {
    if (facile.mode === 'original') return { morceau: original, appliquees: [] as string[], regles: null };
    const base = facile.mode === 'facile' ? REGLES_FACILE : REGLES_TRES_FACILE;
    const regles = { ...base };
    for (const k of facile.exclues) regles[k] = false;
    const s = loadSettings().settings;
    return { ...simplifier(original, regles, { de: s.low, a: s.high }), regles };
  }, [original, facile]);
  const m = simplification.morceau;
  const changerFacile = (f: ReglagesFacile) => { setFacile(f); ecrire(CLE_FACILE, f); };
  const id = m.id;
  const [version, setVersion] = useState<Version>(() => depart?.version ?? (original.melodieMainGauche ? 'sol-fa' : lire(CLE_VERSION, 'sol', (v): v is Version => v === 'sol' || v === 'sol-fa')));
  const [tempoPct, setTempoPct] = useState<number>(() => depart?.tempoPct ?? lire(CLE_TEMPO, 100, (v): v is number => typeof v === 'number' && v >= 50 && v <= 120));
  const [reglages, setReglages] = useState<ReglagesJeu>(() => {
    const r = lire(CLE_JEU, JEU_DEFAUT, estReglages);
    return depart ? { ...r, extrait: 0, octave: 0, ...(depart.mains ? { mains: depart.mains } : {}), ...(depart.mode ? { mode: depart.mode } : {}) } : r;
  });
  const [enLecture, setEnLecture] = useState(false);
  const [actives, setActives] = useState<Set<string>>(new Set());
  const [video, setVideo] = useState(false);
  const [jeuOuvert, setJeuOuvert] = useState(false);
  // le piano virtuel peut se cacher (on joue alors sur un vrai clavier MIDI) sans quitter le jeu
  const [pianoVisible, setPianoVisible] = useState<boolean>(() => lire(CLE_PIANO, true, (v): v is boolean => typeof v === 'boolean'));
  const [defile, setDefile] = useState(false);
  const [barreDefil, setBarreDefil] = useState(false);
  // « M'attendre si je me trompe » : une faute (ou un retard) arrête le défilement, et le métronome en rythme, jusqu'à la bonne note
  const [attendreMoi, setAttendreMoi] = useState<boolean>(() => lire(CLE_ATTENDRE, false, (v): v is boolean => typeof v === 'boolean'));
  const attendreRef = useRef(attendreMoi);
  attendreRef.current = attendreMoi;
  const [vitesseDefil, setVitesseDefil] = useState<number>(() => lire(CLE_DEFIL, 100, (v): v is number => typeof v === 'number' && v >= 25 && v <= 150));
  const defileRef = useRef(false);
  defileRef.current = defile;
  const [jeu, setJeu] = useState<Jeu | null>(null);
  const [bilan, setBilan] = useState<(Resultat & { record: boolean; jeu: Jeu; mesures: number[] }) | null>(null);
  const [marques, setMarques] = useState<Map<number, KeyMark>>(new Map());
  const minuteries = useRef<number[]>([]);
  const sonnantes = useRef<Set<number>>(new Set());
  const lignesRef = useRef<(HTMLDivElement | null)[]>([]);
  const jeuRef = useRef<Jeu | null>(null);
  jeuRef.current = jeu;

  const mains: Mains = version === 'sol' ? 'deux' : reglages.mains;
  const [apparence, setApparence] = useState(lireApparence);
  useEffect(() => ecouterApparence(() => setApparence(lireApparence())), []);
  const taille = tailleLignes(m, apparence.zoom);
  const partition = useMemo(
    () => miseEnPage(m, version, { octave: reglages.octave, maxNotes: reglages.extrait || undefined, ...taille }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [m, version, reglages.octave, reglages.extrait, taille.parLigne, taille.largeur],
  );
  // Nom des notes (option des Réglages) : une note par accord, la plus aiguë en clé de sol, la plus grave en clé de fa.
  const nommees = useMemo(() => {
    const ids = new Set<string>();
    if (!apparence.noms) return ids;
    for (const l of partition.lignes) {
      const groupes = new Map<string, StaffNote>();
      for (const n of l.notes) {
        if (n.duree?.silence) continue;
        const k = `${n.x}-${n.clef ?? 'sol'}`;
        const g = groupes.get(k);
        const haut = (n.clef ?? 'sol') !== 'fa';
        if (!g || (haut ? pitchToMidi(n.pitch) > pitchToMidi(g.pitch) : pitchToMidi(n.pitch) < pitchToMidi(g.pitch))) groupes.set(k, n);
      }
      for (const n of groupes.values()) ids.add(n.id);
    }
    return ids;
  }, [partition, apparence.noms]);
  const msParNoire = 60000 / (m.tempo * tempoPct / 100);

  const toutArreter = useCallback(() => {
    minuteries.current.forEach((t) => window.clearTimeout(t));
    minuteries.current = [];
    sonnantes.current.forEach((midi) => releaseNote(midi));
    sonnantes.current.clear();
    setActives(new Set());
    setEnLecture(false);
    setJeu(null);
  }, []);
  useEffect(() => toutArreter, [toutArreter, version, id, reglages.octave, reglages.extrait, reglages.mains]);

  const plan = (ms: number, f: () => void) => { minuteries.current.push(window.setTimeout(f, Math.max(0, ms))); };
  const sonner = (midis: number[], dureeMs: number, velocite = 0.7) => {
    midis.forEach((midi) => { playNote(midi, velocite); sonnantes.current.add(midi); });
    plan(Math.max(80, dureeMs - 30), () => midis.forEach((midi) => { releaseNote(midi); sonnantes.current.delete(midi); }));
  };
  const suivreLigne = (ligne: number) => { if (!defileRef.current) lignesRef.current[ligne]?.scrollIntoView?.({ behavior: 'smooth', block: 'center' }); };

  // --- Défilement automatique : la partition monte au rythme de la musique, à la vitesse choisie ---
  const debutsLignes = useMemo(() => debutsDesLignes(partition.moments, partition.lignes.length), [partition]);
  useEffect(() => {
    if (!defile || typeof window.requestAnimationFrame !== 'function') return;
    const positions = () => {
      const ys = lignesRef.current.slice(0, partition.lignes.length).map((el) => (el ? el.getBoundingClientRect().top + window.scrollY : 0));
      const der = lignesRef.current[partition.lignes.length - 1];
      const yFin = der ? der.getBoundingClientRect().bottom + window.scrollY : ys[ys.length - 1] ?? 0;
      return { ys, yFin };
    };
    // Repère : la ligne jouée reste entière sous les bandeaux du haut, la précédente juste au-dessus.
    const repere = () => {
      let haut = 0;
      for (const sel of ['.app-header', '.morceau-barre']) {
        const el = document.querySelector(sel);
        if (el && getComputedStyle(el).position === 'sticky') { const r = el.getBoundingClientRect(); if (r.top < 140) haut = Math.max(haut, r.bottom); }
      }
      const barre = document.querySelector('.jeu-piano')?.getBoundingClientRect();
      const bas = barre ? Math.min(window.innerHeight, barre.top) : window.innerHeight;
      const hauteurLigne = ys.length > 1 ? (ys[ys.length - 1] - ys[0]) / (ys.length - 1) : 0;
      return haut + 12 + Math.min(hauteurLigne, Math.max(0, (bas - haut) * 0.5));
    };
    let { ys, yFin } = positions();
    let t = tempsALaPosition(window.scrollY + repere(), debutsLignes, ys, partition.total, yFin);
    let pose = window.scrollY;
    let avant = performance.now();
    let raf = 0;
    let gel: number | null = null;
    let vuSeq = -1;
    const pas = (now: number) => {
      const dt = Math.min(0.25, (now - avant) / 1000);
      avant = now;
      ({ ys, yFin } = positions());
      // l'utilisateur a fait défiler à la main : on repart de là où il s'est arrêté
      const j = jeuRef.current;
      if (j && !j.fini && j.mode === 'rythme' && j.demarreA !== undefined) {
        // partie en rythme : la partition suit l'horloge du jeu (et s'arrête avec lui quand il vous attend)
        t = Math.max(debutsLignes[0] ?? 0, (now - j.demarreA - j.decompteMs) / j.msParNoire);
        if (j.enPause) t = Math.min(t, j.etapes[j.index]?.temps ?? t);
      } else {
        if (Math.abs(window.scrollY - pose) > 8) t = tempsALaPosition(window.scrollY + repere(), debutsLignes, ys, partition.total, yFin);
        let avance = true;
        if (j && !j.fini && attendreRef.current) {
          // « m'attendre » en « Attendre ma note » : arrêt sur une fausse note jusqu'à la bonne, et jamais d'avance sur la note à jouer
          if (j.seq !== vuSeq) { vuSeq = j.seq; if (j.dernier && !j.dernier.juste) gel = j.index; }
          if (gel !== null && j.index !== gel) gel = null;
          avance = gel === null;
        }
        if (avance) t += dt * (m.tempo * vitesseDefil / 100) / 60;
        if (j && !j.fini && attendreRef.current) t = Math.min(t, j.etapes[j.index]?.temps ?? t);
      }
      const cible = Math.max(0, positionAuTemps(t, debutsLignes, ys, partition.total, yFin) - repere());
      window.scrollTo({ top: cible, behavior: 'instant' as ScrollBehavior });
      pose = window.scrollY;
      if (t >= partition.total) { setDefile(false); return; }
      raf = window.requestAnimationFrame(pas);
    };
    raf = window.requestAnimationFrame(pas);
    return () => window.cancelAnimationFrame(raf);
  }, [defile, vitesseDefil, partition, debutsLignes, m.tempo]);

  // --- Jeu : fin de partie, suivi de la ligne, main jouée par l'application en mode attente ---
  const indexPrec = useRef(-1);
  useEffect(() => {
    if (!jeu) { indexPrec.current = -1; return; }
    if (jeu.index !== indexPrec.current && !jeu.fini) suivreLigne(jeu.etapes[jeu.index].ligne);
    if (jeu.mode === 'attente' && indexPrec.current >= 0 && jeu.index > indexPrec.current) {
      // l'étape vient d'être jouée : l'autre main sonne avec elle, puis les moments sans note pour l'élève, au tempo
      const depart = jeu.etapes[indexPrec.current].temps;
      for (let k = indexPrec.current; k < jeu.index; k++) {
        const e = jeu.etapes[k];
        const dur = ((jeu.etapes[k + 1]?.temps ?? e.temps + 1) - e.temps) * msParNoire;
        if (e.auto.length) plan((e.temps - depart) * msParNoire, () => sonner(e.auto, dur, 0.55));
      }
    }
    indexPrec.current = jeu.index;
    if (jeu.fini && !bilan) {
      const r = resultat(jeu, performance.now());
      const record = enregistrerResultat(cleResultat(m.id, version, jeu.mode, mains), r);
      setBilan({ ...r, record, jeu, mesures: mesuresAFaire(jeu.fautes ?? {}, partition.moments) });
      onPartie?.({ precision: r.precision, tempoPct, mode: jeu.mode, mains, facile: facile.mode !== 'original' });
      setJeu(null);
      minuteries.current.forEach((t) => window.clearTimeout(t));
      minuteries.current = [];
    }
  }, [jeu]); // eslint-disable-line react-hooks/exhaustive-deps

  // En rythme : le temps avance tout seul
  useEffect(() => {
    if (!jeu || jeu.mode !== 'rythme') return;
    const t = window.setInterval(() => setJeu((j) => (j ? jeuReducer(j, { type: 'tick', now: performance.now() }) : j)), 40);
    return () => window.clearInterval(t);
  }, [jeu?.mode, jeu === null]); // eslint-disable-line react-hooks/exhaustive-deps

  // Retour sur le piano : vert / rouge, et la bonne touche en jaune après une erreur
  useEffect(() => {
    const d = jeu?.dernier;
    if (!d) return;
    const mq = new Map<number, KeyMark>([[d.midi, d.juste ? 'ok' : 'err']]);
    if (!d.juste && d.attendu !== undefined) mq.set(d.attendu, 'hint');
    setMarques(mq);
    const t = window.setTimeout(() => setMarques(new Map()), d.juste ? 300 : 900);
    return () => window.clearTimeout(t);
  }, [jeu?.seq]); // eslint-disable-line react-hooks/exhaustive-deps

  const noteOn = useCallback((midi: number) => {
    unlockAudio();
    playNote(midi);
    if (jeuRef.current) setJeu((j) => (j ? jeuReducer(j, { type: 'note', midi, now: performance.now() }) : j));
  }, []);
  const noteOff = useCallback((midi: number) => { if (!sonnantes.current.has(midi)) releaseNote(midi); }, []);

  // Piano : toute l'étendue du morceau, en octaves entières
  const etendue = useMemo<[number, number]>(() => {
    const ms = partition.moments.flatMap((x) => x.midis);
    const lo = Math.max(MIDI_MIN, Math.floor(Math.min(...ms) / 12) * 12);
    const hi = Math.min(MIDI_MAX, Math.floor(Math.max(...ms) / 12) * 12 + 11);
    return [lo, Math.max(hi, lo + 23)];
  }, [partition]);
  // Le clavier d'ordinateur se place sur la note la plus grave que l'élève doit jouer.
  const plusGrave = useMemo(() => {
    const notes = partition.moments
      .filter((x) => mains === 'deux' || (mains === 'droite') === x.ids[0].startsWith('d-'))
      .flatMap((x) => x.midis);
    return notes.length ? Math.min(...notes) : 60;
  }, [partition, mains]);
  const { midiStatus, baseOctave } = useNoteInput({ onNoteOn: noteOn, onNoteOff: noteOff, enabled: jeuOuvert, followOctave: Math.floor(plusGrave / 12) - 2 });

  const ecouter = async () => {
    toutArreter();
    await unlockAudio().catch(() => {});
    await loadPiano().catch(() => {});
    setEnLecture(true);
    let derniereLigne = -1;
    for (const mo of partition.moments) {
      const debut = mo.temps * msParNoire;
      plan(debut, () => {
        if (!mo.lieeAvant) sonner(mo.midis, mo.duree * msParNoire);
        setActives((s) => new Set([...s, ...mo.ids]));
        if (mo.ligne !== derniereLigne) { derniereLigne = mo.ligne; suivreLigne(mo.ligne); }
      });
      plan(Math.max(debut + 40, (mo.temps + mo.duree) * msParNoire - 25), () => {
        setActives((s) => { const n = new Set(s); mo.ids.forEach((x) => n.delete(x)); return n; });
      });
    }
    plan(partition.total * msParNoire + 200, () => setEnLecture(false));
  };

  /** En rythme : la main de l'application, de l'étape `depuis` à la fin, au tempo du jeu. */
  const planifierAuto = (j: Jeu, depuis: number, now = performance.now()) => {
    j.etapes.forEach((e, i) => {
      if (i < depuis || !e.auto.length) return;
      const dur = ((j.etapes[i + 1]?.temps ?? e.temps + 1) - e.temps) * j.msParNoire;
      plan(momentDe(j, i) - now, () => sonner(e.auto, dur, 0.55));
    });
  };
  const annulerSons = () => {
    minuteries.current.forEach((x) => window.clearTimeout(x));
    minuteries.current = [];
    sonnantes.current.forEach((midi) => releaseNote(midi));
    sonnantes.current.clear();
  };
  // « m'attendre » en rythme : la pause coupe la main de l'application ; la reprise la replanifie à partir de la note jouée
  const pausePrec = useRef(false);
  useEffect(() => {
    const p = !!jeu?.enPause;
    if (p === pausePrec.current) return;
    pausePrec.current = p;
    if (!jeu) return;
    if (p) annulerSons();
    else {
      // l'autre main de la note qui fait repartir sonne tout de suite, puis tout reprend au tempo
      const now = performance.now();
      const depuis = jeu.etapes.findIndex((_, i) => momentDe(jeu, i) >= now - 60);
      if (depuis >= 0) planifierAuto(jeu, depuis, now);
    }
  }, [jeu?.enPause]); // eslint-disable-line react-hooks/exhaustive-deps

  const commencer = async () => {
    toutArreter();
    setBilan(null);
    await unlockAudio().catch(() => {});
    await loadPiano().catch(() => {});
    let j = creerJeu(partition, mains, reglages.mode, msParNoire, attendreMoi);
    if (reglages.mode === 'rythme') {
      const now = performance.now();
      j = jeuReducer(j, { type: 'demarrer', now });
      // décompte : un clic par noire pendant une mesure, puis la main de l'application au tempo
      const clics = Math.round(j.decompteMs / msParNoire);
      for (let k = 0; k < clics; k++) plan(k * msParNoire, () => sonner([k === 0 ? 96 : 91], 120, 0.45));
      planifierAuto(j, 0, now);
    } else {
      // les moments du début sans note pour l'élève passent au tempo
      j.etapes.slice(0, j.index).forEach((e, i) => {
        const dur = ((j.etapes[i + 1]?.temps ?? e.temps + 1) - e.temps) * msParNoire;
        if (e.auto.length) plan(e.temps * msParNoire, () => sonner(e.auto, dur, 0.55));
      });
    }
    setJeu(j);
  };

  const changerVersion = (v: Version) => { setVersion(v); ecrire(CLE_VERSION, v); };
  const changerTempo = (p: number) => { setTempoPct(p); ecrire(CLE_TEMPO, p); };
  const changerReglages = (patch: Partial<ReglagesJeu>) => {
    const r = { ...reglages, ...patch };
    setReglages(r);
    ecrire(CLE_JEU, r);
  };
  // Morceau importé sans recherche prévue : on cherche d'après son titre. Une mélodie d'exercice est inventée : rien à chercher.
  const recherche = m.rechercheYoutube || (original.id.includes('exercice-') ? '' : `${original.titre} piano`);
  const lienYoutube = m.youtube
    ? `https://www.youtube.com/watch?v=${m.youtube.id}`
    : `https://www.youtube.com/results?search_query=${encodeURIComponent(recherche)}`;

  const etatNote = (n0: StaffNote): StaffNote => {
    const n = nommees.has(n0.id) ? { ...n0, nom: pitchName(n0.pitch, { octave: false }) } : n0;
    if (actives.has(n.id)) return { ...n, state: 'target' };
    const affiche = jeu ?? bilan?.jeu;
    if (affiche) {
      const st = affiche.statuts[n.id];
      if (st) return { ...n, state: st };
      if (jeu && !jeu.fini && jeu.etapes[jeu.index]?.tousIds.includes(n.id)) return { ...n, state: 'target' };
    }
    return n;
  };
  const enJeu = jeu !== null;

  return (
    <div className={`morceau${jeuOuvert ? ' morceau--jeu' : ''}`}>
      {entete && <header className="morceau-head">
        {retour && <Link to="/morceaux" className="muted small">← Tous les morceaux</Link>}
        <p className="eyebrow">Niveau {m.niveau} · {NIVEAUX_MORCEAUX[m.niveau].titre}</p>
        <h1>{m.titre}</h1>
        <p className="muted">{m.compositeur} · {m.epoque}</p>
        <p>{m.presentation}</p>
        {actions}
      </header>}

      <section className="card version-facile" aria-label="Version facile">
        <div className="segmented" role="radiogroup" aria-label="Version de la partition">
          {([['original', 'Originale'], ['facile', '🪶 Facile'], ['tres', '🪶🪶 Très facile']] as const).map(([v, l]) => (
            <button key={v} role="radio" aria-checked={facile.mode === v} className={facile.mode === v ? 'on' : ''} disabled={jeu !== null}
              onClick={() => changerFacile({ ...facile, mode: v })}>{l}</button>
          ))}
        </div>
        {facile.mode !== 'original' && (
          <div className="facile-detail">
            {simplification.appliquees.length
              ? <ul>{simplification.appliquees.map((a) => <li key={a}>{a}</li>)}</ul>
              : <p className="muted">Rien à simplifier dans ce morceau avec ces règles : la partition est déjà au plus simple.</p>}
            <details>
              <summary>Choisir les simplifications</summary>
              {([1, 2] as const).map((niv) => (
                <fieldset key={niv} disabled={niv === 2 && facile.mode === 'facile'}>
                  <legend>{niv === 1 ? 'La musique reste la même' : 'Le rythme change un peu (Très facile)'}</legend>
                  {(Object.keys(LIBELLES) as (keyof Regles)[]).filter((k) => LIBELLES[k].niveau === niv).map((k) => (
                    <label key={k} className="check">
                      <input type="checkbox" checked={!!simplification.regles?.[k]}
                        onChange={(e) => changerFacile({ ...facile, exclues: e.target.checked ? facile.exclues.filter((x) => x !== k) : [...facile.exclues, k] })} />
                      <span>{LIBELLES[k].titre}</span>
                    </label>
                  ))}
                </fieldset>
              ))}
            </details>
          </div>
        )}
      </section>

      <div className="morceau-barre card">
        <div className="segmented" role="radiogroup" aria-label="Version">
          <button role="radio" aria-checked={version === 'sol'} className={version === 'sol' ? 'on' : ''} disabled={enJeu} onClick={() => changerVersion('sol')}>𝄞 Clé de sol</button>
          <button role="radio" aria-checked={version === 'sol-fa'} className={version === 'sol-fa' ? 'on' : ''} disabled={enJeu} onClick={() => changerVersion('sol-fa')}>𝄞 + 𝄢 Sol + fa</button>
        </div>
        <div className="morceau-ecoute">
          {enLecture
            ? <button className="btn" onClick={toutArreter}>⏹ Arrêter</button>
            : <button className="btn" onClick={ecouter} disabled={enJeu}>🔊 Écouter</button>}
          <label className="tempo">
            <span>Tempo : {tempoPct} % <small className="muted">({Math.round(m.tempo * tempoPct / 100)} à la noire)</small></span>
            <input type="range" aria-label="Tempo" min={50} max={120} step={5} value={tempoPct} disabled={enLecture || enJeu} onChange={(e) => changerTempo(Number(e.target.value))} />
          </label>
        </div>
        <div className="morceau-video">
          <button className={`btn${jeuOuvert ? '' : ' btn-primary'}`} onClick={() => { if (jeuOuvert) toutArreter(); setJeuOuvert((o) => !o); }} aria-expanded={jeuOuvert}>
            {jeuOuvert ? '✕ Quitter le jeu' : '🎹 Jouer'}
          </button>
          {!jeuOuvert && !barreDefil && <button className="btn" onClick={() => { setBarreDefil(true); setDefile(true); }}>📜 Faire défiler la partition</button>}
          {(m.youtube || recherche) && <a className="btn" href={lienYoutube} target="_blank" rel="noopener noreferrer">▶ {m.youtube ? 'Voir sur YouTube' : 'Chercher sur YouTube'}</a>}
          {m.youtube && <button className="btn" onClick={() => setVideo((v) => !v)}>{video ? 'Masquer la vidéo' : 'Afficher la vidéo ici'}</button>}
        </div>

        <div className="jeu-reglages">
          <label className="field-inline">
            <span>Octave</span>
            <span className="octave">
              <button className="btn" aria-label="Une octave plus bas" disabled={enJeu || reglages.octave <= -1} onClick={() => changerReglages({ octave: reglages.octave - 1 })}>↓</button>
              <strong>{reglages.octave === 0 ? 'écrite' : reglages.octave > 0 ? '+1' : '−1'}</strong>
              <button className="btn" aria-label="Une octave plus haut" disabled={enJeu || reglages.octave >= 1} onClick={() => changerReglages({ octave: reglages.octave + 1 })}>↑</button>
            </span>
          </label>
          <label className="field-inline">
            <span>Extrait</span>
            <select aria-label="Extrait" value={reglages.extrait} disabled={enJeu} onChange={(e) => changerReglages({ extrait: Number(e.target.value) })}>
              <option value={0}>Tout le morceau</option>
              <option value={8}>8 premières notes</option>
              <option value={16}>16 premières notes</option>
              <option value={32}>32 premières notes</option>
            </select>
          </label>
          {jeuOuvert && (
            <>
              <label className="field-inline">
                <span>Suivi</span>
                <select aria-label="Suivi" value={reglages.mode} disabled={enJeu} onChange={(e) => changerReglages({ mode: e.target.value as ModeJeu })}>
                  <option value="attente">Attendre ma note</option>
                  <option value="rythme">En rythme (métronome)</option>
                </select>
              </label>
              {version === 'sol-fa' && (
                <label className="field-inline">
                  <span>Je joue</span>
                  <select aria-label="Je joue" value={reglages.mains} disabled={enJeu} onChange={(e) => changerReglages({ mains: e.target.value as Mains })}>
                    <option value="deux">Les deux mains</option>
                    <option value="droite">La main droite (l’application joue la gauche)</option>
                    <option value="gauche">La main gauche (l’application joue la droite)</option>
                  </select>
                </label>
              )}
            </>
          )}
        </div>
      </div>

      {entete && retour && !jeuOuvert && <Conseils sujets={['morceaux', 'rythme', 'travail']} />}

      {bilan && (
        <section className="card jeu-bilan" aria-label="Résultat" ref={(el) => { if (el && !el.dataset.vu) { el.dataset.vu = '1'; el.scrollIntoView?.({ behavior: 'smooth', block: 'center' }); } }}>
          <p className="stars" aria-label={`${bilan.etoiles} étoile(s) sur 3`}>{'★'.repeat(bilan.etoiles)}{'☆'.repeat(3 - bilan.etoiles)}</p>
          <h2>{bilan.etoiles === 3 ? 'Magnifique !' : bilan.etoiles === 2 ? 'Très bien !' : bilan.etoiles === 1 ? 'Bon travail !' : 'Continuez, ça vient !'}</h2>
          {bilan.record && bilan.precision > 0 && <p className="record">🏆 Nouveau meilleur résultat sur ce morceau !</p>}
          <div className="jeu-bilan-chiffres">
            <div><span className="muted">Précision</span><strong>{pct(bilan.precision)}</strong></div>
            {bilan.rythme !== undefined && <div><span className="muted">Notes à l’heure</span><strong>{pct(bilan.rythme)}</strong></div>}
            <div><span className="muted">Durée</span><strong>{(bilan.dureeMs / 1000).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} s</strong></div>
          </div>
          <p className="muted">{bilan.jeu.justes} justes · {bilan.jeu.erreurs} erreurs · {bilan.jeu.manquees} manquées</p>
          {bilan.faibles.length > 0 && <p>Notes à retravailler : {bilan.faibles.map((f) => <strong key={f.midi} className="faible">{nom(f.midi)}</strong>)}</p>}
          {bilan.mesures.length > 0 && bilan.precision < 1 && <p>Mesures où se trouvent les fautes : {bilan.mesures.map((x) => <strong key={x} className="faible">{x}</strong>)}</p>}
          <div className="bilan-conseil" aria-label="Prochain pas">
            {prochainPas({ precision: bilan.precision, rythme: bilan.rythme, mode: bilan.jeu.mode, tempoPct, mains, facile: facile.mode !== 'original', mesures: bilan.mesures })
              .map((x) => <p key={x}>👉 {x}</p>)}
          </div>
          <div className="setup-actions">
            <button className="btn btn-primary" onClick={commencer}>↻ Rejouer</button>
            <button className="btn" onClick={() => setBilan(null)}>Fermer</button>
          </div>
        </section>
      )}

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
              width={taille.largeur}
              notes={l.notes.map(etatNote)}
              barlines={l.barlines}
              ties={l.ties}
              chiffrage={l.chiffrage}
              extent={l.extent}
            />
          </div>
        ))}
      </section>

      {(jeuOuvert || barreDefil) && (
        <div className={`jeu-piano card${jeuOuvert && pianoVisible ? '' : ' jeu-piano--compact'}`} aria-label="Barre de jeu">
          {enJeu && (
          <p className="jeu-compteurs" aria-live="polite">
            <span>Justes <strong className="ok">{jeu.justes}</strong></span>
            <span>Erreurs <strong className="err">{jeu.erreurs + jeu.manquees}</strong></span>
            <span>Étape <strong>{Math.min(jeu.index + 1, jeu.etapes.length)} / {jeu.etapes.length}</strong></span>
            {jeu.mode === 'rythme' && !jeu.enPause && <span className="muted">Le métronome compte une mesure, puis jouez chaque note à son moment.</span>}
            {jeu.enPause && <span className="attente-note" role="status">✋ L’application vous attend : jouez la note en orange, tout repartira au tempo.</span>}
          </p>
          )}
          <div className="jeu-outils">
            {jeuOuvert && (enJeu
              ? <button className="btn" onClick={toutArreter}>⏹ Arrêter la partie</button>
              : <button className="btn btn-primary" onClick={commencer}>Commencer ▶</button>)}
            {jeuOuvert && (
              <button className="btn" aria-pressed={!pianoVisible} onClick={() => { const v = !pianoVisible; setPianoVisible(v); ecrire(CLE_PIANO, v); }}>
                {pianoVisible ? '🙈 Masquer le piano virtuel' : '🎹 Afficher le piano virtuel'}
              </button>
            )}
            <button className="btn" aria-pressed={defile} onClick={() => setDefile((d) => !d)}>{defile ? '⏸ Pause' : '📜 Faire défiler'}</button>
            {jeuOuvert && (
              <button className={`btn${attendreMoi ? ' btn-on' : ''}`} role="switch" aria-checked={attendreMoi} disabled={enJeu}
                title="Une fausse note (ou un retard) arrête le défilement, et le métronome en rythme, jusqu’à ce que vous jouiez la bonne note"
                onClick={() => { const v = !attendreMoi; setAttendreMoi(v); ecrire(CLE_ATTENDRE, v); }}>
                ✋ M’attendre si je me trompe : {attendreMoi ? 'oui' : 'non'}
              </button>
            )}
            <label className="tempo defil-vitesse">
              <span>Vitesse : {vitesseDefil} % <small className="muted">(♩ = {Math.round(m.tempo * vitesseDefil / 100)})</small></span>
              <input type="range" aria-label="Vitesse du défilement" min={25} max={150} step={5} value={vitesseDefil}
                onChange={(e) => { const v = Number(e.target.value); setVitesseDefil(v); ecrire(CLE_DEFIL, v); }} />
            </label>
            {!jeuOuvert && <button className="btn" aria-label="Fermer la barre de défilement" onClick={() => { setDefile(false); setBarreDefil(false); }}>✕</button>}
          </div>
          {jeuOuvert && pianoVisible && <Piano low={etendue[0]} high={etendue[1]} marks={marques} onNoteOn={noteOn} onNoteOff={noteOff} />}
          {jeuOuvert && (
            <p className="midi-status muted small">
              {pianoVisible && <>⌨️ Clavier d’ordinateur : Q = Do{baseOctave} (← → pour changer d’octave).{' '}</>}
              {midiStatus === 'ok' ? '🎹 Clavier MIDI prêt : branchez-le à tout moment.' : midiStatus === 'unsupported' ? 'Ce navigateur ne gère pas le MIDI.' : ''}
            </p>
          )}
        </div>
      )}

      <footer className="morceau-source muted small">
        {facile.mode !== 'original' && <p><strong>Version {facile.mode === 'facile' ? 'facile' : 'très facile'} :</strong> partition simplifiée par l’application à partir de l’original.</p>}
        <p><strong>Source :</strong> {m.source}</p>
        {m.adaptation && <p><strong>Adaptation :</strong> {m.adaptation}</p>}
        {version === 'sol-fa' && m.accompagnement && <p><strong>Main gauche :</strong> {m.accompagnement}</p>}
        {morceauParId(original.id) && <p>Œuvre du domaine public ; partition écrite pour cette application.</p>}
      </footer>
    </div>
  );
}
