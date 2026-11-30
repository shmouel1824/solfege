import { expect } from 'vitest';
import { seededRng } from '../../exercise/testRng';
import { parsePitch, pitchToMidi } from '../../theory/pitch';
import type { Generator } from './util';

/** Vérifie les invariants d'un générateur sur `runs` graines. */
export function checkInvariants(gen: Generator, params?: Record<string, unknown>, runs = 500): void {
  for (let seed = 1; seed <= runs; seed++) {
    const q = gen(seededRng(seed), params);
    expect(q.enonce.trim().length, `énoncé vide (graine ${seed})`).toBeGreaterThan(0);
    expect(q.explication.trim().length, `explication vide (graine ${seed})`).toBeGreaterThan(0);
    const text = `${q.enonce} ${q.explication} ${q.reponse.type === 'choix' ? q.reponse.choix.join(' ') : ''}`;
    expect(text, `notation anglaise (graine ${seed})`).not.toMatch(/\b[A-G][#b]?\d\b|sharp|flat/);
    q.portee?.notes.forEach((n) => expect(() => parsePitch(n.note)).not.toThrow());
    if (q.reponse.type === 'choix') {
      const { choix, correct } = q.reponse;
      expect(choix.length).toBeGreaterThanOrEqual(2);
      expect(choix.length).toBeLessThanOrEqual(4);
      expect(new Set(choix).size, `choix en double : ${choix.join(', ')}`).toBe(choix.length);
      expect(correct).toBeGreaterThanOrEqual(0);
      expect(correct).toBeLessThan(choix.length);
    } else {
      const { attendu, de, a } = q.reponse;
      expect(attendu.length).toBeGreaterThan(0);
      expect(de).toBeGreaterThanOrEqual(21);
      expect(a).toBeLessThanOrEqual(108);
      for (const m of attendu) {
        expect(m, `réponse hors du piano affiché (graine ${seed})`).toBeGreaterThanOrEqual(de);
        expect(m).toBeLessThanOrEqual(a);
      }
    }
  }
}

export const midiOf = (note: string) => pitchToMidi(parsePitch(note));
