import { loadSettings, saveSettings, loadTheme, saveTheme } from './settingsStore';
import { DEFAULT_SETTINGS } from '../exercise/settings';

beforeEach(() => localStorage.clear());

it('JSON corrompu : réglages par défaut et avertissement', () => {
  localStorage.setItem('solfege.reglages', '{pas du json');
  const r = loadSettings();
  expect(r.settings).toEqual(DEFAULT_SETTINGS);
  expect(r.warning).toMatch(/réglages/i);
});
it('localStorage inaccessible : valeurs par défaut sans exception', () => {
  const spy = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('bloqué'); });
  expect(loadSettings().settings).toEqual(DEFAULT_SETTINGS);
  expect(loadTheme()).toBe('auto');
  spy.mockRestore();
});
it('réglages partiels complétés', () => {
  localStorage.setItem('solfege.reglages', JSON.stringify({ mode: 'flash' }));
  expect(loadSettings().settings).toEqual({ ...DEFAULT_SETTINGS, mode: 'flash' });
});
it('réglages invalides remplacés par défaut', () => {
  localStorage.setItem('solfege.reglages', JSON.stringify({ low: 90, high: 10 }));
  expect(loadSettings().settings).toEqual(DEFAULT_SETTINGS);
});
it('aller-retour', () => {
  saveSettings({ ...DEFAULT_SETTINGS, noteCount: 42 });
  expect(loadSettings()).toEqual({ settings: { ...DEFAULT_SETTINGS, noteCount: 42 } });
  saveTheme('sombre');
  expect(loadTheme()).toBe('sombre');
});
it('clé inconnue en mémoire : réglages par défaut', () => {
  localStorage.setItem('solfege.reglages', JSON.stringify({ layout: 'treble' }));
  const r = loadSettings();
  expect(r.settings).toEqual(DEFAULT_SETTINGS);
  expect(r.warning).toBeDefined();
});
