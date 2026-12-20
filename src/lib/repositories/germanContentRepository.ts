import { db } from "@/lib/db/database";
import { enqueueMutation } from "@/lib/db/outbox";
import { nowIso } from "@/lib/db/ids";
import {
  parseContentPack,
  type ContentPack,
  type ImportedLessonRecord,
  type ValidationResult,
} from "@/lib/german/importSchema";

/** Result of an import attempt (validation errors surfaced to the UI). */
export interface ImportResult {
  ok: boolean;
  errors: string[];
  imported: number;
}

/** Persist a validated content pack locally (offline-first) + queue for sync. */
export async function importContentPack(pack: ContentPack): Promise<number> {
  const now = nowIso();
  const records: ImportedLessonRecord[] = pack.lessons.map((l) => ({ ...l, updatedAt: now }));
  await db.germanImportedLessons.bulkPut(records);
  for (const r of records) {
    await enqueueMutation("germanContent", r.id, "update", r);
  }
  return records.length;
}

/** Validate raw JSON text, then import. Nothing is written if validation fails. */
export async function importFromText(text: string): Promise<ImportResult> {
  const result: ValidationResult = parseContentPack(text);
  if (!result.ok || !result.pack) {
    return { ok: false, errors: result.errors, imported: 0 };
  }
  const imported = await importContentPack(result.pack);
  return { ok: true, errors: [], imported };
}

export function listImportedLessons(): Promise<ImportedLessonRecord[]> {
  return db.germanImportedLessons.toArray();
}

export async function deleteImportedLesson(id: string): Promise<void> {
  await db.germanImportedLessons.delete(id);
  await enqueueMutation("germanContent", id, "delete", { id });
}

export async function clearImportedLessons(): Promise<void> {
  const all = await db.germanImportedLessons.toArray();
  await db.germanImportedLessons.clear();
  for (const r of all) await enqueueMutation("germanContent", r.id, "delete", { id: r.id });
}
