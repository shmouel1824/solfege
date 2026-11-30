import { useEffect, useState } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Layout, type Theme } from './ui/Layout';
import { loadSettings, loadTheme, saveTheme } from './storage/settingsStore';
import { storageAvailable } from './storage/db';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { ReadingSetup } from './pages/ReadingSetup';
import { ReadingExercise } from './pages/ReadingExercise';
import { ReadingResults } from './pages/ReadingResults';

function Placeholder({ title }: { title: string }) {
  return <div className="card"><h1>{title}</h1><p className="muted">Bientôt disponible.</p></div>;
}

export default function App() {
  const [theme, setThemeState] = useState<Theme>(() => loadTheme());
  const [warning, setWarning] = useState(() => loadSettings().warning);
  useEffect(() => {
    storageAvailable().then((ok) => {
      if (!ok) setWarning((w) => w ?? 'Stockage du navigateur indisponible : votre progression ne pourra pas être enregistrée.');
    });
  }, []);
  const setTheme = (t: Theme) => { setThemeState(t); saveTheme(t); };
  useEffect(() => { document.documentElement.lang = 'fr'; }, []);
  return (
    <HashRouter>
      <Layout theme={theme} onThemeChange={setTheme} warning={warning}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/lecture" element={<ReadingSetup />} />
          <Route path="/lecture/exercice" element={<ReadingExercise />} />
          <Route path="/lecture/resultats" element={<ReadingResults />} />
          <Route path="/stats" element={<Placeholder title="Statistiques" />} />
          <Route path="/a-propos" element={<About />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}
