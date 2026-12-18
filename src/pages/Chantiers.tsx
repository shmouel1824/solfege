import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CHANTIERS, chantierParId } from '../chantiers/catalogue';
import { estOuvert, garderSource, lireEtat, marquerReussi, niveauCourant, noterPartie, oublierSource, type EtatChantier } from '../chantiers/etat';
import { basseSeule, extraireMesures, rentrerDansClavier } from '../chantiers/extraire';
import { pistesAuto } from '../chantiers/importer';
import type { Chantier, Critere, NiveauChantier } from '../chantiers/types';
import { analyserMidi, convertirMidi } from '../morceaux/importMidi';
import { simplifier, type Regles } from '../morceaux/simplifier';
import type { Morceau } from '../morceaux/types';
import { MorceauVue, type PartieJouee } from './Morceau';
import { MotsDuGlossaire } from './Glossaire';
import '../chantiers/chantiers.css';
import { Conseils, PremiereVisite } from '../ui/Astuces';

const AUCUNE: Regles = { transposer: false, mainGauche: false, accords: false, zone: false, pointes: false, doubles: false, repetees: false };
const pct = (x: number) => `${Math.round(x * 100)} %`;
const MAINS = { deux: 'deux mains', droite: 'main droite', gauche: 'main gauche' } as const;
const MODES = { attente: 'Attente', rythme: 'Rythme' } as const;
const youtube = (q: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;

export function texteCritere(c: Critere): string {
  return `${pct(c.precision)} de réussite ou plus, ${MAINS[c.mains]}, mode « ${MODES[c.mode]} »${c.mode === 'attente' ? ' (ou « Rythme »)' : ''}, tempo ${c.tempoPct} % ou plus, partition originale`;
}

/** Le morceau à jouer pour un niveau : le passage de la partition importée, éventuellement allégé ou simplifié. */
export function morceauDuNiveau(c: Chantier, source: Morceau, nv: NiveauChantier, melodie?: Morceau): Morceau | null {
  if (!nv.passage) return null;
  const id = `chantier-${c.id}-n${nv.numero}`;
  const base = nv.alleger?.droite === 'melodie' && melodie ? { ...source, mainDroite: melodie.mainDroite } : source;
  let x = extraireMesures(base, nv.passage.de, nv.passage.a, id);
  if (nv.alleger?.gauche === 'basse') x = basseSeule(x);
  if (nv.simplifier) x = { ...simplifier(x, { ...AUCUNE, ...nv.simplifier }, { de: 0, a: 127 }).morceau, id };
  if (c.clavier) x = rentrerDansClavier(x, c.clavier.de, c.clavier.a).morceau;
  return {
    ...x,
    titre: `${c.titre} — niveau ${nv.numero}`,
    compositeur: `Mesures ${nv.passage.de} à ${nv.passage.a}`,
    presentation: nv.objectif,
    rechercheYoutube: c.ecouter[c.ecouter.length - 1]?.recherche ?? c.titre,
  };
}

/** La partition du chantier : celle qu'il fournit lui-même, sinon celle que l'utilisateur a importée. */
export function sourceDuChantier(c: Chantier, e: EtatChantier): { source?: Morceau; melodie?: Morceau } {
  if (c.partition) return { source: c.partition.morceau, melodie: c.partition.melodie };
  return { source: e.source, melodie: e.melodie };
}

export function ChantiersListe() {
  return (
    <div className="chantiers">
      <header>
        <h1>🏗️ Mes chantiers</h1>
        <p className="muted">Une œuvre que vous voulez vraiment maîtriser, apprise niveau par niveau, du tout premier pas jusqu’au concert.</p>
      </header>
      <PremiereVisite id="chantiers" titre="Un chantier, comment ça marche ?" lignes={[
        'Un chantier fait apprendre une grande œuvre en une vingtaine de niveaux, du premier pas au concert.',
        'Chaque niveau a sa fiche (nouveau, échauffement, marche à suivre, pièges) et un critère pour passer au suivant.',
        'Comptez une séance d’environ 25 minutes par jour : le carnet de bord vous dit quoi faire.',
      ]} />
      <Conseils sujets={['chantiers', 'travail']} />
      <div className="grid-cards">
        {CHANTIERS.map((c) => {
          const e = lireEtat(c.id);
          const fait = c.niveaux.filter((n) => e.reussis.includes(n.numero)).length;
          return (
            <Link key={c.id} to={`/chantiers/${c.id}`} className="card feature-card">
              <div className="icon" aria-hidden>🎼</div>
              <h2>{c.titre}</h2>
              <p>{c.sousTitre}</p>
              <div className="barre" aria-label={`${fait} niveaux réussis sur ${c.niveaux.length}`}><span style={{ width: `${(100 * fait) / c.niveaux.length}%` }} /></div>
              <p className="muted petit">{fait}/{c.niveaux.length} niveaux réussis</p>
            </Link>
          );
        })}
      </div>
      <p className="muted">Pour ouvrir un nouveau chantier, demandez à Claude : « Prépare-moi un chantier pour… ».</p>
    </div>
  );
}

function Importer({ c, onFait }: { c: Chantier; onFait: (e: EtatChantier) => void }) {
  const [erreur, setErreur] = useState<string[] | null>(null);
  const lireFichier = async (f: File) => {
    setErreur(null);
    try {
      const data = new Uint8Array(await f.arrayBuffer());
      const a = analyserMidi(data);
      const options = { ...pistesAuto(a), ...c.fichier!.import, nomFichier: f.name, titre: c.titre };
      const { morceau } = convertirMidi(data, options);
      const pb = c.fichier!.verifier(morceau);
      if (pb.length) { setErreur(pb); return; }
      const avecMelodie = c.niveaux.some((n) => n.alleger?.droite === 'melodie');
      onFait(garderSource(c.id, morceau, avecMelodie ? convertirMidi(data, { ...options, melodie: true }).morceau : undefined));
    } catch (e) {
      setErreur([e instanceof Error ? e.message : 'Fichier illisible.']);
    }
  };
  return (
    <section className="card importer" aria-label="Importer la partition">
      <h2>📥 Votre partition</h2>
      <p>{c.fichier?.explication}</p>
      <label className="btn btn-primary">
        Choisir le fichier MIDI…
        <input type="file" accept=".mid,.midi,audio/midi" hidden aria-label="Fichier MIDI du chantier" onChange={(e) => { const f = e.target.files?.[0]; if (f) void lireFichier(f); e.target.value = ''; }} />
      </label>
      {erreur && (
        <div className="erreur" role="alert">
          <p>Ce fichier ne correspond pas au chantier :</p>
          <ul>{erreur.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      )}
    </section>
  );
}

export function ChantierAccueil() {
  const { id } = useParams();
  const c = id ? chantierParId(id) : undefined;
  const [etat, setEtat] = useState(() => (c ? lireEtat(c.id) : null));
  if (!c || !etat) return <div className="card"><h1>Chantier introuvable</h1><Link className="btn" to="/chantiers">Mes chantiers</Link></div>;
  const courant = niveauCourant(etat, c.niveaux.length);
  const fait = c.niveaux.filter((n) => etat.reussis.includes(n.numero)).length;
  const journal = [...etat.journal].reverse().slice(0, 8);
  return (
    <div className="chantiers">
      <Link to="/chantiers" className="retour">← Mes chantiers</Link>
      <header>
        <p className="eyebrow">Chantier</p>
        <h1>{c.titre}</h1>
        <p className="muted">{c.sousTitre}</p>
      </header>

      {!sourceDuChantier(c, etat).source ? <Importer c={c} onFait={setEtat} /> : (
        <section className="card carnet" aria-label="Carnet de bord">
          <h2>📒 Carnet de bord</h2>
          <div className="barre"><span style={{ width: `${(100 * fait) / c.niveaux.length}%` }} /></div>
          <p><strong>{fait}/{c.niveaux.length}</strong> niveaux réussis · niveau en cours : <strong>{courant} — {c.niveaux[courant].titre}</strong></p>
          <div className="seance">
            <h3>Séance du jour (environ 25 minutes)</h3>
            <ol>
              <li>Échauffement du niveau {courant} (5 min)</li>
              <li>Niveau {courant} : <Link to={`/chantiers/${c.id}/niveau/${courant}`}>{c.niveaux[courant].titre}</Link> (15 min)</li>
              {courant > 0 && <li>Révision du niveau {courant - 1}, une fois au tempo exigé (5 min)</li>}
            </ol>
            <Link className="btn btn-primary" to={`/chantiers/${c.id}/niveau/${courant}`}>Commencer la séance</Link>
          </div>
          {journal.length > 0 && (
            <details>
              <summary>Dernières parties</summary>
              <table className="aide-table">
                <thead><tr><th>Date</th><th>Niveau</th><th>Réussite</th><th>Tempo</th><th>Mode</th></tr></thead>
                <tbody>
                  {journal.map((p) => (
                    <tr key={p.date}><td>{new Date(p.date).toLocaleDateString('fr-FR')}</td><td>{p.niveau}</td><td>{pct(p.precision)}{p.reussi ? ' ✓' : ''}</td><td>{p.tempoPct} %</td><td>{MODES[p.mode]}, {MAINS[p.mains]}</td></tr>
                  ))}
                </tbody>
              </table>
            </details>
          )}
          {c.partition ? <p className="muted petit">Partition : {c.partition.morceau.source}</p> : etat.source && <p className="muted petit">Partition importée : {etat.source.source.replace(/ — notes.*$/, '')} <button className="lien" onClick={() => { if (window.confirm('Retirer la partition importée ? Votre progression est gardée.')) setEtat(oublierSource(c.id)); }}>Retirer</button></p>}
        </section>
      )}

      <section className="card">
        <h2>🎯 Les niveaux</h2>
        <ol className="niveaux">
          {c.niveaux.map((nv) => {
            const reussi = etat.reussis.includes(nv.numero);
            const ouvert = estOuvert(etat, nv.numero);
            const best = etat.meilleurs[nv.numero];
            return (
              <li key={nv.numero} className={reussi ? 'reussi' : nv.numero === courant ? 'courant' : ouvert ? '' : 'ferme'}>
                <span className="pastille" aria-hidden>{reussi ? '✓' : ouvert ? nv.numero : '🔒'}</span>
                <Link to={`/chantiers/${c.id}/niveau/${nv.numero}`}>{nv.numero}. {nv.titre}</Link>
                {best && <span className="muted petit"> · meilleur : {pct(best.precision)} à {best.tempoPct} %</span>}
              </li>
            );
          })}
        </ol>
      </section>

      <section className="card">
        <h2>🎼 L’œuvre</h2>
        {c.presentation.map((p) => <p key={p}>{p}</p>)}
        <h3>La grille</h3>
        <ol className="grille">{c.grille.accords.map((a, i) => <li key={i}><span className="muted">{i + 1}</span> {a}</li>)}</ol>
        <p>{c.grille.explication}</p>
        <h3>Plan du morceau</h3>
        <table className="aide-table">
          <thead><tr><th>Mesures</th><th>Contenu</th></tr></thead>
          <tbody>{c.plan.map((p) => <tr key={p.mesures}><td>{p.mesures}</td><td>{p.contenu}</td></tr>)}</tbody>
        </table>
        <h3>À écouter</h3>
        <ul>{c.ecouter.map((e) => <li key={e.titre}><a href={youtube(e.recherche)} target="_blank" rel="noopener noreferrer">▶ {e.titre}</a></li>)}</ul>
      </section>
    </div>
  );
}

export function ChantierNiveau() {
  const { id, n } = useParams();
  const c = id ? chantierParId(id) : undefined;
  const nv = c?.niveaux[Number(n)];
  const [etat, setEtat] = useState(() => (c ? lireEtat(c.id) : null));
  const [derniere, setDerniere] = useState<{ p: PartieJouee; reussi: boolean } | null>(null);
  useEffect(() => { try { window.scrollTo(0, 0); } catch { /* jsdom */ } setDerniere(null); }, [id, n]);
  const morceau = useMemo(() => {
    if (!c || !nv || !etat) return null;
    const { source, melodie } = sourceDuChantier(c, etat);
    return source ? morceauDuNiveau(c, source, nv, melodie) : null;
  }, [c, nv, etat]);
  if (!c || !nv || !etat) return <div className="card"><h1>Niveau introuvable</h1><Link className="btn" to="/chantiers">Mes chantiers</Link></div>;
  const reussi = etat.reussis.includes(nv.numero);
  const suivant = c.niveaux[nv.numero + 1];
  const precedent = c.niveaux[nv.numero - 1];
  const partie = (p: PartieJouee) => {
    const r = noterPartie(c.id, nv.numero, nv.critere, p);
    setEtat(r.etat);
    setDerniere({ p, reussi: r.reussi });
  };
  return (
    <div className="chantiers niveau" key={nv.numero}>
      <Link to={`/chantiers/${c.id}`} className="retour">← {c.titre} : carnet de bord</Link>
      <header>
        <p className="eyebrow">{c.titre} · niveau {nv.numero} (de 0 à {c.niveaux.length - 1})</p>
        <h1>{nv.titre}{reussi && <span className="ok"> ✓</span>}</h1>
        <p className="objectif">{nv.objectif}</p>
      </header>
      {!estOuvert(etat, nv.numero) && <p className="card avertir">🔒 Ce niveau n’est pas encore ouvert : réussissez d’abord le niveau {nv.numero - 1}. Vous pouvez quand même lire la fiche et vous entraîner.</p>}

      <div className="fiche-grille">
        <section className="card"><h2>✨ Ce qui est nouveau</h2><ul>{nv.nouveau.map((x) => <li key={x}>{x}</li>)}</ul></section>
        <section className="card"><h2>🔥 Échauffement</h2><ul>{nv.echauffement.map((x) => <li key={x}>{x}</li>)}</ul></section>
      </div>
      <section className="card"><h2>👣 Marche à suivre</h2><ol>{nv.etapes.map((x) => <li key={x}>{x}</li>)}</ol></section>
      {nv.alleger && (
        <p className="card allege">🪶 Partition allégée pour ce niveau : {[nv.alleger.droite === 'melodie' && 'la mélodie seule à la main droite', nv.alleger.gauche === 'basse' && 'la basse seule à la main gauche'].filter(Boolean).join(', ')}.</p>
      )}
      <div className="fiche-grille">
        <section className="card"><h2>💡 Conseils</h2><ul>{nv.conseils.map((x) => <li key={x}>{x}</li>)}</ul></section>
        <section className="card"><h2>⚠️ Pièges</h2><ul>{nv.pieges.map((x) => <li key={x}>{x}</li>)}</ul></section>
      </div>
      {nv.saviezVous && <section className="card saviez" aria-label="Le saviez-vous ?"><h2>📜 Le saviez-vous ?</h2><p>{nv.saviezVous}</p></section>}
      <MotsDuGlossaire texte={[nv.objectif, ...nv.nouveau, ...nv.echauffement, ...nv.etapes, ...nv.conseils, ...nv.pieges, nv.saviezVous ?? ''].join(' ')} />
      <section className="card critere" aria-label="Pour passer au niveau suivant">
        <h2>🎯 Pour passer au niveau suivant</h2>
        {nv.critere ? <p>{texteCritere(nv.critere)}.</p> : <p>Écoutez, lisez, puis cliquez sur « J’ai compris ».</p>}
        {!nv.critere && !reussi && <button className="btn btn-primary" onClick={() => setEtat(marquerReussi(c.id, nv.numero))}>J’ai compris ✓</button>}
        {etat.meilleurs[nv.numero] && <p className="muted">Votre meilleur résultat : {pct(etat.meilleurs[nv.numero].precision)} à {etat.meilleurs[nv.numero].tempoPct} %.</p>}
        {derniere && (derniere.reussi
          ? <p className="bravo" role="status">🎉 Niveau réussi !{suivant && <> <Link className="btn btn-primary" to={`/chantiers/${c.id}/niveau/${suivant.numero}`}>Niveau {suivant.numero} →</Link></>}</p>
          : <p role="status">Partie notée : {pct(derniere.p.precision)} à {derniere.p.tempoPct} %{derniere.p.facile ? ' (version facile : elle ne compte pas pour passer)' : ''}. {nv.critere && derniere.p.precision >= nv.critere.precision && derniere.p.tempoPct < nv.critere.tempoPct ? `Montez le tempo à ${nv.critere.tempoPct} %.` : 'Encore un effort !'}</p>)}
      </section>

      {!sourceDuChantier(c, etat).source && <p className="card avertir">📥 Importez d’abord votre fichier MIDI sur la <Link to={`/chantiers/${c.id}`}>page du chantier</Link> : la partition de chaque niveau en est tirée.</p>}
      {morceau && (
        <MorceauVue key={`${c.id}-${nv.numero}`} m={morceau} retour={false} entete={false}
          depart={{ version: 'sol-fa', mains: nv.depart.mains, mode: nv.depart.mode, tempoPct: nv.depart.tempoPct }}
          onPartie={partie} />
      )}

      <nav className="fiche-nav" aria-label="Niveaux voisins">
        {precedent ? <Link className="btn" to={`/chantiers/${c.id}/niveau/${precedent.numero}`}>← Niveau {precedent.numero}</Link> : <span />}
        {suivant ? <Link className="btn" to={`/chantiers/${c.id}/niveau/${suivant.numero}`}>Niveau {suivant.numero} →</Link> : <span />}
      </nav>
    </div>
  );
}
