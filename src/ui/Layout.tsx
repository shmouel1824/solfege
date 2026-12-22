import { useEffect, type ReactNode } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { appliquerApparence, lireApparence } from '../storage/apparence';

type Theme = 'clair' | 'sombre' | 'auto';

function applyTheme(t: Theme) {
  const root = document.documentElement;
  if (t === 'auto') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', t === 'sombre' ? 'dark' : 'light');
}

export interface LayoutProps {
  children: ReactNode;
  theme: Theme;
  onThemeChange: (t: Theme) => void;
  warning?: string;
}

const NEXT: Record<Theme, Theme> = { auto: 'clair', clair: 'sombre', sombre: 'auto' };
const LABEL: Record<Theme, string> = { auto: 'Thème : auto', clair: 'Thème : clair', sombre: 'Thème : sombre' };

export function Layout({ children, theme, onThemeChange, warning }: LayoutProps) {
  useEffect(() => applyTheme(theme), [theme]);
  useEffect(() => { appliquerApparence(lireApparence()); }, []);
  return (
    <>
      <header className="app-header">
        <Link to="/" className="brand" aria-label="Accueil Solfège"><span aria-hidden className="brand-icon">𝄞</span><span>Solf<em>è</em>ge</span></Link>
        <nav className="app-nav" aria-label="Navigation principale">
          <NavLink to="/" end>Accueil</NavLink>
          <NavLink to="/lecture">Lecture de notes</NavLink>
          <NavLink to="/oreille">Oreille musicale</NavLink>
          <NavLink to="/cours">Cours</NavLink>
          <NavLink to="/morceaux">Morceaux</NavLink>
          <NavLink to="/chantiers">Chantiers</NavLink>
          <NavLink to="/transcrire">Audio → MIDI</NavLink>
          <NavLink to="/culture">Culture</NavLink>
          <NavLink to="/glossaire">Glossaire</NavLink>
          <NavLink to="/stats">Statistiques</NavLink>
          <NavLink to="/aide">Mode d’emploi</NavLink>
          <NavLink to="/a-propos">À propos</NavLink>
          <NavLink to="/reglages" aria-label="Réglages">⚙ Réglages</NavLink>
        </nav>
        <button className="theme-toggle" onClick={() => onThemeChange(NEXT[theme])}>{LABEL[theme]}</button>
      </header>
      {warning && <div className="warning-banner" role="status">{warning}</div>}
      <main className="app-main">{children}</main>
    </>
  );
}

export type { Theme };
