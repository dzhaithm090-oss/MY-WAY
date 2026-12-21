# Shared Learning Engine — Phase 0 (foundation only)

This folder is the **additive, isolated** foundation for the smart learning
features. Phase 0 adds storage, a verified backup/restore tool and tests. It
ships **no learning feature yet** and **changes no existing academy data,
interface, SRS or sync**.

## Isolation guarantees

- **New storage only.** All new records live in five new IndexedDB stores
  introduced in **Dexie version 14** (`src/lib/db/database.ts`):
  `learnAttempts`, `learnMistakes`, `learnReviewItems`, `learnDaily`,
  `learnStats`. Version 14 copies every version-13 store **verbatim** and only
  *adds* these five, so all existing data is preserved.
- **Read-only to the academies.** Engine records never replace or mutate
  `germanLessonProgress`, `germanVocabProgress`, `germanTestResults`,
  `germanMistakes`, `germanNotes`, `germanLessonMaterials`, `dentalItems` or
  `dentalCardReviews`. A `sourceId` is at most an optional read-only pointer.
- **Separate domains.** Every record carries `domain: "german" | "dental"`.
  German and Dental data never mix; there is no unified cross-academy list.
- **No sync coupling.** The `learn*` stores are **not** added to `SyncEntity`
  or the `outbox`. The engine's storage is deliberately local-only and
  isolated from the existing Supabase sync in Phase 0.

## Backup & restore (`backup.ts`)

- `snapshotLocalStorage(storage)` — collect every `mavie.*` localStorage key.
- `exportBackup(db, localSnapshot)` — a complete snapshot of **all** Dexie
  stores (nothing skipped) plus the localStorage snapshot, with per-store and
  total counts recorded.
- `verifyBackupShape(backup)` — pure integrity check (schema + counts match).
- `verifyRestorable(backup, makeTempDb)` — proves the backup restores by
  writing it into a **throwaway temp database**, re-reading the counts, then
  **deleting the temp database**. Real data is never touched.
- `restoreBackup(db, backup, applyLocal)` — the only writer; additive
  `bulkPut` by primary key. Invoked **only** by an explicit, user-confirmed
  recovery action, never automatically.

### How to make and verify a real backup

1. Open **`/tools/backup`** in the running app (an isolated page, not linked in
   navigation).
2. Press **Download backup** — a JSON file is saved with every store and
   `mavie.*` key, plus counts.
3. Press **Verify backup** and pick that file — it checks the counts and does a
   temp-database dry-run restore, reporting ✅ per store. This confirms the file
   is both **readable** and **restorable** without altering your data.
4. Keep the JSON file somewhere durable. To recover later, use **Restore** on
   the same page (it asks for confirmation twice).

## Reversibility

Phase 0 is fully reversible without any effect on the academies:

- Delete `src/lib/learning/`, `src/lib/repositories/learningRepository.ts`,
  the `/tools/backup` route and the five `learn*` type blocks / table
  declarations.
- The five empty `learn*` stores can simply be left in place (they hold no
  academy data) or dropped by a future additive Dexie version that sets them to
  `null`. Either way, academy stores and data are unaffected.
