import type { AnalyseMidi, OptionsImport } from '../morceaux/importMidi';

/** Choix automatique des pistes : la plus grave pour la main gauche, toutes les autres pour la main droite. */
export function pistesAuto(a: AnalyseMidi): Pick<OptionsImport, 'droite' | 'gauche'> {
  const pleines = a.pistes.filter((p) => p.notes > 0 && p.grave !== undefined && p.aigu !== undefined);
  if (pleines.length === 0) return { droite: 0, gauche: null };
  if (pleines.length === 1) return { droite: pleines[0].index, gauche: 'separer' };
  const milieu = (p: (typeof pleines)[number]) => (p.grave! + p.aigu!) / 2;
  const tri = [...pleines].sort((x, y) => milieu(x) - milieu(y));
  return { droite: tri.slice(1).map((p) => p.index).sort((x, y) => x - y), gauche: tri[0].index };
}
