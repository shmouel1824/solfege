import { useState } from 'react';
import { Staff, type StaffNote } from '../components/Staff/Staff';
import { Piano, type KeyMark } from '../components/Piano/Piano';
import { parsePitch } from '../theory/pitch';
import { parseDuree } from '../theory/duration';
import {
  APPARENCE_DEFAUT, COULEURS_ACTIVE, ZOOM_MAX, ZOOM_MIN, ecrireApparence, lireApparence, type Apparence,
} from '../storage/apparence';
import type { Theme } from '../ui/Layout';
import './reglages.css';

const COULEURS_JUSTE: { nom: string; valeur: string | null }[] = [
  { nom: 'Vert', valeur: null }, { nom: 'Bleu', valeur: '#1f6feb' }, { nom: 'Turquoise', valeur: '#0e9aa7' }, { nom: 'Noir', valeur: '#111111' },
];
const COULEURS_FAUSSE: { nom: string; valeur: string | null }[] = [
  { nom: 'Orange', valeur: null }, { nom: 'Rouge foncé', valeur: '#a4161a' }, { nom: 'Gris', valeur: '#8a8f98' }, { nom: 'Violet', valeur: '#8e44ad' },
];
/** Teintes par défaut du thème clair, pour l'aperçu des pastilles « par défaut ». */
const DEFAUTS = { active: '#d62828', juste: '#2b8a5c', fausse: '#e8820c' } as const;

const THEMES: { valeur: Theme; nom: string }[] = [
  { valeur: 'clair', nom: '☀️ Clair' }, { valeur: 'sombre', nom: '🌙 Sombre' }, { valeur: 'auto', nom: '🖥️ Automatique' },
];

/** La petite partition d'aperçu : deux notes justes, la note active, une fausse note, la suite. */
const APERCU: { n: string; d: string; etat: StaffNote['state'] }[] = [
  { n: 'Do3', d: 'noire', etat: 'ok' }, { n: 'Mi3', d: 'noire', etat: 'ok' }, { n: 'Sol3', d: 'noire', etat: 'err' },
  { n: 'Fa3', d: 'noire', etat: 'target' }, { n: 'La3', d: 'noire', etat: 'idle' }, { n: 'Sol3', d: 'blanche', etat: 'idle' },
];

function Pastilles({ titre, choix, valeur, defaut, onChange }: {
  titre: string; choix: { nom: string; valeur: string | null }[]; valeur: string | null; defaut: string; onChange: (v: string | null) => void;
}) {
  const libre = valeur !== null && !choix.some((c) => c.valeur === valeur);
  return (
    <div className="pastilles" role="radiogroup" aria-label={titre}>
      {choix.map((c) => (
        <button key={c.nom} role="radio" aria-checked={valeur === c.valeur} className={`pastille${valeur === c.valeur ? ' on' : ''}`}
          onClick={() => onChange(c.valeur)}>
          <span className="rond" style={{ background: c.valeur ?? defaut }} aria-hidden />
          {c.nom}{c.valeur === null ? ' (par défaut)' : ''}
        </button>
      ))}
      <label className={`pastille${libre ? ' on' : ''}`}>
        <input type="color" aria-label={`${titre} : couleur libre`} value={valeur ?? defaut} onChange={(e) => onChange(e.target.value)} />
        Autre…
      </label>
    </div>
  );
}

export function Reglages({ theme, onThemeChange }: { theme: Theme; onThemeChange: (t: Theme) => void }) {
  const [a, setA] = useState<Apparence>(() => lireApparence());
  const changer = (p: Partial<Apparence>) => { const n = { ...a, ...p }; setA(n); ecrireApparence(n); };

  const notes: StaffNote[] = APERCU.map((x, i) => ({
    id: `a${i}`, pitch: parsePitch(x.n), x: 110 + i * 90, state: x.etat, duree: parseDuree(x.d),
    ...(a.noms ? { nom: x.n.replace(/\d+$/, '') } : {}),
  }));
  const marques = new Map<number, KeyMark>([[60, 'ok'], [64, 'ok'], [67, 'err'], [65, 'hint']]);

  return (
    <div className="reglages">
      <section className="card">
        <h1>⚙️ Réglages</h1>
        <p className="muted">Ces réglages valent pour toute l’application : morceaux, chantiers, lecture de notes, cours et exercices. Ils sont enregistrés sur cet appareil.</p>
        <div className="apercu" aria-label="Aperçu">
          <p className="apercu-legende">Aperçu : deux notes justes, une fausse note, puis <strong>la note où vous êtes</strong>.</p>
          <Staff layout="sol" width={680} chiffrage="4/4" notes={notes} barlines={[438]} />
          <div className="apercu-piano">
            <Piano low={60} high={71} marks={marques} showLabels onNoteOn={() => {}} />
          </div>
        </div>
      </section>

      <section className="card">
        <h2>La note active</h2>
        <p className="muted">La note que vous devez jouer maintenant, sur la partition et sur le piano.</p>
        <Pastilles titre="Couleur de la note active" choix={COULEURS_ACTIVE} valeur={a.active} defaut={DEFAUTS.active} onChange={(v) => changer({ active: v })} />
        <label className="check reglage-ligne">
          <input type="checkbox" checked={a.bande} onChange={(e) => changer({ bande: e.target.checked })} />
          <span><strong>Bande verticale</strong> derrière la note active, pour la repérer d’un coup d’œil.</span>
        </label>
      </section>

      <section className="card">
        <h2>Notes justes et fausses notes</h2>
        <h3>Note juste</h3>
        <Pastilles titre="Couleur des notes justes" choix={COULEURS_JUSTE} valeur={a.juste} defaut={DEFAUTS.juste} onChange={(v) => changer({ juste: v })} />
        <h3>Fausse note</h3>
        <Pastilles titre="Couleur des fausses notes" choix={COULEURS_FAUSSE} valeur={a.fausse} defaut={DEFAUTS.fausse} onChange={(v) => changer({ fausse: v })} />
      </section>

      <section className="card">
        <h2>La partition des morceaux</h2>
        <label className="reglage-ligne zoom">
          <span>Taille : <strong>{Math.round(a.zoom * 100)} %</strong></span>
          <input type="range" aria-label="Taille de la partition" min={ZOOM_MIN * 100} max={ZOOM_MAX * 100} step={10} value={Math.round(a.zoom * 100)}
            onChange={(e) => changer({ zoom: Number(e.target.value) / 100 })} />
        </label>
        <p className="muted">Plus grande, la partition met moins de mesures par ligne : pratique sur une tablette posée sur le piano.</p>
        <label className="check reglage-ligne">
          <input type="checkbox" checked={a.noms} onChange={(e) => changer({ noms: e.target.checked })} />
          <span><strong>Nom des notes</strong> sous la portée (Do, Ré, Mi…). Une aide pour débuter, à retirer dès que possible.</span>
        </label>
      </section>

      <section className="card">
        <h2>Thème</h2>
        <div className="pastilles" role="radiogroup" aria-label="Thème">
          {THEMES.map((t) => (
            <button key={t.valeur} role="radio" aria-checked={theme === t.valeur} className={`pastille${theme === t.valeur ? ' on' : ''}`} onClick={() => onThemeChange(t.valeur)}>{t.nom}</button>
          ))}
        </div>
      </section>

      <p className="reglages-fin">
        <button className="btn" onClick={() => changer({ ...APPARENCE_DEFAUT })}>↺ Revenir aux réglages d’origine</button>
      </p>
    </div>
  );
}
