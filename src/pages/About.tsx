export function About() {
  return (
    <div className="card">
      <h1>À propos</h1>
      <p>Application de solfège personnelle : lecture de notes au piano et théorie musicale, en français.</p>
      <h2>Notation</h2>
      <p>Les octaves suivent la numérotation française : le Do central est <strong>Do3</strong>. Le piano s’étend de La-1 à Do7.</p>
      <h2>Crédits</h2>
      <ul>
        <li>Son de piano : <em>Salamander Grand Piano</em>, Alexander Holm, licence CC-BY 3.0.</li>
        <li>Police musicale : <em>Bravura</em>, Steinberg Media Technologies, licence SIL Open Font License.</li>
      </ul>
    </div>
  );
}
