import { playSequence } from '../audio/rhythm';
import { DO_REFERENCE } from './oreille';

/**
 * Joue une question : (le Do de référence, un silence,) puis chaque groupe de notes,
 * chacun pendant `duree` secondes. Un groupe de plusieurs notes est joué comme un accord.
 */
export function jouer(groupes: number[][], duree: number, opts: { reference?: boolean } = {}): { stop(): void; done: Promise<void> } {
  const items: { midi: number | null; beats: number; accord?: number[] }[] = [];
  if (opts.reference) items.push({ midi: DO_REFERENCE, beats: 1 }, { midi: null, beats: 0.6 });
  for (const g of groupes) {
    if (!g.length) continue;
    items.push(g.length > 1 ? { midi: g[0], beats: 1, accord: g.slice(1) } : { midi: g[0], beats: 1 });
    if (groupes.length > 1) items.push({ midi: null, beats: 0.15 });
  }
  return playSequence(items, () => {}, 60 / duree);
}
