import { useEffect, useMemo, useRef, useState } from 'react';
import { Staff } from '../components/Staff/Staff';
import { loadPiano, playNote, releaseNote, unlockAudio } from '../audio/piano';
import { LARGEUR_LIGNE, miseEnPage } from '../morceaux/mise-en-page';
import type { Morceau } from '../morceaux/types';
import type { ExempleNote } from './types';

/** Un petit exemple sur portée, jouable d'un clic. */
export function ExempleSonore({ exemple, titre }: { exemple: ExempleNote; titre: string }) {
  const m: Morceau = useMemo(() => ({
    id: `glossaire-${titre}`, titre, compositeur: '', epoque: '', niveau: 1, chiffrage: exemple.chiffrage ?? '4/4',
    tempo: exemple.tempo ?? 80, presentation: '', source: '', rechercheYoutube: '',
    mainDroite: exemple.droite, mainGauche: exemple.gauche ?? '', ...(exemple.levee ? { levee: exemple.levee } : {}),
  }), [exemple, titre]);
  const partition = useMemo(() => miseEnPage(m, exemple.gauche ? 'sol-fa' : 'sol', { parLigne: 4 }), [m, exemple.gauche]);
  const [actives, setActives] = useState<Set<string>>(new Set());
  const [enLecture, setEnLecture] = useState(false);
  const minuteurs = useRef<number[]>([]);
  const arreter = () => {
    minuteurs.current.forEach((t) => window.clearTimeout(t));
    minuteurs.current = [];
    for (let x = 21; x <= 108; x++) releaseNote(x);
    setActives(new Set());
    setEnLecture(false);
  };
  useEffect(() => arreter, []);

  const ecouter = async () => {
    arreter();
    await unlockAudio().catch(() => {});
    await loadPiano().catch(() => {});
    setEnLecture(true);
    const ms = 60000 / m.tempo;
    const moments = partition.moments;
    const n = Math.max(1, moments.length - 1);
    moments.forEach((mo, i) => {
      const v = exemple.dynamique === 'piano' ? 0.3
        : exemple.dynamique === 'forte' ? 1
        : exemple.dynamique === 'crescendo' ? 0.25 + (0.75 * i) / n
        : exemple.dynamique === 'decrescendo' ? 1 - (0.75 * i) / n
        : 0.75;
      const facteur = exemple.jeu === 'staccato' ? 0.3 : exemple.jeu === 'legato' ? 1.02 : 0.92;
      const debut = mo.temps * ms;
      const fin = debut + Math.max(60, mo.duree * ms * facteur);
      minuteurs.current.push(window.setTimeout(() => {
        if (!mo.lieeAvant) mo.midis.forEach((x) => playNote(x, v));
        setActives((s) => new Set([...s, ...mo.ids]));
      }, debut));
      minuteurs.current.push(window.setTimeout(() => {
        mo.midis.forEach((x) => releaseNote(x));
        setActives((s) => { const c = new Set(s); mo.ids.forEach((id) => c.delete(id)); return c; });
      }, fin));
    });
    minuteurs.current.push(window.setTimeout(() => setEnLecture(false), partition.total * ms + 300));
  };

  return (
    <div className="exemple-sonore">
      <div className="exemple-portee" aria-label="Exemple écrit">
        {partition.lignes.map((l, i) => (
          <Staff key={i} layout={l.layout} width={LARGEUR_LIGNE} barlines={l.barlines} ties={l.ties} chiffrage={l.chiffrage} extent={l.extent}
            notes={l.notes.map((x) => ({ ...x, highlight: actives.has(x.id) }))} />
        ))}
      </div>
      <button className="btn btn-primary" onClick={() => (enLecture ? arreter() : void ecouter())}>{enLecture ? '■ Arrêter' : '▶ Écouter l’exemple'}</button>
      {exemple.tempo && <span className="muted petit"> ♩ = {exemple.tempo}</span>}
    </div>
  );
}
