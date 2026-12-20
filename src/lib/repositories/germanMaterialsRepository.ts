/**
 * D4 — "Meine Lernmaterialien" repository: personal learning images attached
 * to a single lesson, stored locally (IndexedDB) as data URLs.
 *
 * Isolation guarantees (so images are never lost or shown under the wrong
 * lesson): every record carries both `lessonId` and `profileId`, and every
 * read filters by the compound [lessonId+profileId] index. Writes go through
 * the sync outbox as `germanMaterial`, so the data is portable and ready to
 * bind to the authenticated user in S2 (via `profileId`).
 */

import { db } from "@/lib/db/database";
import { enqueueMutation } from "@/lib/db/outbox";
import { newId, nowIso } from "@/lib/db/ids";
import { localProfileId } from "@/lib/db/profile";
import type { GermanLessonMaterial, GermanMaterialKind } from "@/lib/db/types";

/** Accepted image MIME types. */
export const ALLOWED_IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp", "image/gif"] as const;

/** Max stored size per image (data URL length ≈ bytes), ~6 MB. */
export const MAX_MATERIAL_BYTES = 6 * 1024 * 1024;

export class MaterialTooLargeError extends Error {
  constructor() {
    super("material-too-large");
    this.name = "MaterialTooLargeError";
  }
}
export class MaterialTypeError extends Error {
  constructor() {
    super("material-unsupported-type");
    this.name = "MaterialTypeError";
  }
}

export interface AddMaterialInput {
  lessonId: string;
  dataUrl: string;
  mimeType: string;
  kind?: GermanMaterialKind;
  caption?: string;
  fileName?: string;
  /** Defaults to the current local profile id. */
  profileId?: string;
}

/** Attach one image to a lesson. Validates type and size; throws otherwise. */
export async function addMaterial(input: AddMaterialInput): Promise<GermanLessonMaterial> {
  if (!(ALLOWED_IMAGE_TYPES as readonly string[]).includes(input.mimeType)) {
    throw new MaterialTypeError();
  }
  if (input.dataUrl.length > MAX_MATERIAL_BYTES) {
    throw new MaterialTooLargeError();
  }
  const now = nowIso();
  const record: GermanLessonMaterial = {
    id: newId(),
    lessonId: input.lessonId,
    profileId: input.profileId ?? localProfileId(),
    kind: input.kind ?? "other",
    dataUrl: input.dataUrl,
    mimeType: input.mimeType,
    caption: input.caption?.trim() || undefined,
    fileName: input.fileName,
    createdAt: now,
    updatedAt: now,
  };
  await db.germanLessonMaterials.put(record);
  await enqueueMutation("germanMaterial", record.id, "create", record);
  return record;
}

/** Update a material's caption. */
export async function updateMaterialCaption(id: string, caption: string): Promise<void> {
  const existing = await db.germanLessonMaterials.get(id);
  if (!existing) return;
  const record: GermanLessonMaterial = {
    ...existing,
    caption: caption.trim() || undefined,
    updatedAt: nowIso(),
  };
  await db.germanLessonMaterials.put(record);
  await enqueueMutation("germanMaterial", id, "update", record);
}

export interface ReplaceMaterialInput {
  dataUrl: string;
  mimeType: string;
  fileName?: string;
}

/**
 * Replace one image's file in place, keeping its id, lesson, profile, kind and
 * caption. Validates the new file, then goes through the sync outbox as an
 * `update`, so a corrected image replaces the wrong one on every device.
 */
export async function replaceMaterialImage(id: string, input: ReplaceMaterialInput): Promise<void> {
  if (!(ALLOWED_IMAGE_TYPES as readonly string[]).includes(input.mimeType)) {
    throw new MaterialTypeError();
  }
  if (input.dataUrl.length > MAX_MATERIAL_BYTES) {
    throw new MaterialTooLargeError();
  }
  const existing = await db.germanLessonMaterials.get(id);
  if (!existing) return;
  const record: GermanLessonMaterial = {
    ...existing,
    dataUrl: input.dataUrl,
    mimeType: input.mimeType,
    fileName: input.fileName ?? existing.fileName,
    updatedAt: nowIso(),
  };
  await db.germanLessonMaterials.put(record);
  await enqueueMutation("germanMaterial", id, "update", record);
}

/** Remove one image. */
export async function deleteMaterial(id: string): Promise<void> {
  await db.germanLessonMaterials.delete(id);
  await enqueueMutation("germanMaterial", id, "delete", { id });
}

/**
 * All images for one lesson belonging to the given profile (defaults to the
 * current local profile), newest first. The compound-index equality keeps the
 * gallery strictly scoped — another lesson's or profile's images never leak in.
 */
export async function listMaterials(
  lessonId: string,
  profileId: string = localProfileId(),
): Promise<GermanLessonMaterial[]> {
  const rows = await db.germanLessonMaterials
    .where("[lessonId+profileId]")
    .equals([lessonId, profileId])
    .toArray();
  // Newest first, deterministic regardless of storage iteration order.
  return rows.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

/** Count images for one lesson/profile (for badges). */
export async function countMaterials(
  lessonId: string,
  profileId: string = localProfileId(),
): Promise<number> {
  return db.germanLessonMaterials.where("[lessonId+profileId]").equals([lessonId, profileId]).count();
}
