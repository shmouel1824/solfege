import { AIR } from './air';
import { CHANTIERS, chantierParId } from './catalogue';
import { morceauParId } from '../morceaux/reserve';

it('28 niveaux, numérotés de 0 à 27 ; le catalogue contient les chantiers', () => {
  expect(AIR.niveaux.length).toBe(28);
  AIR.niveaux.forEach((n, i) => expect(n.numero).toBe(i));
  expect(CHANTIERS.map((c) => c.id)).toEqual(['passacaille-haendel', 'air-bach', 'anges-gloria', 'anges-fa-grande-version', 'menuet-sol']);
  expect(chantierParId('air-bach')).toBe(AIR);
});

it('chaque phrase en 4 marches : basse, mélodie, deux mains allégées, vraie partition', () => {
  const phrases = [[1, 4], [5, 8], [9, 12], [25, 32], [33, 40], [41, 48]];
  const debuts = [1, 5, 9, 14, 18, 22];
  phrases.forEach(([de, a], k) => {
    const [b, m, al, v] = AIR.niveaux.slice(debuts[k], debuts[k] + 4);
    for (const n of [b, m, al, v]) expect(n.passage).toEqual({ de, a });
    expect(b.alleger).toEqual({ gauche: 'basse' });
    expect(b.critere!.mains).toBe('gauche');
    expect(m.alleger).toEqual({ droite: 'melodie' });
    expect(m.critere!.mains).toBe('droite');
    expect(al.alleger).toEqual({ droite: 'melodie', gauche: 'basse' });
    expect(v.alleger).toBeUndefined();
    expect(v.critere!.mains).toBe('deux');
    for (const n of [b, m, al, v]) expect(n.saviezVous?.length).toBeGreaterThan(40);
  });
  expect(AIR.niveaux[13].passage).toEqual({ de: 1, a: 24 });
  expect(AIR.niveaux[26].passage).toEqual({ de: 25, a: 48 });
  expect(AIR.niveaux[27]).toMatchObject({ passage: { de: 1, a: 72 }, critere: { tempoPct: 100, mode: 'rythme' } });
});

it('vérification du fichier : refuse un autre morceau ; import à la double croche, petits silences comblés', () => {
  expect(AIR.fichier!.verifier(morceauParId('menuet-en-sol')!).length).toBeGreaterThan(0);
  expect(AIR.fichier!.import).toEqual({ grille: 'dc', combler: 1 });
  expect(AIR.clavier).toEqual({ de: 36, a: 96 });
});
