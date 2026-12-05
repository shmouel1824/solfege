import { DEFAULT_SETTINGS, PRESETS, validateSettings, settingsKey } from './settings';

it('réglages par défaut valides = Niveau 1', () => {
  expect(validateSettings(DEFAULT_SETTINGS)).toEqual([]);
  expect(DEFAULT_SETTINGS).toMatchObject({ layout: 'sol', low: 60, high: 67, accidentals: 'aucune', mode: 'statique', noteCount: 20, exactOctave: true, pianoOctaves: 2, timer: true, speed: 60, flashMs: 1000 });
});
it('plage inversée', () => {
  expect(validateSettings({ ...DEFAULT_SETTINGS, low: 70, high: 60 })).toContain('La note la plus basse doit être sous la note la plus haute.');
});
it('aucune note possible', () => {
  expect(validateSettings({ ...DEFAULT_SETTINGS, low: 61, high: 61, accidentals: 'aucune' }))
    .toContain('Aucune note possible avec ces réglages : élargissez la plage ou activez les altérations.');
});
it('hors du piano', () => {
  expect(validateSettings({ ...DEFAULT_SETTINGS, low: 10 })).toContain('La plage doit rester entre La-1 et Do7.');
});
it('nombre de notes', () => {
  expect(validateSettings({ ...DEFAULT_SETTINGS, noteCount: 2 })).toContain('Le nombre de notes doit être entre 5 et 200.');
});
it('cinq préréglages valides', () => {
  expect(PRESETS.map((p) => p.label)).toEqual(['Premiers pas', 'Clé de sol', 'Clé de fa', 'Grand système', 'Virtuose']);
  for (const p of PRESETS) expect(validateSettings({ ...DEFAULT_SETTINGS, ...p.settings })).toEqual([]);
  expect(PRESETS[4].settings).toMatchObject({ layout: 'grand', low: 21, high: 108, accidentals: 'rares', mode: 'defilant', speed: 90 });
});
it('clé stable de configuration', () => {
  expect(settingsKey(DEFAULT_SETTINGS)).toBe(settingsKey({ ...DEFAULT_SETTINGS }));
  expect(settingsKey(DEFAULT_SETTINGS)).not.toBe(settingsKey({ ...DEFAULT_SETTINGS, mode: 'flash' }));
  expect(settingsKey(DEFAULT_SETTINGS)).toBe(settingsKey({ ...DEFAULT_SETTINGS, showKeyLabels: true })); // l'affichage ne change pas le record
});

describe('réglages mal typés', () => {
  it('clé inconnue', () => expect(validateSettings({ ...DEFAULT_SETTINGS, layout: 'treble' as never }).length).toBeGreaterThan(0));
  it('mode inconnu', () => expect(validateSettings({ ...DEFAULT_SETTINGS, mode: 'x' as never }).length).toBeGreaterThan(0));
  it('altérations inconnues', () => expect(validateSettings({ ...DEFAULT_SETTINGS, accidentals: 'x' as never }).length).toBeGreaterThan(0));
  it('nombre en texte', () => expect(validateSettings({ ...DEFAULT_SETTINGS, low: '60' as never }).length).toBeGreaterThan(0));
  it('nombre de notes non entier', () => expect(validateSettings({ ...DEFAULT_SETTINGS, noteCount: 5.5 })).toContain('Le nombre de notes doit être entre 5 et 200.'));
  it('booléen manquant', () => expect(validateSettings({ ...DEFAULT_SETTINGS, timer: 'oui' as never }).length).toBeGreaterThan(0));
});

describe('options du défilement', () => {
  it('valeurs par défaut : attendre et adaptatif désactivés, gris activé', () => {
    expect(DEFAULT_SETTINGS.waitForNote).toBe(false);
    expect(DEFAULT_SETTINGS.adaptiveSpeed).toBe(false);
    expect(DEFAULT_SETTINGS.dimUpcoming).toBe(true);
  });
  it('clé des records inchangée tant que les options sont désactivées', () => {
    const { waitForNote, adaptiveSpeed, dimUpcoming, ...old } = DEFAULT_SETTINGS;
    void waitForNote; void adaptiveSpeed; void dimUpcoming;
    expect(settingsKey(DEFAULT_SETTINGS)).toBe(settingsKey({ ...DEFAULT_SETTINGS, ...old }));
    expect(settingsKey({ ...DEFAULT_SETTINGS, dimUpcoming: false })).toBe(settingsKey(DEFAULT_SETTINGS));
  });
  it('attendre / adaptatif : records séparés', () => {
    const d = { ...DEFAULT_SETTINGS, mode: 'defilant' as const };
    expect(settingsKey({ ...d, waitForNote: true })).not.toBe(settingsKey(d));
    expect(settingsKey({ ...d, adaptiveSpeed: true })).not.toBe(settingsKey(d));
  });
  it('réglages invalides si l’option n’est pas un booléen', () => {
    expect(validateSettings({ ...DEFAULT_SETTINGS, waitForNote: 'oui' as unknown as boolean })).toEqual(['Réglages invalides.']);
  });
});
