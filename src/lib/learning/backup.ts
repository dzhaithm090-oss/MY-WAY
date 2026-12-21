/**
 * Academy data backup & restore (Phase 0).
 *
 * Produces a complete, restorable snapshot of ALL local MY WAY data — every
 * IndexedDB (Dexie) store plus every `mavie.*` localStorage key — so no
 * academy progress, result, vocabulary, card, mistake or favourite can be
 * lost. The functions are pure with respect to I/O boundaries: the caller
 * passes the Dexie instance and a plain localStorage snapshot, which keeps
 * them testable in Node (fake-indexeddb) and runnable in the browser.
 *
 * Nothing here deletes or mutates existing data during export or verify.
 * `restoreBackup` is the only writer and is only ever invoked by an explicit,
 * user-confirmed recovery action.
 */
import type Dexie from "dexie";

export const BACKUP_SCHEMA = "mavie.backup/v1" as const;

export interface AcademyBackup {
  schema: typeof BACKUP_SCHEMA;
  createdAt: string;
  appDbName: string;
  appDbVersion: number;
  stores: Record<string, unknown[]>;
  local: Record<string, string>;
  counts: {
    stores: Record<string, number>;
    storesTotal: number;
    local: number;
  };
}

/** Collect every `mavie.*` key from a Web Storage object (browser helper). */
export function snapshotLocalStorage(storage: Storage): Record<string, string> {
  const out: Record<string, string> = {};
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (key && key.startsWith("mavie.")) {
      const value = storage.getItem(key);
      if (value !== null) out[key] = value;
    }
  }
  return out;
}

/** Export the full database + the provided localStorage snapshot. */
export async function exportBackup(
  database: Dexie,
  local: Record<string, string>,
): Promise<AcademyBackup> {
  const stores: Record<string, unknown[]> = {};
  const storeCounts: Record<string, number> = {};
  let storesTotal = 0;

  // Read every table the database declares — nothing is skipped.
  for (const table of database.tables) {
    const rows = await table.toArray();
    stores[table.name] = rows;
    storeCounts[table.name] = rows.length;
    storesTotal += rows.length;
  }

  return {
    schema: BACKUP_SCHEMA,
    createdAt: new Date().toISOString(),
    appDbName: database.name,
    appDbVersion: database.verno,
    stores,
    local: { ...local },
    counts: {
      stores: storeCounts,
      storesTotal,
      local: Object.keys(local).length,
    },
  };
}

/**
 * Structural integrity check: the snapshot parses, declares the right schema,
 * and its recorded counts exactly match the arrays it carries. Pure.
 */
export function verifyBackupShape(backup: AcademyBackup): {
  ok: boolean;
  problems: string[];
} {
  const problems: string[] = [];
  if (!backup || backup.schema !== BACKUP_SCHEMA) {
    problems.push("Unrecognised backup schema.");
    return { ok: false, problems };
  }
  let total = 0;
  for (const [name, rows] of Object.entries(backup.stores)) {
    if (!Array.isArray(rows)) {
      problems.push(`Store "${name}" is not an array.`);
      continue;
    }
    const recorded = backup.counts.stores[name];
    if (recorded !== rows.length) {
      problems.push(`Store "${name}" count mismatch: recorded ${recorded}, actual ${rows.length}.`);
    }
    total += rows.length;
  }
  if (total !== backup.counts.storesTotal) {
    problems.push(`Total row count mismatch: recorded ${backup.counts.storesTotal}, actual ${total}.`);
  }
  if (Object.keys(backup.local).length !== backup.counts.local) {
    problems.push("localStorage key count mismatch.");
  }
  return { ok: problems.length === 0, problems };
}

/**
 * Prove the backup is restorable WITHOUT touching real data: write every row
 * into a throwaway temp database, re-read the counts, compare to the backup,
 * then delete the temp database. `makeTempDb` builds a Dexie instance whose
 * stores all use `id` as the primary key (sufficient for round-trip counts).
 */
export async function verifyRestorable(
  backup: AcademyBackup,
  makeTempDb: (storeNames: string[]) => Dexie,
): Promise<{ ok: boolean; perStore: Record<string, { expected: number; actual: number }>; problems: string[] }> {
  const storeNames = Object.keys(backup.stores);
  const temp = makeTempDb(storeNames);
  const perStore: Record<string, { expected: number; actual: number }> = {};
  const problems: string[] = [];
  try {
    await temp.open();
    for (const name of storeNames) {
      const rows = backup.stores[name] as unknown[];
      if (rows.length > 0) await temp.table(name).bulkPut(rows);
      const actual = await temp.table(name).count();
      perStore[name] = { expected: rows.length, actual };
      if (actual !== rows.length) {
        problems.push(`Restore check for "${name}": expected ${rows.length}, got ${actual}.`);
      }
    }
  } finally {
    temp.close();
    await temp.delete(); // remove the throwaway db; real data is untouched
  }
  return { ok: problems.length === 0, perStore, problems };
}

/**
 * RESTORE — the only writer. Additive `bulkPut` by primary key (recovery
 * semantics). Invoked only by an explicit, user-confirmed action; never run
 * automatically. Returns how many rows/keys were written.
 */
export async function restoreBackup(
  database: Dexie,
  backup: AcademyBackup,
  applyLocal: (key: string, value: string) => void,
): Promise<{ storesWritten: Record<string, number>; localWritten: number }> {
  const shape = verifyBackupShape(backup);
  if (!shape.ok) {
    throw new Error(`Refusing to restore an invalid backup: ${shape.problems.join(" ")}`);
  }
  const storesWritten: Record<string, number> = {};
  const available = new Set(database.tables.map((t) => t.name));
  for (const [name, rows] of Object.entries(backup.stores)) {
    if (!available.has(name)) continue; // skip stores this app version lacks
    const arr = rows as unknown[];
    if (arr.length > 0) await database.table(name).bulkPut(arr);
    storesWritten[name] = arr.length;
  }
  let localWritten = 0;
  for (const [key, value] of Object.entries(backup.local)) {
    applyLocal(key, value);
    localWritten += 1;
  }
  return { storesWritten, localWritten };
}
