import { beats, measureBeats, type Chiffrage, type Duree, type Figure } from '../theory/duration';
import { parsePitch, type Pitch } from '../theory/pitch';

/**
 * Écriture compacte d'une voix, mesure par mesure (séparées par « | ») :
 *   « Do3:n Ré3:c Mi3 | Sol3:b. | -:n Do3+Mi3:b »
 * - note française avec octave (Do3 = Do central), altérations ♯ ♭ ;
 * - « - » = silence ; « Do2+Sol2 » = notes jouées ensemble ;
 * - durée après « : » : r ronde, b blanche, n noire, c croche, dc double croche, « . » pointée ;
 *   sans durée, la note reprend la durée précédente ;
 * - « ~ » à la fin : liée à la note suivante.
 */
export interface Evenement {
  mesure: number;
  /** Début dans la mesure, en noires. */
  debut: number;
  /** Début depuis le début du morceau, en noires. */
  temps: number;
  duree: Duree;
  /** Vide pour un silence. */
  notes: Pitch[];
  lie: boolean;
}

const CODES: Record<string, Figure> = { r: 'ronde', b: 'blanche', n: 'noire', c: 'croche', dc: 'double-croche' };

export function parseDureeCode(code: string): Duree {
  const pointee = code.endsWith('.');
  const figure = CODES[pointee ? code.slice(0, -1) : code];
  if (!figure) throw new Error(`Durée inconnue : « ${code} »`);
  return pointee ? { figure, pointee } : { figure };
}

/** Lit une voix ; `levee` = durée de la mesure incomplète du début (anacrouse), en noires. */
export function parseVoix(texte: string, chiffrage: Chiffrage, levee = 0): Evenement[] {
  const out: Evenement[] = [];
  const mesureLen = measureBeats(chiffrage);
  let courante: Duree = { figure: 'noire' };
  let temps = 0;
  texte.split('|').map((m) => m.trim()).forEach((m, i) => {
    let debut = 0;
    for (const tok of m.split(/\s+/).filter(Boolean)) {
      const lie = tok.endsWith('~');
      const t = lie ? tok.slice(0, -1) : tok;
      const [noteTxt, code] = t.split(':');
      if (code) courante = { ...parseDureeCode(code), silence: undefined };
      const silence = noteTxt === '-';
      const duree: Duree = silence ? { ...courante, silence: true } : { figure: courante.figure, ...(courante.pointee ? { pointee: true } : {}) };
      const notes = silence ? [] : noteTxt.split('+').map((n) => parsePitch(n));
      out.push({ mesure: i, debut, temps: temps + debut, duree, notes, lie });
      debut += beats(duree);
    }
    temps += i === 0 && levee > 0 ? levee : mesureLen;
  });
  return out;
}

/** Durée réelle de chaque mesure d'une voix (pour vérifier qu'elles sont complètes). */
export function dureesMesures(ev: Evenement[]): number[] {
  const out: number[] = [];
  for (const e of ev) out[e.mesure] = (out[e.mesure] ?? 0) + beats(e.duree);
  return out;
}
