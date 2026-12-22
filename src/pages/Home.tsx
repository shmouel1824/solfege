import { Link } from 'react-router-dom';
import { Staff, type StaffNote } from '../components/Staff/Staff';
import type { Letter } from '../theory/pitch';
import { AstuceDuJour } from '../ui/Astuces';

const SCALE: StaffNote[] = [0, 1, 2, 3, 4, 5, 6, 0].map((l, i) => ({
  id: `g${i}`,
  pitch: { letter: l as Letter, alter: 0, octave: i === 7 ? 4 : 3 },
  x: 110 + i * 66,
  state: i === 7 ? 'target' : 'idle',
}));

export function Home() {
  return (
    <>
      <section className="home-hero">
        <div>
          <p className="eyebrow">Do · Ré · Mi · Fa · Sol · La · Si</p>
          <h1>Solfège</h1>
          <p>Apprenez à lire toutes les notes, sur toute l’étendue du piano, et entraînez-vous chaque jour avec des exercices variés.</p>
        </div>
        <div className="hero-staff" aria-hidden>
          <Staff layout="sol" width={640} notes={SCALE} />
        </div>
      </section>
      <AstuceDuJour />
      <div className="grid-cards">
        <Link to="/lecture" className="card feature-card">
          <div className="icon" aria-hidden>🎹</div>
          <h2>Lecture de notes</h2>
          <p>Lisez la note et jouez-la au piano : statique, défilant ou flash, chronométré.</p>
        </Link>
        <Link to="/oreille" className="card feature-card">
          <div className="icon" aria-hidden>👂</div>
          <h2>Oreille musicale</h2>
          <p>Reconnaissez les notes à leur son : une note, plusieurs, des intervalles, des accords, des petites dictées.</p>
        </Link>
        <Link to="/stats" className="card feature-card">
          <div className="icon" aria-hidden>📈</div>
          <h2>Statistiques</h2>
          <p>Vos progrès, vos records et les notes à retravailler.</p>
        </Link>
        <Link to="/cours" className="card feature-card">
          <div className="icon" aria-hidden>📚</div>
          <h2>Cours de théorie</h2>
          <p>La théorie du solfège, leçon par leçon, toujours reliée au piano.</p>
        </Link>
        <Link to="/morceaux" className="card feature-card">
          <div className="icon" aria-hidden>🎼</div>
          <h2>Morceaux</h2>
          <p>De vrais morceaux, du plus simple au plus difficile : la partition, et l’écoute avant de jouer.</p>
        </Link>
        <Link to="/chantiers" className="card feature-card">
          <div className="icon" aria-hidden>🏗️</div>
          <h2>Mes chantiers</h2>
          <p>Une œuvre apprise niveau par niveau, du premier pas jusqu’au concert, avec carnet de bord.</p>
        </Link>
        <Link to="/transcrire" className="card feature-card">
          <div className="icon" aria-hidden>🎙️</div>
          <h2>Audio → MIDI</h2>
          <p>L’enregistrement d’un pianiste transformé en partition et en fichier MIDI, dans votre navigateur.</p>
        </Link>
        <Link to="/glossaire" className="card feature-card">
          <div className="icon" aria-hidden>📖</div>
          <h2>Glossaire</h2>
          <p>Tous les termes de la musique, des plus courants aux plus rares, chacun avec un exemple — souvent à écouter.</p>
        </Link>
        <Link to="/culture" className="card feature-card">
          <div className="icon" aria-hidden>🎻</div>
          <h2>Culture musicale</h2>
          <p>Un grand musicien chaque jour, et l’histoire de la musique en cartes de 5 minutes.</p>
        </Link>
        <Link to="/aide" className="card feature-card">
          <div className="icon" aria-hidden>📖</div>
          <h2>Mode d’emploi</h2>
          <p>Toutes les possibilités de l’application expliquées en détail.</p>
        </Link>
      </div>
    </>
  );
}
