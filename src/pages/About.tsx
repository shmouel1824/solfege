export function About() {
  return (
    <div className="card">
      <h1>À propos</h1>
      <p>Application de solfège personnelle : lecture de notes au piano et théorie musicale, en français.</p>
      <h2>Notation</h2>
      <p>Les octaves suivent la numérotation française : le Do central est <strong>Do3</strong>. Le piano s’étend de La-1 à Do7.</p>
      <h2>Jouer au clavier d’ordinateur</h2>
      <p>Sur un clavier AZERTY, la rangée <kbd>Q S D F G H J K L M</kbd> joue les touches blanches à partir du Do, et la rangée <kbd>Z E T Y U O P</kbd> les touches noires. Les flèches <kbd>←</kbd> <kbd>→</kbd> changent d’octave.</p>
      <h2>Clavier MIDI</h2>
      <p>Branchez un clavier MIDI en USB : il est reconnu automatiquement dans Chrome, Edge et Firefox. Safari ne prend pas en charge le MIDI.</p>
      <h2>Crédits</h2>
      <ul>
        <li>Son de piano : <em>Salamander Grand Piano</em>, Alexander Holm, licence CC-BY 3.0.</li>
        <li>Police musicale : <em>Bravura</em>, Steinberg Media Technologies, licence SIL Open Font License.</li>
        <li>Transcription audio → MIDI : modèle <em>Onsets and Frames</em> et bibliothèque <em>Magenta.js</em>, Google Magenta, licence Apache 2.0.</li>
      </ul>
    </div>
  );
}
