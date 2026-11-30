import { useEffect, useState } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Layout, type Theme } from './ui/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';

function Placeholder({ title }: { title: string }) {
  return <div className="card"><h1>{title}</h1><p className="muted">Bientôt disponible.</p></div>;
}

export default function App() {
  const [theme, setTheme] = useState<Theme>('auto');
  useEffect(() => { document.documentElement.lang = 'fr'; }, []);
  return (
    <HashRouter>
      <Layout theme={theme} onThemeChange={setTheme}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/lecture" element={<Placeholder title="Lecture de notes" />} />
          <Route path="/stats" element={<Placeholder title="Statistiques" />} />
          <Route path="/a-propos" element={<About />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}
