import type { Anecdote } from '../types';
import { RichText } from './ScreenView';

/** « En savoir plus » : les anecdotes d'une leçon (la source n'est pas affichée). */
export function Anecdotes({ items }: { items: Anecdote[] }) {
  return (
    <div className="anecdotes">
      {items.map((a) => (
        <article key={a.titre} className="card anecdote">
          <h3>{a.titre}</h3>
          <p><RichText text={a.texte} /></p>
        </article>
      ))}
    </div>
  );
}
