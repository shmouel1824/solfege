import { useEffect, useState } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Layout, type Theme } from './ui/Layout';
import { ErrorBoundary } from './ui/ErrorBoundary';
import { loadSettings, loadTheme, saveTheme } from './storage/settingsStore';
import { storageAvailable } from './storage/db';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { ReadingSetup } from './pages/ReadingSetup';
import { ReadingExercise } from './pages/ReadingExercise';
import { ReadingResults } from './pages/ReadingResults';
import { NewNote } from './pages/NewNote';
import { Stats } from './pages/Stats';
import { Courses } from './pages/Courses';
import { Lesson } from './pages/Lesson';
import { SavoirPlus } from './pages/SavoirPlus';
import { PlacementTest } from './pages/PlacementTest';
import { AideIndex, AidePage } from './pages/Aide';
import { Morceaux } from './pages/Morceaux';
import { Morceau } from './pages/Morceau';
import { Generateur } from './pages/Generateur';
import { Transcrire } from './pages/Transcrire';
import { ImportMidi } from './pages/ImportMidi';
import { QueJouer } from './pages/QueJouer';
import { Culture, CultureCompositeur, CultureHistoire } from './pages/Culture';
import { ChantierAccueil, ChantierNiveau, ChantiersListe } from './pages/Chantiers';
import { Glossaire, GlossaireTerme } from './pages/Glossaire';
import { Reglages } from './pages/Reglages';
import { Oreille } from './pages/Oreille';
import { OreilleExercice } from './pages/OreilleExercice';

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
        <ErrorBoundary>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/lecture" element={<ReadingSetup />} />
          <Route path="/lecture/exercice" element={<ReadingExercise />} />
          <Route path="/lecture/resultats" element={<ReadingResults />} />
          <Route path="/lecture/nouvelle-note" element={<NewNote />} />
          <Route path="/oreille" element={<Oreille />} />
          <Route path="/oreille/exercice" element={<OreilleExercice />} />
          <Route path="/stats" element={<Stats />} />
          <Route path="/cours" element={<Courses />} />
          <Route path="/cours/test-niveau-1" element={<PlacementTest />} />
          <Route path="/cours/:id" element={<Lesson />} />
          <Route path="/cours/:id/en-savoir-plus" element={<SavoirPlus />} />
          <Route path="/morceaux" element={<Morceaux />} />
          <Route path="/morceaux/exercice" element={<Generateur />} />
          <Route path="/morceaux/importer" element={<ImportMidi />} />
          <Route path="/transcrire" element={<Transcrire />} />
          <Route path="/morceaux/que-jouer" element={<QueJouer />} />
          <Route path="/morceaux/:id" element={<Morceau />} />
          <Route path="/chantiers" element={<ChantiersListe />} />
          <Route path="/chantiers/:id" element={<ChantierAccueil />} />
          <Route path="/chantiers/:id/niveau/:n" element={<ChantierNiveau />} />
          <Route path="/glossaire" element={<Glossaire />} />
          <Route path="/glossaire/:id" element={<GlossaireTerme />} />
          <Route path="/culture" element={<Culture />} />
          <Route path="/culture/compositeur/:id" element={<CultureCompositeur />} />
          <Route path="/culture/histoire/:id" element={<CultureHistoire />} />
          <Route path="/aide" element={<AideIndex />} />
          <Route path="/aide/:section" element={<AidePage />} />
          <Route path="/a-propos" element={<About />} />
          <Route path="/reglages" element={<Reglages theme={theme} onThemeChange={setTheme} />} />
        </Routes>
        </ErrorBoundary>
      </Layout>
    </HashRouter>
  );
}
