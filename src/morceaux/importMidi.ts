import { Midi } from '@tonejs/midi';
import { measureBeats, type Chiffrage } from '../theory/duration';
import { midiToPitch, pitchName } from '../theory/pitch';
import type { Morceau } from './types';

/**
 * Importer un fichier MIDI de l'élève dans « Ma réserve ».
 * Tout se passe dans le navigateur : le fichier n'est envoyé nulle part.
 * Les notes sont arrondies à une grille (double croche ou croche), coupées aux barres de mesure (avec liaisons),
 * et chaque main devient une voix monophonique (les notes qui commencent ensemble forment un accord).
 */
export interface PisteInfo { index: number; nom: string; notes: number; grave?: number; aigu?: number }
export interface AnalyseMidi { pistes: PisteInfo[]; chiffrage: string; tempo: number; bemols: boolean }

export interface OptionsImport {
  /** Piste(s) de la main droite (plusieurs pistes sont réunies). */
  droite: number | number[];
  /** Piste de la main gauche, « separer » = la même piste coupée à Do3, ou aucune. */
  gauche: number | 'separer' | null;
  /** Précision : double croche ou croche. */
  grille: 'dc' | 'c';
  titre?: string;
  nomFichier?: string;
  /** Main droite : ne garder que la voix du dessus (la mélodie), d'après les vraies durées des notes. */
  melodie?: boolean;
  /** Combler les petits silences (en unités de grille) laissés par un jeu détaché : la note précédente est prolongée. */
  combler?: number;
  /**
   * Arrêter chaque note à l'attaque suivante de la même main (fichiers transcrits d'un enregistrement :
   * la pédale y allonge les notes, ce qui cache la mélodie quand on ne garde que la voix du dessus).
   */
  couper?: boolean;
}

/** Les toniques des gammes majeures qui s'écrivent avec des bémols : Fa, Si♭, Mi♭, La♭, Ré♭, Sol♭. */
const TONIQUES_BEMOLS = new Set([5, 10, 3, 8, 1, 6]);
const MAJEURE = [0, 2, 4, 5, 7, 9, 11];

/**
 * La gamme majeure (tonique, de 0 = Do à 11 = Si) qui contient le plus de notes du morceau, pondérées par leur durée.
 * Une tonalité mineure tombe sur sa relative majeure, qui a la même armure : c'est tout ce qu'il faut pour écrire les altérations.
 */
export function toniqueProbable(notes: { midi: number; duree: number }[]): number {
  const poids = Array.from({ length: 12 }, () => 0);
  for (const n of notes) poids[((n.midi % 12) + 12) % 12] += Math.max(0.05, n.duree);
  let meilleure = 0, score = -1;
  // ordre du cercle des quintes à partir de Do : à égalité, l'armure la plus simple l'emporte
  for (const t of [0, 7, 5, 2, 10, 9, 3, 4, 8, 11, 1, 6]) {
    const s = MAJEURE.reduce((acc, d) => acc + poids[(t + d) % 12], 0);
    if (s > score + 1e-9) { score = s; meilleure = t; }
  }
  return meilleure;
}

const GEREES: Chiffrage[] = ['2/4', '3/4', '4/4', '3/8', '6/8'];
const SEPARATION = 60; // Do3 : à partir de là, main droite

function lire(data: ArrayBuffer | Uint8Array): Midi {
  try {
    return new Midi(data instanceof Uint8Array ? data : new Uint8Array(data));
  } catch {
    throw new Error('Ce n’est pas un fichier MIDI lisible (.mid ou .midi).');
  }
}

export function analyserMidi(data: ArrayBuffer | Uint8Array): AnalyseMidi {
  const m = lire(data);
  const sig = m.header.timeSignatures[0]?.timeSignature ?? [4, 4];
  return {
    pistes: m.tracks.map((t, index) => {
      const hauteurs = t.notes.map((n) => n.midi);
      return {
        index,
        nom: t.name?.trim() || t.instrument?.name || `Piste ${index + 1}`,
        notes: t.notes.length,
        ...(hauteurs.length ? { grave: Math.min(...hauteurs), aigu: Math.max(...hauteurs) } : {}),
      };
    }),
    chiffrage: `${sig[0]}/${sig[1]}`,
    tempo: m.header.tempos[0]?.bpm ?? 120,
    bemols: m.header.keySignatures.length
      ? (m.header.keySignatures[0].key.length > 1 && m.header.keySignatures[0].key.includes('b')) || (m.header.keySignatures[0].key === 'F' && m.header.keySignatures[0].scale !== 'minor')
      : TONIQUES_BEMOLS.has(toniqueProbable(m.tracks.flatMap((t) => t.notes.map((n) => ({ midi: n.midi, duree: n.duration }))))),
  };
}

/** Une durée en doubles croches → figures (les plus longues d'abord), à lier entre elles. */
export function decomposer(unites: number): string[] {
  const FIG: [number, string][] = [[16, 'r'], [12, 'b.'], [8, 'b'], [6, 'n.'], [4, 'n'], [3, 'c.'], [2, 'c'], [1, 'dc']];
  const out: string[] = [];
  let reste = unites;
  while (reste > 0) {
    const [u, f] = FIG.find(([x]) => x <= reste)!;
    out.push(f);
    reste -= u;
  }
  return out;
}

interface Evt { debut: number; fin: number; hauteurs: number[] }

/** Notes (en unités de grille) → événements monophoniques : un accord par début, coupé au début suivant. */
function voix(notes: { midi: number; debut: number; fin: number }[], combler = 0, mesure = 0): Evt[] {
  const parDebut = new Map<number, { midi: number; fin: number }[]>();
  for (const n of notes) parDebut.set(n.debut, [...(parDebut.get(n.debut) ?? []), n]);
  const debuts = [...parDebut.keys()].sort((a, b) => a - b);
  return debuts.map((d, i) => {
    const groupe = parDebut.get(d)!;
    const suivant = debuts[i + 1] ?? Infinity;
    let fin = Math.min(Math.max(...groupe.map((g) => g.fin)), suivant);
    // la note suivante, ou à défaut la barre de mesure suivante, si l'écart est minime
    const cible = suivant !== Infinity ? suivant : mesure > 0 ? Math.ceil(fin / mesure) * mesure : fin;
    if (combler > 0 && cible - fin <= combler) fin = cible;
    return { debut: d, fin: Math.max(d + 1, fin), hauteurs: [...new Set(groupe.map((g) => g.midi))].sort((a, b) => a - b) };
  });
}

/** Écrit une voix au format de l'application, coupée en mesures de `mesure` unités. */
function ecrire(ev: Evt[], mesure: number, nbMesures: number, nom: (m: number) => string, facteur: number): string {
  const mesures: string[][] = Array.from({ length: nbMesures }, () => []);
  const poser = (debut: number, fin: number, texte: string | null) => {
    let t = debut;
    while (t < fin) {
      const k = Math.floor(t / mesure);
      const finSegment = Math.min(fin, (k + 1) * mesure);
      const figures = decomposer((finSegment - t) * facteur);
      figures.forEach((f, i) => {
        const derniere = finSegment === fin && i === figures.length - 1;
        mesures[k].push(texte === null ? `-:${f}` : `${texte}:${f}${derniere ? '' : '~'}`);
      });
      t = finSegment;
    }
  };
  let t = 0;
  for (const e of ev) {
    if (e.debut > t) poser(t, e.debut, null);
    poser(e.debut, e.fin, e.hauteurs.map(nom).join('+'));
    t = e.fin;
  }
  if (t < nbMesures * mesure) poser(t, nbMesures * mesure, null);
  return mesures.map((m) => m.join(' ')).join(' | ');
}

export function convertirMidi(data: ArrayBuffer | Uint8Array, o: OptionsImport): { morceau: Morceau; avertissements: string[] } {
  const midi = lire(data);
  const a = analyserMidi(data);
  const avertissements: string[] = [];
  let chiffrage = a.chiffrage as Chiffrage;
  if (!GEREES.includes(chiffrage)) {
    avertissements.push(`La mesure ${a.chiffrage} n’est pas encore gérée : le morceau est écrit en 4/4.`);
    chiffrage = '4/4';
  }
  const ppq = midi.header.ppq;
  const pas = o.grille === 'dc' ? ppq / 4 : ppq / 2; // ticks par unité de grille
  const facteur = o.grille === 'dc' ? 1 : 2; // unités de grille → doubles croches
  const enGrille = (ticks: number) => Math.round(ticks / pas);
  const conv = (ns: { midi: number; ticks: number; durationTicks: number }[]) =>
    ns.map((n) => ({ midi: n.midi, debut: enGrille(n.ticks), fin: Math.max(enGrille(n.ticks) + 1, enGrille(n.ticks + n.durationTicks)) }));

  const indices = Array.isArray(o.droite) ? o.droite : [o.droite];
  if (!indices.length || indices.some((i) => !midi.tracks[i])) throw new Error('Piste introuvable.');
  let droite = indices.flatMap((i) => midi.tracks[i].notes).sort((x, y) => x.ticks - y.ticks || x.midi - y.midi);
  let gauche: typeof droite = [];
  if (o.gauche === 'separer') {
    gauche = droite.filter((n) => n.midi < SEPARATION);
    droite = droite.filter((n) => n.midi >= SEPARATION);
  } else if (typeof o.gauche === 'number') {
    gauche = midi.tracks[o.gauche]?.notes ?? [];
  }
  if (droite.length + gauche.length === 0) throw new Error('Aucune note dans les pistes choisies.');

  const combler = o.combler ?? 0;
  const couper = (ns: { midi: number; debut: number; fin: number }[]) => {
    if (!o.couper) return ns;
    const debuts = [...new Set(ns.map((n) => n.debut))].sort((x, y) => x - y);
    return ns.map((n) => {
      const suivant = debuts.find((d) => d > n.debut);
      return suivant === undefined ? n : { ...n, fin: Math.min(n.fin, suivant) };
    });
  };
  let notesD = couper(conv(droite));
  if (o.melodie) {
    // une note appartient à la mélodie si aucune note plus aiguë ne sonne au moment où elle commence
    notesD = notesD.filter((n) => !notesD.some((m) => m !== n && m.midi > n.midi && m.debut <= n.debut && m.fin > n.debut));
  }
  const mesure = Math.round((measureBeats(chiffrage) * 4) / facteur); // en unités de grille
  const evD = voix(notesD, combler, mesure);
  const evG = voix(couper(conv(gauche)), combler, mesure);
  const fin = Math.max(...[...evD, ...evG].map((e) => e.fin));
  const nbMesures = Math.max(1, Math.ceil(fin / mesure));
  const prefer = a.bemols ? 'flat' : 'sharp';
  const nom = (m: number) => pitchName(midiToPitch(m, prefer));
  const tempo = Math.round(Math.min(200, Math.max(40, a.tempo)));
  const titre = o.titre?.trim() || (o.nomFichier ?? 'Morceau importé').replace(/\.(mid|midi)$/i, '');
  const cle = `${o.nomFichier ?? 'midi'}-${o.droite}-${o.gauche}-${o.grille}-${o.melodie ? 'mel-' : ''}${droite.length}-${gauche.length}`;
  let h = 0;
  for (const c of cle) h = (h * 31 + c.charCodeAt(0)) >>> 0;

  return {
    morceau: {
      id: `import-${h.toString(36)}`,
      titre,
      compositeur: 'Importé (fichier MIDI)',
      epoque: `${nbMesures} mesure${nbMesures > 1 ? 's' : ''} à ${chiffrage}`,
      niveau: 3,
      chiffrage,
      tempo,
      presentation: 'Un morceau importé depuis votre fichier MIDI. Il reste uniquement dans votre navigateur.',
      source: `Fichier « ${o.nomFichier ?? 'MIDI'} » importé par vous — notes arrondies à la ${o.grille === 'dc' ? 'double croche' : 'croche'}. Usage personnel ; rien n’est publié.`,
      mainDroite: ecrire(evD, mesure, nbMesures, nom, facteur),
      mainGauche: ecrire(evG, mesure, nbMesures, nom, facteur),
      ...(gauche.length ? { accompagnement: o.gauche === 'separer' ? 'Notes sous Do3 du fichier.' : 'Piste de main gauche du fichier.' } : {}),
      rechercheYoutube: '',
    },
    avertissements,
  };
}
