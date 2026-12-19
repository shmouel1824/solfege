import { MIDI_MAX, MIDI_MIN, parsePitch, pitchToMidi } from '../theory/pitch';
import { parseDuree } from '../theory/duration';
import type { Ecran, Lesson } from './types';

/** Nombre de phrases (terminées par . ! ? ou …). */
export function sentenceCount(s: string): number {
  return (s.match(/[^.!?…]+[.!?…]+/g) ?? []).length || (s.trim() ? 1 : 0);
}

function checkNote(note: string, where: string, errors: string[]) {
  try {
    const m = pitchToMidi(parsePitch(note));
    if (m < MIDI_MIN || m > MIDI_MAX) errors.push(`${where} : note hors du piano (${note}).`);
  } catch {
    errors.push(`${where} : note invalide (${note}).`);
  }
}

function checkEcran(e: Ecran, errors: string[]) {
  const where = `Écran ${e.id}`;
  for (const t of [e.texte, e.defi?.consigne]) if (t && sentenceCount(t) > 3) errors.push(`${where} : plus de 3 phrases.`);
  if (e.defi && e.qcm) errors.push(`${where} : un défi et un QCM sur le même écran.`);
  for (const p of [e.piano, e.defi?.piano]) if (p) { checkNote(p.de, where, errors); checkNote(p.a, where, errors); p.illuminer?.forEach((n) => checkNote(n, where, errors)); }
  e.defi?.attendu.forEach((n) => checkNote(n, where, errors));
  if (e.defi && e.defi.attendu.length === 0) errors.push(`${where} : défi sans réponse attendue.`);
  e.ecoute?.notes?.forEach((n) => n.split('+').forEach((x) => checkNote(x.trim(), where, errors)));
  e.ecoute?.durees?.forEach((d) => { try { parseDuree(d); } catch { errors.push(`${where} : durée invalide (${d}).`); } });
  if (e.ecoute?.durees && e.ecoute.durees.length !== (e.ecoute.notes ?? []).length) errors.push(`${where} : autant de durées que de notes.`);
  if (e.ecoute?.velocites?.some((v) => v < 0 || v > 1)) errors.push(`${where} : force hors de 0 à 1.`);
  e.ecoute?.rythme?.forEach((d) => { try { parseDuree(d); } catch { errors.push(`${where} : durée invalide (${d}).`); } });
  e.portee?.notes.forEach((n) => {
    checkNote(n.note, where, errors);
    if (n.duree) { try { parseDuree(n.duree); } catch { errors.push(`${where} : durée invalide (${n.duree}).`); } }
  });
  if (e.qcm) {
    if (!(e.qcm.correct >= 0 && e.qcm.correct < e.qcm.choix.length)) errors.push(`${where} : réponse correcte invalide.`);
    if (new Set(e.qcm.choix).size !== e.qcm.choix.length) errors.push(`${where} : choix en double.`);
  }
}

/** Liste des problèmes d'une leçon ([] si elle est correcte). */
export function validateLesson(l: Lesson, knownGenerators: readonly string[]): string[] {
  const errors: string[] = [];
  if (l.ecrans.length < 5 || l.ecrans.length > 9) errors.push('La leçon doit avoir 5 à 9 écrans.');
  const seen = new Set<string>();
  for (const e of l.ecrans) {
    if (seen.has(e.id)) errors.push(`Identifiant d’écran en double : ${e.id}.`);
    seen.add(e.id);
    checkEcran(e, errors);
  }
  for (const g of l.serie.generateurs) if (!knownGenerators.includes(g.id)) errors.push(`Générateur inconnu : ${g.id}.`);
  if (l.savoirPlus.length === 0) errors.push('Il faut au moins une anecdote.');
  return errors;
}
