import { miseEnPage, LARGEUR_LIGNE } from './mise-en-page';
import { RESERVE, morceauParId } from './reserve';

it.each(RESERVE.flatMap((m) => [[m.id, 'sol'], [m.id, 'sol-fa']] as const))('%s (%s) : notes dans la ligne, dans l’ordre', (id, version) => {
  const p = miseEnPage(morceauParId(id)!, version);
  for (const l of p.lignes) {
    for (const n of l.notes) {
      expect(n.x).toBeGreaterThan(60);
      expect(n.x).toBeLessThan(LARGEUR_LIGNE);
    }
    expect(l.barlines.length).toBeGreaterThan(0);
  }
  expect(p.moments.length).toBeGreaterThan(0);
  for (let i = 1; i < p.moments.length; i++) expect(p.moments[i].temps).toBeGreaterThanOrEqual(p.moments[i - 1].temps);
});

it('clé de sol seule : une portée, main droite uniquement', () => {
  const p = miseEnPage(morceauParId('menuet-en-sol')!, 'sol');
  expect(p.lignes.every((l) => l.layout === 'sol')).toBe(true);
  expect(p.lignes.flatMap((l) => l.notes).every((n) => n.id.startsWith('d-'))).toBe(true);
  expect(p.lignes).toHaveLength(4); // 16 mesures, 4 par ligne
});

it('sol + fa : grand système, main gauche sur la portée de fa', () => {
  const p = miseEnPage(morceauParId('menuet-en-sol')!, 'sol-fa');
  const notes = p.lignes.flatMap((l) => l.notes);
  expect(p.lignes.every((l) => l.layout === 'grand')).toBe(true);
  expect(notes.filter((n) => n.id.startsWith('g-')).every((n) => n.clef === 'fa')).toBe(true);
  expect(notes.filter((n) => n.id.startsWith('d-')).every((n) => n.clef === 'sol')).toBe(true);
});

it('les deux mains jouent ensemble au même moment, au même endroit', () => {
  const p = miseEnPage(morceauParId('menuet-en-sol')!, 'sol-fa');
  const premiers = p.lignes[0].notes.filter((n) => n.id === 'd-0-0' || n.id === 'g-0-0');
  expect(premiers).toHaveLength(2);
  expect(premiers[0].x).toBe(premiers[1].x);
  expect(p.moments.filter((m) => m.temps === 0).flatMap((m) => m.midis).sort()).toEqual([55, 74].sort());
});

it('la chiffrage n’apparaît que sur la première ligne ; la durée totale est juste', () => {
  const p = miseEnPage(morceauParId('au-clair-de-la-lune')!, 'sol');
  expect(p.lignes[0].chiffrage).toBe('4/4');
  expect(p.lignes.slice(1).every((l) => !l.chiffrage)).toBe(true);
  expect(p.total).toBe(48);
  const elise = miseEnPage(morceauParId('lettre-a-elise')!, 'sol');
  expect(elise.total).toBe(0.5 + 8 * 1.5);
});

it('numéros de mesure : à partir de 1, ou de 0 quand le morceau commence par une levée', () => {
  expect(miseEnPage(morceauParId('menuet-en-sol')!, 'sol').lignes.map((l) => l.premiereMesure)).toEqual([1, 5, 9, 13]);
  expect(miseEnPage(morceauParId('lettre-a-elise')!, 'sol').lignes.map((l) => l.premiereMesure)).toEqual([0, 3, 6]);
});

describe('adapter le morceau', () => {
  it('octave : tout le morceau monte ou descend de 12 demi-tons', () => {
    const base = miseEnPage(morceauParId('au-clair-de-la-lune')!, 'sol-fa');
    const haut = miseEnPage(morceauParId('au-clair-de-la-lune')!, 'sol-fa', { octave: 1 });
    expect(haut.moments.map((m) => m.midis)).toEqual(base.moments.map((m) => m.midis.map((x) => x + 12)));
    const bas = miseEnPage(morceauParId('au-clair-de-la-lune')!, 'sol', { octave: -1 });
    expect(bas.moments[0].midis).toEqual([48]);
  });
  it('extrait : les N premières notes de la main droite, et la main gauche jusque-là', () => {
    const p = miseEnPage(morceauParId('au-clair-de-la-lune')!, 'sol-fa', { maxNotes: 8 });
    const droite = p.moments.filter((m) => m.ids[0].startsWith('d-'));
    expect(droite).toHaveLength(8);
    expect(Math.max(...p.moments.map((m) => m.temps))).toBeLessThan(10); // la 9e note (Ré, mesure 3) commence au temps 10
    expect(p.lignes).toHaveLength(1);
    expect(p.total).toBe(10);
  });
  it('extrait plus long que le morceau : le morceau entier', () => {
    const tout = miseEnPage(morceauParId('frere-jacques')!, 'sol');
    expect(miseEnPage(morceauParId('frere-jacques')!, 'sol', { maxNotes: 500 }).moments).toHaveLength(tout.moments.length);
  });
});

it('taille de la partition : plus grande, moins de mesures par ligne et des lignes plus étroites', async () => {
  const { tailleLignes, LARGEUR_LIGNE: L } = await import('./mise-en-page');
  const { morceauParId } = await import('./reserve');
  const m = morceauParId('au-clair-de-la-lune')!;
  expect(tailleLignes(m, 1)).toEqual({ parLigne: 4, largeur: L });
  expect(tailleLignes(m, 1.6)).toEqual({ parLigne: 3, largeur: Math.round(L / 1.6) });
  expect(tailleLignes(m, 0.8)).toEqual({ parLigne: 5, largeur: Math.round(L / 0.8) });
  const p = miseEnPage(m, 'sol', tailleLignes(m, 1.6));
  for (const l of p.lignes) for (const n of l.notes) expect(n.x).toBeLessThan(Math.round(L / 1.6));
});
