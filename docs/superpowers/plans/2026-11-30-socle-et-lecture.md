# Socle et exercice de lecture — Plan de construction

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal :** Construire l'application web, en français, publiée sur GitHub Pages. Elle contient un piano virtuel au son réel (souris, tactile, clavier d'ordinateur, MIDI) et l'exercice de lecture de notes chronométré en trois modes (statique, défilant, flash), entièrement réglable. La progression et les statistiques sont enregistrées localement, et l'application fonctionne hors ligne.

**Architecture :**
- Application monopage React + TypeScript construite avec Vite.
- La théorie (hauteurs, clés, géométrie de la portée et du clavier) et la logique d'exercice sont des **modules purs testés**, sans React.
- La portée et le piano sont dessinés en SVG sur mesure. Le son passe par un échantillonneur Tone.js et des échantillons de piano embarqués.
- Le stockage local passe par `localStorage` (réglages) et IndexedDB (séances, statistiques).

**Tech Stack :**
- TypeScript 5, React 18.3, Vite 6, react-router-dom 6 (`HashRouter`) ;
- Vitest 3 + @testing-library/react 16 + jsdom ;
- Tone.js 15, idb 8 (+ fake-indexeddb 6 en test), vite-plugin-pwa ;
- police musicale Bravura (SMuFL, licence OFL) ;
- échantillons Salamander Grand Piano (CC-BY 3.0).

**Spec :** `docs/superpowers/specs/2026-11-30-application-solfege-design.md`

## Global Constraints

- **Tout le texte visible est en français.** Notation Do, Ré, Mi, Fa, Sol, La, Si ; dièse « ♯ », bémol « ♭ ».
- **Numérotation d'octaves française :**
  - le Do central (MIDI 60, 261,6 Hz) est **Do3** ;
  - octave française = `Math.floor(midi / 12) - 2` ;
  - le piano va de **La-1 (MIDI 21)** à **Do7 (MIDI 108)**.
- Aucun serveur. Les données restent dans le navigateur.
- Hébergement GitHub Pages sous `https://shmouel1824.github.io/solfege/`, donc `base: '/solfege/'` dans Vite et `HashRouter`.
- Échantillons et police **embarqués** dans `public/` : aucune dépendance à un site tiers à l'exécution.
- Thème clair et sombre (variables CSS, `prefers-color-scheme` et choix manuel).
- Cibles : ordinateur et tablette, navigateurs récents. Le Web MIDI absent (Safari) donne un message, sans plantage.
- **Latence** : le son et le retour visuel partent de l'événement d'entrée, sans attendre un rendu React.
- Crédits visibles (page « À propos ») : Salamander Grand Piano (Alexander Holm, CC-BY 3.0) et Bravura (Steinberg, OFL).
- Chaque tâche se termine par `npm test` et `npm run build` au vert.

## Review Focus

1. **Le son ne doit pas être bloqué par le navigateur.** Les navigateurs bloquent l'audio avant un geste de l'utilisateur. Le premier son doit fonctionner après le clic « Commencer » ou la première touche → Tâche 5.
2. **Une combinaison de réglages impossible n'est pas lancée.** Exemples :
   - une plage vide ou inversée ;
   - une plage où aucune note n'est générable (aucune note blanche, altérations désactivées).

   Il faut un message clair et un bouton « Commencer » désactivé, jamais une boucle infinie → Tâche 7.
3. **Pas de double réponse en saisie.** Plusieurs entrées ne doivent pas compter deux fois :
   - la répétition automatique d'une touche maintenue sur le clavier d'ordinateur (`event.repeat`) ;
   - un message MIDI note-on de vélocité 0 (qui signifie note-off).

   → Tâche 6.
4. **Onglet caché pendant un exercice défilant ou chronométré.** Le chronomètre et le défilement se mettent en pause. Les notes ne sont pas toutes comptées « manquées » au retour → Tâche 8.
5. **Stockage indisponible ou corrompu.** Si `localStorage` contient un JSON invalide ou si IndexedDB est inaccessible (navigation privée), l'application démarre avec les réglages par défaut et un avertissement discret → Tâche 10.

---

## Structure des fichiers

```
index.html, package.json, tsconfig.json, vite.config.ts, vitest.setup.ts
.github/workflows/deploy.yml
public/samples/piano/*.mp3            échantillons Salamander
public/fonts/Bravura.woff2
src/main.tsx                         point d'entrée
src/App.tsx                          coquille, navigation, routes
src/ui/theme.css                     variables de thème, base
src/ui/Layout.tsx                    en-tête, menu, bascule de thème
src/theory/pitch.ts                  hauteurs, noms français, MIDI
src/theory/clef.ts                   clés et position sur la portée
src/components/Staff/geometry.ts     géométrie pure de la portée
src/components/Staff/Staff.tsx       rendu SVG de la portée
src/components/Piano/layout.ts       géométrie pure du clavier, plage visible
src/components/Piano/Piano.tsx       rendu SVG et interactions du piano
src/audio/piano.ts                   échantillonneur, déverrouillage audio
src/input/keyboardMap.ts             clavier d'ordinateur → MIDI
src/input/midi.ts                    analyse des messages MIDI, accès Web MIDI
src/input/useNoteInput.ts            hook unifié des entrées
src/exercise/settings.ts             réglages, préréglages, validation
src/exercise/generator.ts            génération des notes
src/exercise/session.ts              moteur de séance (réducteur pur)
src/storage/settingsStore.ts         réglages dans localStorage
src/storage/db.ts                    IndexedDB : séances, stats, export/import
src/pages/Home.tsx
src/pages/ReadingSetup.tsx
src/pages/ReadingExercise.tsx
src/pages/ReadingResults.tsx
src/pages/Stats.tsx
src/pages/About.tsx
```

Les tests sont colocalisés : `fichier.test.ts(x)` à côté de chaque module.

---

### Task 1 : Socle de l'application et déploiement GitHub Pages

**Files :**
- Create :
  - `package.json`, `tsconfig.json`, `vite.config.ts`, `vitest.setup.ts`, `index.html` ;
  - `src/main.tsx`, `src/App.tsx`, `src/ui/theme.css`, `src/ui/Layout.tsx` ;
  - `src/pages/Home.tsx`, `src/pages/About.tsx` ;
  - `.github/workflows/deploy.yml`, `.gitignore`.
- Test : `src/App.test.tsx`

**Interfaces :**
- Produces :
  - routes `#/` (Accueil), `#/lecture` (réglages), `#/lecture/exercice`, `#/lecture/resultats`, `#/stats`, `#/a-propos` ;
  - composant `Layout({ children })` ;
  - variables CSS `--bg`, `--surface`, `--text`, `--muted`, `--accent`, `--ok`, `--err`, `--hint`, `--key-white`, `--key-black`, `--staff-ink`, définies pour le thème clair et pour le sombre (`[data-theme="dark"]` et `prefers-color-scheme`).

- [ ] **Step 1 : Initialiser le projet Vite React TS** (`npm create vite@latest . -- --template react-ts`), puis installer les dépendances :
  - de développement : `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event` ;
  - d'exécution : `react-router-dom@6`.

  Dans `vite.config.ts` : `base: '/solfege/'` et `test: { environment: 'jsdom', setupFiles: './vitest.setup.ts' }`. Scripts : `"test": "vitest run"`.
- [ ] **Step 2 : Écrire le test qui échoue**

```tsx
// src/App.test.tsx
it('affiche l’accueil en français avec accès à la lecture', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /solfège/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /lecture de notes/i })).toHaveAttribute('href', '#/lecture');
  expect(document.documentElement.lang).toBe('fr');
});
```

- [ ] **Step 3 :** `npm test` → ÉCHEC attendu.
- [ ] **Step 4 : Implémenter `App`** : `HashRouter`, `Layout` (en-tête « Solfège », liens Accueil / Lecture de notes / Statistiques / À propos, bascule clair/sombre mémorisée), `Home` (cartes d'accès) et `About` (crédits listés dans Global Constraints). `index.html` porte `lang="fr"`. Les pages non encore construites affichent un simple titre provisoire.
- [ ] **Step 5 :** `npm test` et `npm run build` → au vert.
- [ ] **Step 6 : Workflow `.github/workflows/deploy.yml`** : à chaque push sur `main`, `npm ci`, `npm test`, `npm run build`, puis `actions/upload-pages-artifact` (dossier `dist`) et `actions/deploy-pages`. Permissions `pages: write`, `id-token: write`.
- [ ] **Step 7 : Commit et push.** Prévenir l'utilisateur qu'il doit activer GitHub Pages une fois (dépôt → Settings → Pages → Source : « GitHub Actions »). Vérifier ensuite que `https://shmouel1824.github.io/solfege/` affiche l'accueil.

```bash
git add -A && git commit -m "Socle de l'application et déploiement GitHub Pages" && git push
```

---

### Task 2 : Hauteurs et noms de notes en français

**Files :**
- Create : `src/theory/pitch.ts`
- Test : `src/theory/pitch.test.ts`

**Interfaces :**
- Produces :
  ```ts
  export type Letter = 0|1|2|3|4|5|6;          // Do..Si
  export type Alter = -2|-1|0|1|2;              // bb, b, naturel, #, x
  export interface Pitch { letter: Letter; alter: Alter; octave: number } // octave française
  export const LETTER_NAMES: readonly string[]; // ['Do','Ré','Mi','Fa','Sol','La','Si']
  export function pitchToMidi(p: Pitch): number;
  export function midiToPitch(midi: number, prefer?: 'sharp'|'flat'): Pitch; // naturelles si possible
  export function pitchName(p: Pitch, opts?: { octave?: boolean }): string;  // 'Ré♯4', 'Si♭-1'
  export function diatonicIndex(p: Pitch): number; // octave*7 + letter
  export const MIDI_MIN = 21, MIDI_MAX = 108;
  ```

- [ ] **Step 1 : Écrire les tests qui échouent**

```ts
expect(pitchToMidi({ letter: 0, alter: 0, octave: 3 })).toBe(60);   // Do3 = Do central
expect(pitchToMidi({ letter: 5, alter: 0, octave: -1 })).toBe(21);  // La-1
expect(pitchToMidi({ letter: 0, alter: 0, octave: 7 })).toBe(108);  // Do7
expect(pitchToMidi({ letter: 6, alter: 1, octave: 2 })).toBe(60);   // Si♯2 = Do3
expect(pitchToMidi({ letter: 0, alter: -1, octave: 3 })).toBe(59);  // Do♭3 = Si2
expect(midiToPitch(61)).toEqual({ letter: 0, alter: 1, octave: 3 });
expect(midiToPitch(61, 'flat')).toEqual({ letter: 1, alter: -1, octave: 3 });
expect(pitchName({ letter: 1, alter: 1, octave: 4 })).toBe('Ré♯4');
expect(pitchName({ letter: 6, alter: -2, octave: 2 })).toBe('Si𝄫2');
expect(pitchName({ letter: 3, alter: 2, octave: 1 })).toBe('Fa𝄪1');
expect(pitchName({ letter: 4, alter: 0, octave: 3 }, { octave: false })).toBe('Sol');
```

- [ ] **Step 2 :** `npx vitest run src/theory/pitch.test.ts` → ÉCHEC.
- [ ] **Step 3 : Implémenter `pitch.ts`.** Demi-tons des lettres : `[0,2,4,5,7,9,11]`. Formule : `midi = (octave + 2) * 12 + semis[letter] + alter`. Elle donne bien Si♯2 = 60 et Do♭3 = 59, sans cas particulier.
- [ ] **Step 4 :** tests → au vert.
- [ ] **Step 5 : Commit** `"Théorie : hauteurs et noms de notes en français"`.

---

### Task 3 : Clés et portée (géométrie + rendu SVG)

**Files :**
- Create :
  - `src/theory/clef.ts` ;
  - `src/components/Staff/geometry.ts`, `src/components/Staff/Staff.tsx` ;
  - `public/fonts/Bravura.woff2` (téléchargée depuis le dépôt `steinbergmedia/bravura`, dossier `redist/woff`).
- Test : `src/theory/clef.test.ts`, `src/components/Staff/geometry.test.ts`, `src/components/Staff/Staff.test.tsx`

**Interfaces :**
- Consumes : `Pitch`, `diatonicIndex` (Tâche 2).
- Produces :
  ```ts
  // clef.ts
  export type Clef = 'sol' | 'fa' | 'ut3' | 'ut4';
  export type StaffLayout = 'sol' | 'fa' | 'ut3' | 'ut4' | 'grand';
  export const CLEF_LABELS: Record<StaffLayout, string>; // 'Clé de sol', 'Clé de fa', 'Clé d’ut 3e ligne', 'Clé d’ut 4e ligne', 'Grand système'
  export function staffStep(p: Pitch, clef: Clef): number; // 0 = 1re ligne (bas), 1 = 1er interligne, 8 = 5e ligne
  export function clefForPitch(p: Pitch, layout: StaffLayout): Clef; // en grand système : Do3 et au-dessus → sol, sinon fa
  // geometry.ts
  export const STEP_PX = 6; // demi-interligne
  export function stepToY(step: number, staffTopY: number): number; // 5e ligne (step 8) à staffTopY
  export function ledgerSteps(step: number): number[]; // lignes supplémentaires nécessaires (pas pairs <0 ou >8)
  // Staff.tsx
  export interface StaffNote { id: string; pitch: Pitch; x: number; state: 'idle'|'target'|'ok'|'err'|'hidden' }
  export function Staff(props: { layout: StaffLayout; notes: StaffNote[]; width: number }): JSX.Element;
  ```
- Notes de référence (1re ligne en bas, numérotation française) : sol → **Mi3** ; fa → **Sol1** ; ut3 → **Fa2** ; ut4 → **Ré2**.

- [ ] **Step 1 : Écrire les tests qui échouent**

```ts
expect(staffStep({ letter: 2, alter: 0, octave: 3 }, 'sol')).toBe(0);   // Mi3 1re ligne
expect(staffStep({ letter: 3, alter: 0, octave: 4 }, 'sol')).toBe(8);   // Fa4 5e ligne
expect(staffStep({ letter: 0, alter: 0, octave: 3 }, 'sol')).toBe(-2);  // Do3 1re ligne sup. en dessous
expect(staffStep({ letter: 4, alter: 0, octave: 1 }, 'fa')).toBe(0);    // Sol1
expect(staffStep({ letter: 0, alter: 0, octave: 3 }, 'fa')).toBe(10);   // Do3 au-dessus de la clé de fa
expect(staffStep({ letter: 0, alter: 0, octave: 3 }, 'ut3')).toBe(4);   // Do3 sur la 3e ligne
expect(staffStep({ letter: 0, alter: 0, octave: 3 }, 'ut4')).toBe(6);   // Do3 sur la 4e ligne
expect(staffStep({ letter: 0, alter: 1, octave: 3 }, 'sol')).toBe(-2);  // l'altération ne change pas la position
expect(ledgerSteps(-2)).toEqual([-2]);
expect(ledgerSteps(-5)).toEqual([-2, -4]);
expect(ledgerSteps(12)).toEqual([10, 12]);
expect(ledgerSteps(4)).toEqual([]);
expect(clefForPitch({ letter: 6, alter: 0, octave: 2 }, 'grand')).toBe('fa');
expect(clefForPitch({ letter: 0, alter: 0, octave: 3 }, 'grand')).toBe('sol');
```

Test de rendu (`Staff.test.tsx`) : avec `layout='grand'`, le rendu contient deux portées (10 éléments `line` de classe `staff-line`). Une note Ré♯ affiche le glyphe dièse ``. Une note `state='hidden'` n'est pas rendue.

- [ ] **Step 2 :** tests → ÉCHEC.
- [ ] **Step 3 : Implémenter**
  - `staffStep` = `diatonicIndex(p) - diatonicIndex(noteDeLaPremièreLigne)`.
  - `Staff` déclare `@font-face` Bravura et dessine :
    - les lignes de portée et l'accolade du grand système ;
    - le glyphe de clé : sol ``, fa ``, ut `` ;
    - les têtes de note `` et les lignes supplémentaires ;
    - les altérations : ♯ ``, ♭ ``, 𝄪 ``, 𝄫 ``.
  - Couleurs selon `state` : `--staff-ink`, `--accent`, `--ok`, `--err`.
  - Tout est en SVG, sans dépendance de partition.
- [ ] **Step 4 :** tests → au vert. Vérifier visuellement dans une page de démonstration temporaire (Mi3, Do3 et Fa4 en clé de sol), puis la retirer.
- [ ] **Step 5 : Commit** `"Portée : clés de sol, fa, ut et grand système"`.

---

### Task 4 : Piano virtuel (géométrie, plage visible, rendu)

**Files :**
- Create : `src/components/Piano/layout.ts`, `src/components/Piano/Piano.tsx`
- Test : `src/components/Piano/layout.test.ts`, `src/components/Piano/Piano.test.tsx`

**Interfaces :**
- Consumes : `midiToPitch`, `pitchName`, `MIDI_MIN`, `MIDI_MAX` (Tâche 2).
- Produces :
  ```ts
  export function isBlack(midi: number): boolean;
  export interface KeyRect { midi: number; x: number; width: number; black: boolean }
  export function keyLayout(low: number, high: number, totalWidth: number): KeyRect[]; // low/high arrondis à des touches blanches
  export function visibleRange(target: number, widthOctaves: number, current: [number, number], bounds: [number, number]): [number, number];
  export type KeyMark = 'ok' | 'err' | 'hint' | 'pressed';
  export function Piano(props: {
    low: number; high: number;                    // plage affichée
    marks?: ReadonlyMap<number, KeyMark>;
    showLabels?: boolean;                         // nom français sur les touches blanches
    onNoteOn: (midi: number) => void;
    onNoteOff?: (midi: number) => void;
    onShift?: (deltaOctaves: -1 | 1) => void;     // boutons « octave − / + »
  }): JSX.Element;
  ```

- [ ] **Step 1 : Écrire les tests qui échouent**

```ts
expect(keyLayout(60, 71, 700).filter(k => !k.black)).toHaveLength(7);
expect(keyLayout(21, 108, 1000)).toHaveLength(88);
// la plage ne bouge pas si la cible est déjà visible
expect(visibleRange(64, 1, [60, 71], [21, 108])).toEqual([60, 71]);
// sinon, elle se décale sur l'octave de la cible (Do..Si)
expect(visibleRange(76, 1, [60, 71], [21, 108])).toEqual([72, 83]);
// elle reste dans les bornes du piano
expect(visibleRange(22, 2, [60, 83], [21, 108])[0]).toBe(21);
expect(visibleRange(108, 1, [60, 71], [21, 108])[1]).toBe(108);
```

Test de rendu : un `pointerdown` sur la touche 60 appelle `onNoteOn(60)`. `marks = new Map([[60,'ok']])` donne à la touche la classe `key--ok`. Avec `showLabels`, la touche 60 affiche « Do3 ».

- [ ] **Step 2 :** tests → ÉCHEC.
- [ ] **Step 3 : Implémenter.**
  - Touches noires dessinées au-dessus des blanches.
  - Gestion des pointeurs : `pointerdown`/`pointerup`/`pointerleave`, avec glissement d'une touche à l'autre. Le multi-touches sur tablette passe par `pointerId`.
  - `onNoteOn` est appelé **dans** le gestionnaire d'événement (exigence de latence).
  - Les boutons « octave − / + » sont visibles si `onShift` est fourni.
- [ ] **Step 4 :** tests → au vert.
- [ ] **Step 5 : Commit** `"Piano virtuel SVG avec plage réglable et suivi d'octave"`.

---

### Task 5 : Son de piano (échantillons embarqués)

**Files :**
- Create : `src/audio/piano.ts`, `public/samples/piano/*.mp3`
- Test : `src/audio/piano.test.ts`

**Interfaces :**
- Produces :
  ```ts
  export const SAMPLE_FILES: Record<string, string>; // { A0: 'A0.mp3', C1: 'C1.mp3', 'D#1': 'Ds1.mp3', 'F#1': 'Fs1.mp3', ... jusqu'à C8 }
  export function unlockAudio(): Promise<void>;      // appelle Tone.start(), à faire sur un geste utilisateur
  export function loadPiano(): Promise<void>;        // idempotent
  export function playNote(midi: number, velocity?: number): void;
  export function releaseNote(midi: number): void;
  export function isPianoReady(): boolean;
  ```

- [ ] **Step 1 : Télécharger les échantillons** Salamander depuis `https://tonejs.github.io/audio/salamander/`. Prendre les notes A, C, D#, F# de A0 à C8 (fichiers `A0.mp3`, `C1.mp3`, `Ds1.mp3`, `Fs1.mp3`…) dans `public/samples/piano/`. Si l'hôte est bloqué par le réseau, le signaler à l'utilisateur au lieu de substituer une autre source.
- [ ] **Step 2 : Écrire les tests qui échouent** (Tone.js simulé avec `vi.mock('tone')`)

```ts
expect(Object.keys(SAMPLE_FILES)).toHaveLength(30);
expect(SAMPLE_FILES['D#1']).toBe('Ds1.mp3');
// un son demandé avant le chargement ne plante pas et est ignoré
expect(() => playNote(60)).not.toThrow();
// déverrouillage : unlockAudio appelle Tone.start une seule fois même si appelé deux fois
await unlockAudio(); await unlockAudio();
expect(Tone.start).toHaveBeenCalledTimes(1);
```

- [ ] **Step 3 : Implémenter.**
  - `Tone.Sampler` avec `baseUrl = import.meta.env.BASE_URL + 'samples/piano/'`.
  - `playNote` convertit le MIDI en fréquence (`Tone.Frequency(midi, 'midi')`). Attention : Tone nomme les notes en octaves anglo-saxonnes, d'où la conversion par MIDI et non par nom.
  - `unlockAudio` est appelé par le premier `pointerdown` du piano et par le bouton « Commencer » (Review Focus n° 1).
- [ ] **Step 4 :** tests → au vert. Vérification manuelle : `npm run dev`, puis cliquer sur une touche fait entendre le piano.
- [ ] **Step 5 : Commit** `"Son de piano réel embarqué"`.

---

### Task 6 : Entrées : clavier d'ordinateur et MIDI

**Files :**
- Create : `src/input/keyboardMap.ts`, `src/input/midi.ts`, `src/input/useNoteInput.ts`
- Test : `src/input/keyboardMap.test.ts`, `src/input/midi.test.ts`, `src/input/useNoteInput.test.tsx`

**Interfaces :**
- Produces :
  ```ts
  // keyboardMap.ts — disposition AZERTY par défaut (la page « À propos » explique la disposition)
  export function keyToMidi(code: string, baseOctaveMidi: number): number | null; // KeyboardEvent.code
  // rangée « Q S D F G H J K L M » = touches blanches (Do..Mi suivant), rangée « Z E T Y U O P » = noires
  // codes physiques (KeyA, KeyS…) pour être indépendant de la disposition
  export type MidiEvent = { type: 'on' | 'off'; note: number; velocity: number };
  export function parseMidiMessage(data: Uint8Array): MidiEvent | null;
  export function requestMidi(onEvent: (e: MidiEvent) => void): Promise<'ok' | 'unsupported' | 'denied'>;
  // useNoteInput.ts
  export function useNoteInput(opts: {
    onNoteOn: (midi: number, velocity: number) => void;
    onNoteOff?: (midi: number) => void;
    enabled: boolean;
  }): { midiStatus: 'ok' | 'unsupported' | 'denied' | 'pending'; baseOctave: number; setBaseOctave: (o: number) => void };
  ```

- [ ] **Step 1 : Écrire les tests qui échouent**

```ts
expect(parseMidiMessage(new Uint8Array([0x90, 60, 100]))).toEqual({ type: 'on', note: 60, velocity: 100 });
expect(parseMidiMessage(new Uint8Array([0x93, 60, 100]))?.type).toBe('on');      // tout canal
expect(parseMidiMessage(new Uint8Array([0x90, 60, 0]))).toEqual({ type: 'off', note: 60, velocity: 0 }); // vélocité 0 = relâchée
expect(parseMidiMessage(new Uint8Array([0x80, 60, 64]))?.type).toBe('off');
expect(parseMidiMessage(new Uint8Array([0xB0, 64, 127]))).toBeNull();           // pédale ignorée
expect(keyToMidi('KeyA', 60)).toBe(60);   // première touche blanche = Do de l'octave de base
expect(keyToMidi('KeyW', 60)).toBe(61);
expect(keyToMidi('Digit1', 60)).toBeNull();
```

Test du hook : un `keydown` avec `repeat: true` n'appelle **pas** `onNoteOn` (Review Focus n° 3). Deux `keydown` de la même touche sans `keyup` entre eux n'appellent `onNoteOn` qu'une fois. Sans `navigator.requestMIDIAccess`, `midiStatus` vaut `'unsupported'`.

- [ ] **Step 2 :** tests → ÉCHEC.
- [ ] **Step 3 : Implémenter.**
  - Correspondance physique (`KeyboardEvent.code`, rangée du milieu pour les blanches, rangée du haut pour les noires).
  - Flèches ← → (ou touches `-`/`+`) pour changer d'octave de base.
  - `requestMidi` écoute tous les ports d'entrée et les branchements à chaud (`onstatechange`).
  - Les entrées sont ignorées quand `enabled` vaut false (pendant la saisie dans un formulaire, par exemple).
- [ ] **Step 4 :** tests → au vert.
- [ ] **Step 5 : Commit** `"Entrées : clavier d'ordinateur et clavier MIDI"`.

---

### Task 7 : Réglages, préréglages et générateur de notes

**Files :**
- Create : `src/exercise/settings.ts`, `src/exercise/generator.ts`
- Test : `src/exercise/settings.test.ts`, `src/exercise/generator.test.ts`

**Interfaces :**
- Consumes : `Pitch`, `pitchToMidi`, `midiToPitch` (Tâche 2) ; `StaffLayout` (Tâche 3).
- Produces :
  ```ts
  export type Mode = 'statique' | 'defilant' | 'flash';
  export type Accidentals = 'aucune' | 'simples' | 'rares' | 'doubles';
  export interface ReadingSettings {
    layout: StaffLayout;
    low: number; high: number;           // plage MIDI des notes demandées
    accidentals: Accidentals;
    mode: Mode;
    noteCount: number;                   // 5..200
    speed: number;                       // défilant : px/s, 20..200
    flashMs: number;                     // flash : 200..3000
    exactOctave: boolean;
    pianoOctaves: number;                // largeur du piano : 1..7, ou 0 = clavier complet 88 touches
    showKeyLabels: boolean;
    timer: boolean;
  }
  export const DEFAULT_SETTINGS: ReadingSettings;
  export const PRESETS: { id: string; label: string; settings: Partial<ReadingSettings> }[];
  export function validateSettings(s: ReadingSettings): string[]; // messages d'erreur en français, [] si valide
  export function settingsKey(s: ReadingSettings): string;        // clé stable pour les records
  // generator.ts
  export type Rng = () => number;                                  // [0,1)
  export function candidatePitches(s: ReadingSettings): Pitch[];
  export function nextPitch(s: ReadingSettings, rng: Rng, previous?: Pitch, weights?: Map<number, number>): Pitch;
  ```
- **Préréglages** (choix de Claude, modifiables) :

  | Préréglage | Clé | Plage | Altérations | Autre |
  |---|---|---|---|---|
  | Niveau 1 « Premiers pas » | sol | Do3–Sol3 | aucune | — |
  | Niveau 2 « Clé de sol » | sol | Do3–La4 | aucune | — |
  | Niveau 3 « Clé de fa » | fa | Mi1–Do3 | aucune | — |
  | Niveau 4 « Grand système » | grand | Do1–Do5 | simples | — |
  | Niveau 5 « Virtuose » | grand | La-1–Do7 | rares | défilant, 90 px/s |

  `DEFAULT_SETTINGS` = Niveau 1, mode statique, 20 notes, `exactOctave: true`, `pianoOctaves: 2`, `timer: true`, `speed: 60`, `flashMs: 1000`.
- **Graphies générées** selon `accidentals` :
  - `aucune` : notes naturelles seulement ;
  - `simples` : + ♯ et ♭ des touches noires ;
  - `rares` : + Mi♯, Si♯, Fa♭, Do♭ ;
  - `doubles` : + 𝄪 et 𝄫.

- [ ] **Step 1 : Écrire les tests qui échouent**

```ts
expect(validateSettings({ ...DEFAULT_SETTINGS, low: 70, high: 60 })).toContain('La note la plus basse doit être sous la note la plus haute.');
expect(validateSettings({ ...DEFAULT_SETTINGS, low: 61, high: 61, accidentals: 'aucune' }))
  .toContain('Aucune note possible avec ces réglages : élargissez la plage ou activez les altérations.');
expect(validateSettings({ ...DEFAULT_SETTINGS, low: 10 })).toContain('La plage doit rester entre La-1 et Do7.');
expect(validateSettings(DEFAULT_SETTINGS)).toEqual([]);
expect(candidatePitches({ ...DEFAULT_SETTINGS, low: 60, high: 64, accidentals: 'aucune' }).map(pitchToMidi)).toEqual([60, 62, 64]);
expect(candidatePitches({ ...DEFAULT_SETTINGS, low: 60, high: 60, accidentals: 'rares' }).length).toBe(2); // Do3 et Si♯2
// jamais deux fois la même note de suite quand il y a plus d'un candidat
const seq = Array.from({ length: 200 }, (_, i, a) => ...); // générer 200 notes d'affilée avec un rng déterministe ; aucune paire consécutive identique
// les poids favorisent les notes ratées : poids 10 sur Mi3 → Mi3 sort > 40 % du temps sur 1000 tirages (rng déterministe)
expect(settingsKey(DEFAULT_SETTINGS)).toBe(settingsKey({ ...DEFAULT_SETTINGS }));
```

- [ ] **Step 2 :** tests → ÉCHEC.
- [ ] **Step 3 : Implémenter.**
  - `candidatePitches` énumère les graphies autorisées dont le MIDI est dans la plage.
  - `nextPitch` fait un tirage pondéré (poids par défaut 1, clé = MIDI) en excluant le précédent s'il reste d'autres candidats.
  - `nextPitch` ne boucle jamais : si la liste est vide, il lève une erreur. L'interface empêche d'arriver là grâce à `validateSettings` (Review Focus n° 2).
- [ ] **Step 4 :** tests → au vert.
- [ ] **Step 5 : Commit** `"Réglages de lecture, préréglages et générateur de notes"`.

---

### Task 8 : Moteur de séance (statique, défilant, flash)

**Files :**
- Create : `src/exercise/session.ts`
- Test : `src/exercise/session.test.ts`

**Interfaces :**
- Consumes : `ReadingSettings`, `nextPitch`, `Rng` (Tâche 7) ; `Pitch`, `pitchToMidi` (Tâche 2).
- Produces :
  ```ts
  export interface SessionNote { id: string; pitch: Pitch; spawnedAt: number; x: number; status: 'pending'|'ok'|'missed'; shownUntil?: number; answeredAt?: number; errors: number }
  export interface SessionState {
    settings: ReadingSettings; notes: SessionNote[]; targetId: string | null;
    elapsedMs: number; paused: boolean; finished: boolean;
    correct: number; wrong: number; missed: number;
    lastFeedback: { midi: number; kind: 'ok' | 'err'; expected: number } | null;
  }
  export type SessionAction =
    | { type: 'start'; now: number }
    | { type: 'answer'; midi: number; now: number }
    | { type: 'tick'; now: number; viewWidth: number }
    | { type: 'pause'; now: number } | { type: 'resume'; now: number };
  export function createSession(settings: ReadingSettings, rng: Rng): SessionState;
  export function sessionReducer(state: SessionState, action: SessionAction): SessionState;
  export function isCorrect(expected: Pitch, playedMidi: number, exactOctave: boolean): boolean;
  export interface SessionSummary { settingsKey: string; date: number; durationMs: number; correct: number; wrong: number; missed: number; accuracy: number; avgReactionMs: number; perNote: { midi: number; ok: number; err: number; totalReactionMs: number }[] }
  export function summarize(state: SessionState, now: number): SessionSummary;
  ```
- Règles (choix de Claude) :
  - **statique** : une note à la fois. Une bonne réponse passe à la suivante. Une mauvaise réponse compte une erreur et la note reste.
  - **flash** : comme le mode statique, mais la note passe à `shownUntil = spawnedAt + flashMs`, puis devient invisible tout en restant la cible.
  - **défilant** : une nouvelle note apparaît à droite (`x = viewWidth`) tous les `max(120, 240 * 60/speed)` px de distance parcourue. Les notes avancent de `speed * dt` vers la gauche. La cible est la plus ancienne note `pending`. Quand elle passe `x < 40`, elle devient `missed` et la cible suivante prend le relais.
  - La séance se termine quand `noteCount` notes ont été résolues (`ok` ou `missed`).
  - Le temps de réaction est mesuré de l'apparition (ou du moment où elle devient cible) à la bonne réponse.

- [ ] **Step 1 : Écrire les tests qui échouent**

```ts
expect(isCorrect({ letter: 0, alter: 0, octave: 3 }, 72, true)).toBe(false);
expect(isCorrect({ letter: 0, alter: 0, octave: 3 }, 72, false)).toBe(true);
expect(isCorrect({ letter: 6, alter: 1, octave: 2 }, 60, true)).toBe(true); // Si♯2 = touche Do3
// statique : bonne réponse → correct=1, nouvelle cible ; mauvaise → wrong=1, même cible, lastFeedback.kind='err' et expected = MIDI attendu
// flash : après tick à spawnedAt + flashMs + 1, la note cible a shownUntil dépassé et reste targetId
// défilant : avec speed=60 et viewWidth=800, après des ticks qui amènent x<40 sans réponse, missed=1
// fin : avec noteCount=3, trois bonnes réponses → finished=true
// pause (Review Focus n° 4) : pause à t=1000, tick à t=60000, resume à t=60000, tick à t=60016 → aucune note manquée, elapsedMs n'inclut pas la pause
// une réponse quand finished ou paused ne change rien
// summarize : accuracy = correct / (correct + wrong + missed) ; perNote agrège par MIDI
```

- [ ] **Step 2 :** tests → ÉCHEC.
- [ ] **Step 3 : Implémenter** `sessionReducer` comme fonction pure (le temps est toujours passé dans l'action), avec des ids de note séquentiels.
- [ ] **Step 4 :** tests → au vert.
- [ ] **Step 5 : Commit** `"Moteur de séance de lecture : trois modes"`.

---

### Task 9 : Pages de l'exercice de lecture

**Files :**
- Create : `src/pages/ReadingSetup.tsx`, `src/pages/ReadingExercise.tsx`, `src/pages/ReadingResults.tsx`
- Modify : `src/App.tsx` (routes)
- Test : `src/pages/ReadingExercise.test.tsx`, `src/pages/ReadingSetup.test.tsx`

**Interfaces :**
- Consumes :
  - Tâches 3 à 8 : `Staff`, `Piano`, `visibleRange`, `playNote`, `unlockAudio`, `loadPiano`, `useNoteInput`, `PRESETS`, `validateSettings`, `createSession`, `sessionReducer`, `summarize` ;
  - Tâche 10 : `loadSettings`, `saveSettings`, `saveSession` (réalisée avant cette tâche si l'ordre le permet ; sinon, brancher le stockage à la fin de la Tâche 10).
- Produces : les écrans sous `#/lecture`, `#/lecture/exercice` et `#/lecture/resultats`. Les réglages et le résumé passent par l'état de navigation de react-router.

- [ ] **Step 1 : Écrire les tests qui échouent**

```tsx
// ReadingSetup : choisir le préréglage « Niveau 3 » → la clé affichée devient « Clé de fa »
// ReadingSetup : plage inversée → message de validation visible et bouton « Commencer » désactivé
// ReadingExercise (mode statique, rng déterministe, noteCount=2) :
//   cliquer la bonne touche → « 1 / 2 » et la touche a la classe key--ok ;
//   cliquer une mauvaise touche → la touche a key--err et la bonne touche key--hint ;
//   deux bonnes réponses → navigation vers les résultats affichant « Précision : 100 % »
// ReadingExercise : document.hidden=true + événement visibilitychange → le chronomètre affiche « En pause »
```

- [ ] **Step 2 :** tests → ÉCHEC.
- [ ] **Step 3 : Implémenter.**
  - **Réglages** : préréglages en cartes. Tous les champs de `ReadingSettings` sont présentés avec des libellés français :
    - les plages se choisissent par nom de note (« Do3 ») ;
    - la largeur du piano va de « 1 octave » à « Clavier complet » ;
    - le mode est présenté avec une courte explication.
  - **Exercice** :
    - en-tête avec le chronomètre (mm:ss), le compteur « n / total », les bonnes réponses et les erreurs ;
    - la portée au centre, le piano en bas, avec la plage qui suit la cible grâce à `visibleRange` ;
    - boucle `requestAnimationFrame` qui envoie `tick` ;
    - `visibilitychange` envoie `pause`/`resume` ;
    - les marques de retour s'effacent après 400 ms ;
    - `playNote` est appelé directement dans le gestionnaire d'entrée ;
    - bouton « Pause » et touche Échap ;
    - message MIDI : « Clavier MIDI connecté », ou « MIDI non pris en charge par ce navigateur ».
  - **Résultats** :
    - précision, temps de réaction moyen, notes par minute ;
    - les notes les plus ratées ;
    - mention « Nouveau record ! » si c'est le cas ;
    - boutons « Recommencer » et « Modifier les réglages ».
- [ ] **Step 4 :** tests → au vert. Essai manuel des trois modes dans `npm run dev`.
- [ ] **Step 5 : Commit et push** `"Exercice de lecture de notes : réglages, exercice, résultats"`. Vérifier le déploiement en ligne.

---

### Task 10 : Stockage local : réglages, séances, statistiques, export/import

**Files :**
- Create : `src/storage/settingsStore.ts`, `src/storage/db.ts`
- Test : `src/storage/settingsStore.test.ts`, `src/storage/db.test.ts`

**Interfaces :**
- Consumes : `ReadingSettings`, `DEFAULT_SETTINGS`, `settingsKey` (Tâche 7) ; `SessionSummary` (Tâche 8).
- Produces :
  ```ts
  // settingsStore.ts
  export function loadSettings(): { settings: ReadingSettings; warning?: string };
  export function saveSettings(s: ReadingSettings): void;
  export function loadTheme(): 'clair' | 'sombre' | 'auto'; export function saveTheme(t: 'clair' | 'sombre' | 'auto'): void;
  // db.ts
  export function saveSession(s: SessionSummary): Promise<{ isRecord: boolean }>; // record = meilleure précision, puis meilleur temps moyen, pour ce settingsKey
  export function listSessions(limit?: number): Promise<SessionSummary[]>;
  export function noteStats(): Promise<Map<number, { ok: number; err: number; avgReactionMs: number }>>;
  export function weakNoteWeights(): Promise<Map<number, number>>; // poids = 1 + 9 * tauxErreur, pour la révision ciblée
  export function exportData(): Promise<string>;                  // JSON { version: 1, settings, sessions, noteStats }
  export function importData(json: string): Promise<void>;         // lève une erreur en français si invalide
  export function storageAvailable(): Promise<boolean>;
  ```

- [ ] **Step 1 : Écrire les tests qui échouent** (`fake-indexeddb/auto`)

```ts
// localStorage contenant « {pas du json » → loadSettings() renvoie DEFAULT_SETTINGS et un warning (Review Focus n° 5)
// localStorage.getItem qui lève une exception → mêmes valeurs par défaut, sans exception
// réglages partiels d'une ancienne version → complétés par DEFAULT_SETTINGS
// saveSession deux fois même settingsKey : 80 % puis 90 % → second isRecord=true ; puis 85 % → false
// noteStats agrège perNote de toutes les séances
// weakNoteWeights : note 100 % ratée → 10 ; note jamais ratée → 1
// exportData puis importData dans une base vide → listSessions identique
// importData('{}') → erreur « Fichier de progression invalide. »
```

- [ ] **Step 2 :** tests → ÉCHEC.
- [ ] **Step 3 : Implémenter** avec `idb` (base `solfege`, version 1, magasins `sessions` (clé auto) et `noteStats` (clé MIDI)). Toutes les fonctions de lecture renvoient des valeurs vides si IndexedDB est indisponible. Brancher ensuite le stockage dans les pages de la Tâche 9 si ce n'était pas déjà fait, et afficher le `warning` dans `Layout`.
- [ ] **Step 4 :** tests → au vert.
- [ ] **Step 5 : Commit** `"Stockage local de la progression, export et import"`.

---

### Task 11 : Page Statistiques et révision ciblée

**Files :**
- Create : `src/pages/Stats.tsx`
- Modify : `src/pages/ReadingSetup.tsx` (bouton « Révision ciblée »), `src/pages/ReadingExercise.tsx` (poids passés à `nextPitch`)
- Test : `src/pages/Stats.test.tsx`

**Interfaces :**
- Consumes : `listSessions`, `noteStats`, `weakNoteWeights`, `exportData`, `importData` (Tâche 10) ; `nextPitch(…, weights)` (Tâche 7) ; `Piano` (Tâche 4, en lecture seule).
- Produces : route `#/stats`. Le bouton « Révision ciblée » démarre une séance avec les réglages courants et `weights = weakNoteWeights()`.

- [ ] **Step 1 : Écrire les tests qui échouent**

```tsx
// sans données : « Aucune séance pour l’instant. Lancez un exercice de lecture ! »
// avec 2 séances en base : la liste affiche 2 lignes (date en français, précision, mode)
// carte de chaleur : sur le piano, une note 100 % ratée a la classe heat--5 et une note réussie heat--0
// bouton « Exporter ma progression » produit un téléchargement solfege-progression-AAAA-MM-JJ.json
// « Révision ciblée » désactivé tant qu'il n'y a aucune statistique
```

- [ ] **Step 2 :** tests → ÉCHEC.
- [ ] **Step 3 : Implémenter.**
  - Page Statistiques : séances récentes, records par configuration, carte de chaleur des erreurs sur un piano complet (5 paliers de couleur), boutons d'export et d'import.
  - Les dates sont au format français (`toLocaleDateString('fr-FR')`).
- [ ] **Step 4 :** tests → au vert.
- [ ] **Step 5 : Commit** `"Statistiques, carte des erreurs et révision ciblée"`.

---

### Task 12 : Hors ligne et finition

**Files :**
- Modify : `vite.config.ts` (vite-plugin-pwa), `index.html` (icône, couleur de thème), `src/ui/theme.css`
- Create : `public/icon.svg`
- Test : `src/pwa.test.ts`

**Interfaces :**
- Consumes : tout ce qui précède.
- Produces : manifeste `{ name: 'Solfège', lang: 'fr', start_url: '/solfege/', display: 'standalone' }`. Le service worker met en cache l'application, `samples/piano/*.mp3` et `fonts/Bravura.woff2`.

- [ ] **Step 1 : Écrire le test qui échoue** : après `npm run build`, `dist/manifest.webmanifest` existe avec `lang` = `'fr'`. Le précache de `dist/sw.js` référence `samples/piano/A0.mp3` et `fonts/Bravura.woff2`. Le test lit les fichiers de `dist` et est sauté s'il n'existe pas.
- [ ] **Step 2 :** `npm run build && npx vitest run src/pwa.test.ts` → ÉCHEC.
- [ ] **Step 3 : Configurer vite-plugin-pwa** (`registerType: 'autoUpdate'`, `globPatterns` incluant `**/*.{js,css,html,svg,woff2,mp3}`, `maximumFileSizeToCacheInBytes` suffisant pour les échantillons).
- [ ] **Step 4 :** build et test → au vert.
- [ ] **Step 5 : Passe de finition visuelle.** Vérifier en clair et en sombre, à 1280 px et à 768 px (tablette), avec captures Playwright de l'accueil, des réglages et d'un exercice défilant :
  - les espacements et la hiérarchie typographique ;
  - les transitions ;
  - le contraste.

  Corriger ce qui dépasse ou se chevauche.
- [ ] **Step 6 : Commit et push** `"Mode hors ligne et finition"`. Vérifier en ligne que l'application se recharge sans réseau après une première visite.

---

## Plans suivants (hors de ce plan)

1. Moteur de cours + niveau 1 + « En savoir plus ».
2. Assistant Claude (clé de l'utilisateur, réponses en flux).
3. Niveaux 2 à 5, l'option « avec armure » en lecture, et le mode « accords » du niveau 4.
