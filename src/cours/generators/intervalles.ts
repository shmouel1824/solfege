import { parsePitch, pitchToMidi, type Alter, type Letter, type Pitch } from '../../theory/pitch';
import { naturalsBetween, nameOf, pianoRange, pick, shuffleChoices, type Generator } from './util';

/**
 * Nom de la note à `size` demi-tons (1 ou 2) de `start`, vers le haut (dir = 1) ou le bas (-1).
 * Ton : toujours la lettre voisine (Mi + ton = Fa♯). Demi-ton : la lettre voisine si elle est
 * à un demi-ton (Mi → Fa), sinon la même lettre altérée (Do → Do♯, Ré → Ré♭).
 */
export function arrivalName(start: string, size: 1 | 2, dir: 1 | -1): string {
  const s = parsePitch(start);
  const target = pitchToMidi(s) + dir * size;
  const idx = s.octave * 7 + s.letter + dir;
  const neighbor: Pitch = { letter: (((idx % 7) + 7) % 7) as Letter, alter: 0, octave: Math.floor(idx / 7) };
  const diff = target - pitchToMidi(neighbor);
  if (size === 2 || diff === 0) return nameOf({ ...neighbor, alter: diff as Alter });
  return nameOf({ ...s, alter: (s.alter + dir) as Alter });
}

const intervalGen = (size: 1 | 2): Generator => (rng, params) => {
  const { de = 'Do3', a = 'Si4' } = (params ?? {}) as { de?: string; a?: string };
  const start = pick(rng, naturalsBetween(de, a));
  const dir: 1 | -1 = rng() < 0.6 ? 1 : -1;
  const startName = nameOf(start);
  const arrival = arrivalName(startName, size, dir);
  const midi = pitchToMidi(start) + dir * size;
  const what = size === 1 ? 'un demi-ton' : 'un ton';
  const where = dir === 1 ? 'au-dessus' : 'au-dessous';
  const noBlack = size === 1 && !arrival.includes('♯') && !arrival.includes('♭');
  return {
    generateur: size === 1 ? 'demi-ton' : 'ton',
    enonce: `Joue ${what} ${where} de ${startName}.`,
    portee: { layout: 'sol', notes: [{ note: startName }] },
    reponse: { type: 'piano', mode: 'une', attendu: [midi], octaveExacte: true, ...pianoRange(pitchToMidi(start) - 2, pitchToMidi(start) + 2) },
    explication: noBlack
      ? `${what[0].toUpperCase()}${what.slice(1)} ${where} de ${startName}, c’est ${arrival} : il n’y a pas de touche noire entre les deux.`
      : `${what[0].toUpperCase()}${what.slice(1)} ${where} de ${startName}, c’est ${arrival}${size === 2 ? ' (deux demi-tons)' : ''}.`,
  };
};

const name = (letter: number, alter: Alter) => nameOf({ letter: (((letter % 7) + 7) % 7) as Letter, alter, octave: 3 }, false);

const enharmonie: Generator = (rng, params) => {
  const rares = Boolean((params as { rares?: boolean } | undefined)?.rares);
  let asked: string; let correct: string; let others: string[];
  if (rares && rng() < 0.5) {
    const [aL, aA, cL] = pick(rng, [[2, 1, 3], [6, 1, 0], [3, -1, 2], [0, -1, 6]] as [number, Alter, number][]);
    asked = name(aL, aA);
    correct = name(cL, 0);
    const away = aA === 1 ? 1 : -1; // vers l'extérieur
    others = [name(aL, 0), name(cL, away as Alter), name(cL + away, (-away) as Alter)];
  } else {
    // touche noire : Do♯/Ré♭, Ré♯/Mi♭, Fa♯/Sol♭, Sol♯/La♭, La♯/Si♭
    const low = pick(rng, [0, 1, 3, 4, 5]);
    const sharpAsked = rng() < 0.5;
    asked = sharpAsked ? name(low, 1) : name(low + 1, -1);
    correct = sharpAsked ? name(low + 1, -1) : name(low, 1);
    others = sharpAsked
      ? [name(low, 0), name(low + 1, 0), name(low + 1, 1)]
      : [name(low + 1, 0), name(low, 0), name(low, -1)];
  }
  return {
    generateur: 'enharmonie',
    enonce: `Quel autre nom pour ${asked} ?`,
    reponse: { type: 'choix', ...shuffleChoices(rng, correct, others) },
    explication: `${asked} et ${correct} sont la même touche du piano : ce sont deux noms pour le même son.`,
  };
};

export const INTERVAL_GENERATORS = {
  'demi-ton': intervalGen(1),
  ton: intervalGen(2),
  enharmonie,
} satisfies Record<string, Generator>;
