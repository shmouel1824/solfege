import { Link } from 'react-router-dom';

export function Home() {
  return (
    <>
      <section className="home-hero">
        <h1>Solfège</h1>
        <p>Apprenez à lire toutes les notes, sur toute l’étendue du piano, et entraînez-vous chaque jour avec des exercices variés.</p>
      </section>
      <div className="grid-cards">
        <Link to="/lecture" className="card feature-card">
          <div className="icon" aria-hidden>🎹</div>
          <h2>Lecture de notes</h2>
          <p>Lisez la note et jouez-la au piano : statique, défilant ou flash, chronométré.</p>
        </Link>
        <Link to="/stats" className="card feature-card">
          <div className="icon" aria-hidden>📈</div>
          <h2>Statistiques</h2>
          <p>Vos progrès, vos records et les notes à retravailler.</p>
        </Link>
        <div className="card feature-card soon">
          <div className="icon" aria-hidden>📚</div>
          <h2>Cours de théorie</h2>
          <p>Bientôt : la théorie du solfège, reliée au piano.</p>
        </div>
      </div>
    </>
  );
}
