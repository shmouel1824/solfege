import { DEFAULT_SETTINGS, validateSettings, type ReadingSettings } from '../exercise/settings';

const KEY = 'solfege.reglages';
const THEME_KEY = 'solfege.theme';
export type ThemeChoice = 'clair' | 'sombre' | 'auto';

function read(key: string): string | null {
  try { return localStorage.getItem(key); } catch { return null; }
}
function write(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { /* stockage indisponible : on ignore */ }
}

export function loadSettings(): { settings: ReadingSettings; warning?: string } {
  const raw = read(KEY);
  if (raw === null) return { settings: DEFAULT_SETTINGS };
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') throw new Error();
    const merged = { ...DEFAULT_SETTINGS, ...parsed } as ReadingSettings;
    if (validateSettings(merged).length) return { settings: DEFAULT_SETTINGS, warning: 'Vos réglages enregistrés étaient invalides : réglages par défaut rétablis.' };
    return { settings: merged };
  } catch {
    return { settings: DEFAULT_SETTINGS, warning: 'Vos réglages enregistrés étaient illisibles : réglages par défaut rétablis.' };
  }
}

export function saveSettings(s: ReadingSettings): void {
  write(KEY, JSON.stringify(s));
}

export function loadTheme(): ThemeChoice {
  const t = read(THEME_KEY);
  return t === 'clair' || t === 'sombre' ? t : 'auto';
}
export function saveTheme(t: ThemeChoice): void {
  write(THEME_KEY, t);
}
