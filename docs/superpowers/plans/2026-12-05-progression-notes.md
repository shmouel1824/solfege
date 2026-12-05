# Progression note par note — Plan de réalisation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Depuis l'écran de résultats, à 90 % ou plus, ajouter une note au-dessus ou en dessous de la plage, ou rester sur la zone pour consolider.

**Architecture:** Une fonction pure (`src/exercise/progression.ts`) calcule la note voisine, la nouvelle plage et les poids. L'écran de résultats affiche les boutons. Une nouvelle page `/lecture/nouvelle-note` présente la note ajoutée. Les « notes récentes » voyagent dans l'état de navigation, comme les poids actuels.

**Tech Stack:** React + TypeScript, react-router (HashRouter), Vitest + Testing Library.

**Spec:** `docs/superpowers/specs/2026-12-05-progression-notes-design.md`

## Global Constraints
- Seuil : `accuracy >= 0.9`.
- Poids de la nouvelle note : 3. Poids pour « Rester » : 2 (2 dernières notes ajoutées + notes avec `err > 0` dans la séance).
- Limites : `MIDI_MIN` (21) et `MIDI_MAX` (108) ; au-delà, le bouton correspondant n'apparaît pas.
- Textes en français : « Ajouter {note} ↑ », « Ajouter {note} ↓ », « Rester sur cette zone », « Atteignez 90 % pour débloquer une nouvelle note », « Nouvelle note », « C'est parti ▶ ».
- Nom de la note : graphie en dièse en montant, en bémol en descendant (`midiToPitch(m, 'sharp' | 'flat')`).

## Review Focus
- Limite du piano atteinte (high = 108 / low = 21) → pas de bouton, pas de plantage. Test dans la tâche 1.
- Altérations « Aucune » : on saute les touches noires (Mi3 → Fa3, Si2 → Do3). Test dans la tâche 1.
- Précision exactement 90 % (18/20) → boutons visibles. Test dans la tâche 2.
- Arrivée directe sur `/lecture/nouvelle-note` sans état → message et lien vers les réglages, pas de plantage. Test dans la tâche 3.
- Ajout de note → réglages enregistrés (`solfege.reglages`) avec la nouvelle plage. Test dans la tâche 2.

---

### Task 1: Logique de progression

**Files:** Create `src/exercise/progression.ts`, Test `src/exercise/progression.test.ts`

**Interfaces — Produces:**
- `PASS_THRESHOLD = 0.9`, `canProgress(accuracy: number): boolean`
- `type Direction = 'up' | 'down'`
- `neighborMidi(s: ReadingSettings, dir: Direction): number | null` : première hauteur hors de `[low, high]` dans la direction, autorisée par `candidatePitches` avec la plage élargie ; `null` hors limites.
- `extendRange(s: ReadingSettings, dir: Direction): { settings: ReadingSettings; midi: number } | null`
- `neighborName(midi: number, dir: Direction): string`
- `newNoteWeights(midi: number): [number, number][]` → `[[midi, 3]]`
- `stayWeights(recent: number[], perNote: SessionSummary['perNote']): [number, number][]`
- `pushRecent(recent: number[], midi: number): number[]` (garde les 2 dernières)

- [ ] Tests : Do3–Sol3 sans altérations → up 69 (La3), down 59 (Si2) ; Do3–Mi3 → up 65 ; avec `simples`, Sol3 → up 68, name « Sol♯3 », Do3 → down 59 ; high 108 → up `null` ; low 21 → down `null` ; `canProgress(0.9)` vrai, `0.89` faux ; `stayWeights([69],[{midi:62,err:1,...},{midi:64,err:0,...}])` contient `[69,2]` et `[62,2]` mais pas 64 ; `pushRecent([1,2],3)` → `[2,3]`.
- [ ] Lancer, voir échouer ; implémenter ; `npx vitest run src/exercise/progression.test.ts` → PASS ; commit.

### Task 2: Écran de résultats

**Files:** Modify `src/pages/ReadingResults.tsx`, `src/pages/ReadingExercise.tsx` (faire passer `recent` vers les résultats), Test `src/pages/ReadingResults.test.tsx`

**Interfaces — Consumes:** tâche 1. État de navigation des résultats : `{ summary, isRecord, weights?, recent?: number[] }`. Navigation « Ajouter » : `saveSettings(next)` puis `/lecture/nouvelle-note` avec `{ settings, midi, recent }`. « Rester » : `/lecture/exercice` avec `{ settings, weights: stayWeights(...), recent }`.

- [ ] Tests (MemoryRouter avec `initialEntries` portant un `summary`) : 18/20 avec Do3–Sol3 → boutons « Ajouter La3 ↑ », « Ajouter Si2 ↓ », « Rester sur cette zone » ; 17/20 → message « Atteignez 90 % » et aucun bouton d'ajout ; clic sur « Ajouter La3 » → `localStorage['solfege.reglages'].high === 69`.
- [ ] Lancer, voir échouer ; implémenter ; tests PASS ; commit.

### Task 3: Page « Nouvelle note »

**Files:** Create `src/pages/NewNote.tsx`, Modify `src/App.tsx` (route `/lecture/nouvelle-note`), `src/pages/reading.css`, Test `src/pages/NewNote.test.tsx`

**Interfaces — Consumes:** état `{ settings, midi, recent? }`. Affiche le nom (« Nouvelle note : La3 »), une `Staff` avec une seule note (`state: 'target'`), un `Piano` sur une octave autour de la note avec la marque `'hint'`, un bouton « Écouter » (`unlockAudio` puis `playNote`), et « C'est parti ▶ » → `/lecture/exercice` avec `{ settings, weights: newNoteWeights(midi), recent: pushRecent(recent ?? [], midi) }`.

- [ ] Tests : affiche « La3 » et le bouton « C'est parti » ; sans état → lien « Lecture de notes ».
- [ ] Lancer, voir échouer ; implémenter ; toute la suite `npx vitest run` et `npm run build` passent ; commit.
