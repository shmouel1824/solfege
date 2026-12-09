import { TERMES, motDuJour, rechercher, termeParId, termesDans, lettre } from './glossaire';
import { dureesMesures, parseVoix } from '../morceaux/notation';
import { measureBeats } from '../theory/duration';

it('plus de 300 termes, identifiants uniques, renvois valides, rangés par ordre alphabétique', () => {
  expect(TERMES.length).toBeGreaterThanOrEqual(300);
  expect(new Set(TERMES.map((t) => t.id)).size).toBe(TERMES.length);
  const manquants = TERMES.flatMap((t) => (t.voir ?? []).filter((v) => !termeParId(v)).map((v) => `${t.id} → ${v}`));
  expect(manquants).toEqual([]);
  expect(TERMES.filter((t) => t.definition.length < 4 || t.exemple.length < 15).map((t) => t.id)).toEqual([]);
  expect(lettre(TERMES[0])).toBe('A');
});

it.each(TERMES.filter((t) => t.notation).map((t) => [t.id, t] as const))('%s : l’exemple écrit se lit et ses mesures sont complètes', (_id, t) => {
  const n = t.notation!;
  const ch = n.chiffrage ?? '4/4';
  for (const v of [n.droite, ...(n.gauche ? [n.gauche] : [])]) {
    const d = dureesMesures(parseVoix(v, ch, n.levee));
    d.forEach((x, i) => expect(x).toBeCloseTo(i === 0 && n.levee ? n.levee : measureBeats(ch)));
  }
  if (n.gauche) expect(dureesMesures(parseVoix(n.gauche, ch, n.levee)).length).toBe(dureesMesures(parseVoix(n.droite, ch, n.levee)).length);
});

it('recherche : sans accents, par abréviation, et le terme exact passe avant les mentions', () => {
  expect(rechercher({ q: 'becarre' })[0].id).toBe('becarre');
  expect(rechercher({ q: 'rit.' }).map((t) => t.id)).toContain('ritardando');
  expect(rechercher({ q: 'D.C.' })[0].id).toBe('da-capo');
  expect(rechercher({ q: 'quinte' })[0].id).toBe('quinte');
  expect(rechercher({ theme: 'tempo' }).every((t) => t.theme === 'tempo')).toBe(true);
  expect(rechercher({ niveau: 'rare', lettre: 'H' }).map((t) => t.id)).toContain('hemiole');
  expect(rechercher({ q: 'zzzz' })).toEqual([]);
});

it('mot du jour : stable dans la journée, jamais un terme « courant »', () => {
  const a = motDuJour(new Date(2026, 11, 9, 8)), b = motDuJour(new Date(2026, 11, 9, 22));
  expect(a.id).toBe(b.id);
  expect(motDuJour(new Date(2026, 11, 10)).id).not.toBe(a.id);
  expect(a.niveau).not.toBe('courant');
});

it('termes dans un texte : retard, séquence, basse continue… mais pas les mots trop généraux', () => {
  const ids = termesDans('Ce frottement qui se résout, c’est un « retard ». Répéter un motif s’appelle une séquence ; la basse continue soutient tout. Une note, un accord.').map((t) => t.id);
  expect(ids).toEqual(expect.arrayContaining(['retard', 'marche-harmonique', 'basse-continue']));
  expect(ids).not.toContain('note');
  expect(ids).not.toContain('accord');
});
