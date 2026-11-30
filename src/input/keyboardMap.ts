/**
 * Clavier d'ordinateur → piano, par position physique (KeyboardEvent.code),
 * indépendamment de la disposition. Sur un clavier AZERTY :
 * Q S D F G H J K L M = touches blanches, Z E T Y U O P = touches noires.
 */
const OFFSETS: Record<string, number> = {
  KeyA: 0, KeyS: 2, KeyD: 4, KeyF: 5, KeyG: 7, KeyH: 9, KeyJ: 11, KeyK: 12, KeyL: 14, Semicolon: 16,
  KeyW: 1, KeyE: 3, KeyT: 6, KeyY: 8, KeyU: 10, KeyO: 13, KeyP: 15,
};

export function keyToMidi(code: string, baseOctaveMidi: number): number | null {
  const off = OFFSETS[code];
  return off === undefined ? null : baseOctaveMidi + off;
}
