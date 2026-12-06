import { compositeurDuJour, importerCulture, exporterCulture, lireLus, marquerLu, retirerLu, serie } from './progression';

beforeEach(() => localStorage.clear());

it('compositeur du jour : stable dans la journée, change chaque jour, fait le tour sans répétition', () => {
  const l = Array.from({ length: 30 }, (_, i) => i);
  expect(compositeurDuJour(l, '2026-12-06')).toBe(compositeurDuJour(l, '2026-12-06'));
  const mois = Array.from({ length: 30 }, (_, i) => compositeurDuJour(l, `2026-12-${String(i + 1).padStart(2, '0')}`))
    .concat(Array.from({ length: 5 }, (_, i) => compositeurDuJour(l, `2026-11-${26 + i}`)));
  expect(new Set(mois.slice(0, 30)).size).toBe(30);
  expect(compositeurDuJour(l, '2027-01-05')).toBe(compositeurDuJour(l, '2026-12-06'));
});

it('lus : marquer, retirer', () => {
  marquerLu('c:bach', '2026-12-06');
  marquerLu('c:bach', '2026-12-06');
  expect([...lireLus()]).toEqual(['c:bach']);
  retirerLu('c:bach');
  expect(lireLus().size).toBe(0);
});

it('série : jours d’affilée jusqu’à aujourd’hui ou hier', () => {
  expect(serie('2026-12-06')).toBe(0);
  marquerLu('c:a', '2026-12-04');
  marquerLu('c:b', '2026-12-05');
  expect(serie('2026-12-06')).toBe(2);   // rien lu aujourd'hui : la série d'hier tient encore
  marquerLu('c:c', '2026-12-06');
  expect(serie('2026-12-06')).toBe(3);
  expect(serie('2026-12-08')).toBe(0);   // un jour manqué : la série retombe
  marquerLu('c:d', '2027-01-01');
  expect(serie('2027-01-01')).toBe(1);   // passage d'année
});

it('export / import', () => {
  marquerLu('h:jazz', '2026-12-06');
  const e = exporterCulture();
  localStorage.clear();
  importerCulture(e);
  expect(lireLus().has('h:jazz')).toBe(true);
  importerCulture({ lus: [1, 2] });
  expect(lireLus().has('h:jazz')).toBe(true);
});
