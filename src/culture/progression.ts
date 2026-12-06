import type { Compositeur } from './types';

/** Lectures (ids « c:… » ou « h:… ») et jours de lecture, dans le navigateur. */
export const CLE_LUS = 'solfege.culture.lus';
export const CLE_JOURS = 'solfege.culture.jours';
const DEBUT = Date.UTC(2026, 11, 6); // 6 décembre 2026 : jour 0

/** Date locale au format AAAA-MM-JJ. */
export function jourLocal(d = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
function numeroDuJour(jour: string): number {
  const [a, m, j] = jour.split('-').map(Number);
  return Math.round((Date.UTC(a, m - 1, j) - DEBUT) / 86400000);
}
/** Un compositeur par jour ; on fait le tour de la liste dans un ordre qui alterne les époques et les styles. */
export function compositeurDuJour<T>(liste: T[], jour = jourLocal()): T {
  const n = liste.length;
  const k = ((numeroDuJour(jour) % n) + n) % n;
  let pas = 7;
  while (pgcd(pas, n) !== 1) pas++;
  return liste[(k * pas) % n];
}
const pgcd = (a: number, b: number): number => (b ? pgcd(b, a % b) : a);

function lire(cle: string): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(cle) ?? '[]');
    return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : [];
  } catch { return []; }
}
function ecrire(cle: string, v: string[]) {
  try { localStorage.setItem(cle, JSON.stringify(v)); } catch { /* stockage indisponible */ }
}

export const lireLus = () => new Set(lire(CLE_LUS));
export function marquerLu(cle: string, jour = jourLocal()): void {
  const lus = lire(CLE_LUS);
  if (!lus.includes(cle)) ecrire(CLE_LUS, [...lus, cle]);
  const jours = lire(CLE_JOURS);
  if (!jours.includes(jour)) ecrire(CLE_JOURS, [...jours, jour].sort().slice(-400));
}
export function retirerLu(cle: string): void {
  ecrire(CLE_LUS, lire(CLE_LUS).filter((x) => x !== cle));
}

/** Nombre de jours de lecture d'affilée, jusqu'à aujourd'hui (ou hier, si rien n'a encore été lu aujourd'hui). */
export function serie(jour = jourLocal()): number {
  const jours = new Set(lire(CLE_JOURS));
  let n = numeroDuJour(jour);
  if (!jours.has(jour)) n--;
  let s = 0;
  while (jours.has(depuisNumero(n))) { s++; n--; }
  return s;
}
function depuisNumero(n: number): string {
  const d = new Date(DEBUT + n * 86400000);
  const p = (x: number) => String(x).padStart(2, '0');
  return `${d.getUTCFullYear()}-${p(d.getUTCMonth() + 1)}-${p(d.getUTCDate())}`;
}

export function exporterCulture() { return { lus: lire(CLE_LUS), jours: lire(CLE_JOURS) }; }
export function importerCulture(v: unknown): void {
  const c = v as { lus?: unknown; jours?: unknown };
  if (!c || typeof c !== 'object') return;
  const ok = (x: unknown): x is string[] => Array.isArray(x) && x.every((s) => typeof s === 'string');
  if (ok(c.lus)) ecrire(CLE_LUS, c.lus);
  if (ok(c.jours)) ecrire(CLE_JOURS, c.jours.filter((j) => /^\d{4}-\d{2}-\d{2}$/.test(j)));
}

export const trierParNaissance = (l: Compositeur[]) => [...l].sort((a, b) => a.naissance - b.naissance);
