import { CATALOGUE, lienRecherche, niveauEleve, suggerer } from './catalogue';
import { morceauParId, RESERVE } from './reserve';

it('catalogue : identifiants uniques ; les liens vers la réserve existent ; toute la réserve y figure', () => {
  expect(new Set(CATALOGUE.map((e) => e.id)).size).toBe(CATALOGUE.length);
  for (const e of CATALOGUE.filter((x) => x.reserve)) {
    expect(morceauParId(e.reserve!)).toBeDefined();
    expect(e.libre).toBe(true);
    expect(e.niveau).toBe(morceauParId(e.reserve!)!.niveau);
  }
  for (const m of RESERVE) expect(CATALOGUE.some((e) => e.reserve === m.id)).toBe(true);
});

it('niveau de l’élève : le plus faible entre rythmes et étendue', () => {
  expect(niveauEleve({ de: 60, a: 67, rythmes: 'tout', mains: 'deux' })).toBe(1); // moins d'une octave
  expect(niveauEleve({ de: 48, a: 84, rythmes: 'simples', mains: 'deux' })).toBe(1);
  expect(niveauEleve({ de: 60, a: 72, rythmes: 'croches', mains: 'une' })).toBe(2);
  expect(niveauEleve({ de: 48, a: 84, rythmes: 'tout', mains: 'deux' })).toBe(5);
});

it('débutant Do3–Sol3 : seulement des morceaux d’une main, petits, la réserve en premier', () => {
  const s = suggerer({ de: 60, a: 67, rythmes: 'simples', mains: 'une' }, (id) => !!morceauParId(id));
  expect(s.length).toBeGreaterThan(0);
  expect(s.every((x) => x.entree.mains === 'une' && x.entree.niveau <= 2 && x.entree.etendue <= 0.9)).toBe(true);
  expect(s[0].entree.reserve).toBeDefined();
  expect(s[0].categorie).toBe('portee');
  const iDefi = s.findIndex((x) => x.categorie === 'defi');
  if (iDefi >= 0) expect(s.slice(iDefi).every((x) => x.categorie === 'defi')).toBe(true);
});

it('filtre par genre', () => {
  const s = suggerer({ de: 48, a: 84, rythmes: 'tout', mains: 'deux', genres: ['israelien'] });
  expect(s.length).toBeGreaterThan(0);
  expect(s.every((x) => x.entree.genre === 'israelien')).toBe(true);
});

it('lien de recherche limité au site', () => {
  expect(lienRecherche('mutopiaproject.org', 'Bach Minuet')).toBe('https://duckduckgo.com/?q=site%3Amutopiaproject.org%20Bach%20Minuet%20midi');
});
