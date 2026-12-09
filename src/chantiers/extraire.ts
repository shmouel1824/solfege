import { dureesMesures, parseVoix } from '../morceaux/notation';
import { ecrireVoix, U, versEv } from '../morceaux/simplifier';
import type { Morceau } from '../morceaux/types';
import { midiToPitch, pitchToMidi, type Pitch } from '../theory/pitch';

/** Nombre de mesures d'un morceau (levée comprise). */
export const nombreMesures = (m: Morceau) => dureesMesures(parseVoix(m.mainDroite, m.chiffrage, m.levee)).length;

/**
 * Garde les mesures `de` à `a` (numérotées comme sur la partition : 1 = première mesure entière ;
 * 0 = la levée s'il y en a une). Le résultat commence sans levée, sauf s'il part de la levée.
 */
export function extraireMesures(m: Morceau, de: number, a: number, id: string): Morceau {
  // index de parseVoix → numéro de mesure affiché (un extrait garde la numérotation de l'original)
  const decal = m.levee ? 0 : (m.numeroPremiereMesure ?? 1);
  const durees = dureesMesures(parseVoix(m.mainDroite, m.chiffrage, m.levee));
  const premier = Math.max(0, de - decal);
  const dernier = Math.min(durees.length - 1, a - decal);
  if (dernier < premier) throw new Error('Passage vide.');
  const longueurs = durees.slice(premier, dernier + 1).map((d) => Math.round(d * U));
  const couper = (voix: string) => ecrireVoix(
    parseVoix(voix, m.chiffrage, m.levee).map(versEv)
      .filter((e) => e.mesure >= premier && e.mesure <= dernier)
      .map((e) => ({ ...e, mesure: e.mesure - premier })),
    longueurs,
  );
  const levee = premier === 0 && m.levee ? m.levee : undefined;
  const { levee: _l, ...reste } = m;
  void _l;
  const numero = premier + decal;
  return { ...reste, ...(levee ? { levee } : { numeroPremiereMesure: numero }), id, mainDroite: couper(m.mainDroite), mainGauche: couper(m.mainGauche) };
}

const reecrire = (m: Morceau, voix: 'mainDroite' | 'mainGauche', f: (notes: Pitch[]) => Pitch[]): string => {
  const longueurs = dureesMesures(parseVoix(m.mainDroite, m.chiffrage, m.levee)).map((d) => Math.round(d * U));
  return ecrireVoix(parseVoix(m[voix], m.chiffrage, m.levee).map(versEv).map((e) => ({ ...e, notes: e.notes.length ? f(e.notes) : e.notes })), longueurs);
};

/** Main gauche réduite à sa basse : la note la plus grave de chaque accord. */
export function basseSeule(m: Morceau): Morceau {
  return { ...m, mainGauche: reecrire(m, 'mainGauche', (ns) => [ns.reduce((a, b) => (pitchToMidi(b) < pitchToMidi(a) ? b : a))]) };
}

/** Ramène dans l'étendue du clavier les notes trop graves ou trop aiguës (par octaves). */
export function rentrerDansClavier(m: Morceau, de: number, a: number): { morceau: Morceau; deplacees: number } {
  let deplacees = 0;
  const f = (ns: Pitch[]) => [...new Map(ns.map((p) => {
    let x = pitchToMidi(p);
    if (x >= de && x <= a) return [x, p] as const;
    while (x < de) x += 12;
    while (x > a) x -= 12;
    deplacees++;
    return [x, midiToPitch(x, 'sharp')] as const;
  })).values()];
  const mainDroite = reecrire(m, 'mainDroite', f);
  const mainGauche = reecrire(m, 'mainGauche', f);
  return { morceau: { ...m, mainDroite, mainGauche }, deplacees };
}
