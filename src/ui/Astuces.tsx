import { useState } from 'react';
import { ASTUCES, astuceDuJour, astucesDe, type Sujet } from '../aide/astuces';
import './astuces.css';

/** L'astuce du jour (Accueil) : une par jour, et d'autres à la demande. */
export function AstuceDuJour() {
  const [decalage, setDecalage] = useState(0);
  const a = astuceDuJour(ASTUCES, new Date(), decalage);
  return (
    <section className="card astuce-jour" aria-label="Astuce du jour">
      <p className="astuce-eyebrow">💡 Astuce du jour</p>
      <h2>{a.titre}</h2>
      <p>{a.texte}</p>
      <button className="lien" onClick={() => setDecalage((d) => d + 1)}>Une autre astuce ›</button>
    </section>
  );
}

/** Un conseil propre à la rubrique, qui change chaque jour ; « › » pour en voir un autre. */
export function Conseils({ sujets, titre = 'Conseil' }: { sujets: Sujet[]; titre?: string }) {
  const liste = astucesDe(sujets);
  const [decalage, setDecalage] = useState(0);
  if (!liste.length) return null;
  const a = astuceDuJour(liste, new Date(), decalage);
  return (
    <aside className="conseil" aria-label={titre}>
      <span className="conseil-icone" aria-hidden>💡</span>
      <div>
        <p className="conseil-titre"><strong>{titre} — {a.titre}</strong></p>
        <p>{a.texte}</p>
      </div>
      {liste.length > 1 && <button className="conseil-suivant" aria-label="Un autre conseil" onClick={() => setDecalage((d) => d + 1)}>›</button>}
    </aside>
  );
}

const CLE_VUES = 'solfege.premiereVisite';
function lireVues(): string[] {
  try { const v = JSON.parse(localStorage.getItem(CLE_VUES) ?? '[]'); return Array.isArray(v) ? v : []; } catch { return []; }
}

/** Trois lignes pour démarrer, montrées à la première visite d'une rubrique (jusqu'à « J'ai compris »). */
export function PremiereVisite({ id, titre, lignes }: { id: string; titre: string; lignes: string[] }) {
  const [vue, setVue] = useState(() => lireVues().includes(id));
  if (vue) return null;
  const fermer = () => {
    try { localStorage.setItem(CLE_VUES, JSON.stringify([...new Set([...lireVues(), id])])); } catch { /* stockage indisponible */ }
    setVue(true);
  };
  return (
    <section className="premiere-visite" aria-label="Pour bien démarrer">
      <p className="astuce-eyebrow">👋 Pour bien démarrer</p>
      <h2>{titre}</h2>
      <ol>{lignes.map((l) => <li key={l}>{l}</li>)}</ol>
      <button className="btn btn-primary" onClick={fermer}>J’ai compris</button>
    </section>
  );
}
