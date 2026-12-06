import { garder, idYoutube, lierVideo, lireMaReserve, persoParId, retirer } from './maReserve';
import { genererMelodie, REGLAGES_GENERATEUR } from './generateur';

beforeEach(() => localStorage.clear());

it('garder, retrouver, renommer, retirer', () => {
  const m = genererMelodie(REGLAGES_GENERATEUR, 12);
  const g = garder(m, '  Ma première mélodie ');
  expect(g.id).toBe(`perso-${m.id}`);
  expect(g.titre).toBe('Ma première mélodie');
  expect(persoParId(g.id)?.mainDroite).toBe(m.mainDroite);
  garder(g, 'Nouveau titre'); // même mélodie : remplacée, pas dupliquée
  expect(lireMaReserve()).toHaveLength(1);
  expect(lireMaReserve()[0].titre).toBe('Nouveau titre');
  retirer(g.id);
  expect(lireMaReserve()).toEqual([]);
});

it('titre vide : on garde le titre d’origine ; données abîmées ignorées', () => {
  expect(garder(genererMelodie(REGLAGES_GENERATEUR, 3), '   ').titre).toMatch(/n° 3/);
  localStorage.setItem('solfege.morceaux.perso', JSON.stringify([{ id: 'x' }, 'n’importe quoi']));
  expect(lireMaReserve()).toEqual([]);
});

describe('vidéo YouTube d’un morceau gardé', () => {
  it.each([
    ['https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'dQw4w9WgXcQ'],
    ['https://youtu.be/dQw4w9WgXcQ?t=12', 'dQw4w9WgXcQ'],
    ['https://m.youtube.com/watch?feature=share&v=dQw4w9WgXcQ', 'dQw4w9WgXcQ'],
    ['https://www.youtube.com/shorts/dQw4w9WgXcQ', 'dQw4w9WgXcQ'],
    ['https://www.youtube.com/embed/dQw4w9WgXcQ', 'dQw4w9WgXcQ'],
    ['dQw4w9WgXcQ', 'dQw4w9WgXcQ'],
  ])('reconnaît %s', (url, id) => expect(idYoutube(url)).toBe(id));
  it.each(['', 'bonjour', 'https://vimeo.com/123456', 'https://www.youtube.com/watch?v=court'])('refuse %s', (url) => expect(idYoutube(url)).toBeNull());

  it('lier puis retirer une vidéo', () => {
    const g = garder(genererMelodie(REGLAGES_GENERATEUR, 5), 'Ma valse');
    expect(lierVideo(g.id, 'https://youtu.be/dQw4w9WgXcQ')).toBe(true);
    expect(persoParId(g.id)!.youtube).toEqual({ id: 'dQw4w9WgXcQ', titre: 'Ma valse' });
    expect(lierVideo(g.id, 'pas un lien')).toBe(false);
    expect(persoParId(g.id)!.youtube?.id).toBe('dQw4w9WgXcQ');
    lierVideo(g.id, null);
    expect(persoParId(g.id)!.youtube).toBeUndefined();
  });
});
