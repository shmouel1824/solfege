# Réglages pendant la séance — Plan

**Spec:** `docs/superpowers/specs/2026-12-05-reglages-en-seance-design.md`

1. **Séance** (`src/exercise/session.ts`) : action `{ type: 'adjust'; patch: Partial<ReadingSettings> }` pour vitesse, flash, nombre de notes, chronomètre, noms des touches, largeur du piano ; `noteCount` borné à `max(5, spawned)` ; `adjusted: boolean` passe à vrai si speed/flashMs/noteCount changent ; `checkFinished` après ajustement. `SessionSummary.adjusted?: boolean`. Tests : continuer sans perte, adjusted, borne, fin immédiate.
2. **Records** (`src/storage/db.ts`) : `adjusted` → pas de record ; séances ajustées exclues des références. Test.
3. **Écran** (`src/pages/ReadingExercise.tsx`, nouveau `src/components/SessionSettings/SessionSettings.tsx`) : bandeau, bouton ⚙ + touche C, pause auto, panneau ; confort → `adjust` + `saveSettings` ; contenu → séance neuve + `saveSettings`. Tests de page.
4. **Résultats** : mention « pas de record » si `adjusted`. Test.
