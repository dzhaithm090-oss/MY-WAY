/**
 * Dental Academy repository — CRUD for the single generic `dentalItems` store.
 * Every write goes through the sync outbox as `dentalItem`, so a lesson, video,
 * note, case, file or image added on one device appears on the other. Files are
 * stored inline as data URLs (same approach as fitness photos / German
 * materials), kept in the item's `files` array so add/replace/delete are just
 * array edits saved atomically with the item.
 */
import { db } from "@/lib/db/database";
import { enqueueMutation } from "@/lib/db/outbox";
import { newId, nowIso } from "@/lib/db/ids";
import { localProfileId } from "@/lib/db/profile";
import type { DentalCategory, DentalFile, DentalItem, DentalSection } from "@/lib/db/types";

/** Accepted attachment types: images + PDF + Word + PowerPoint. */
export const ALLOWED_FILE_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
] as const;

export const IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp", "image/gif"] as const;

/** Accepted video types (uploaded clips for cases, lessons, the video academy…). */
export const VIDEO_TYPES = ["video/mp4", "video/webm", "video/quicktime", "video/ogg"] as const;

export const isImageType = (mime: string) => mime.startsWith("image/");
export const isVideoType = (mime: string) => mime.startsWith("video/");

/** Max actual file size (not base64 length): images/documents ~10 MB. */
export const MAX_FILE_BYTES = 10 * 1024 * 1024;
/** Videos are stored inline (base64) and synced, so keep clips short: ~25 MB. */
export const MAX_VIDEO_BYTES = 25 * 1024 * 1024;

export class FileTooLargeError extends Error {
  constructor() {
    super("dental-file-too-large");
    this.name = "FileTooLargeError";
  }
}
export class FileTypeError extends Error {
  constructor() {
    super("dental-file-unsupported-type");
    this.name = "FileTypeError";
  }
}

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error ?? new Error("read-failed"));
    reader.readAsDataURL(file);
  });
}

/**
 * Validate and read one picked file into a storable `DentalFile`. Pass
 * `imagesOnly` for libraries that accept pictures only (gallery, radiology).
 */
export async function readDentalFile(file: File, imagesOnly = false): Promise<DentalFile> {
  // Images-only libraries (gallery, radiology) take pictures; every other
  // section also accepts video clips and documents.
  const allowed: readonly string[] = imagesOnly
    ? IMAGE_TYPES
    : [...ALLOWED_FILE_TYPES, ...VIDEO_TYPES];
  if (!allowed.includes(file.type)) throw new FileTypeError();
  // Guard against the real byte size (not the inflated base64 length) so that
  // ordinary phone photos are not wrongly rejected; videos get a larger cap.
  const limit = isVideoType(file.type) ? MAX_VIDEO_BYTES : MAX_FILE_BYTES;
  if (file.size > limit) throw new FileTooLargeError();
  const dataUrl = await readAsDataUrl(file);
  return { id: newId(), name: file.name, mimeType: file.type, dataUrl, size: file.size };
}

export interface DentalItemInput {
  section: DentalSection;
  title: string;
  category?: DentalCategory;
  fields?: Record<string, string>;
  files?: DentalFile[];
  links?: string[];
  favorite?: boolean;
  profileId?: string;
}

/** Create one item in a library. */
export async function addItem(input: DentalItemInput): Promise<DentalItem> {
  const now = nowIso();
  const record: DentalItem = {
    id: newId(),
    profileId: input.profileId ?? localProfileId(),
    section: input.section,
    title: input.title.trim(),
    category: input.category,
    fields: input.fields ?? {},
    files: input.files ?? [],
    links: (input.links ?? []).map((l) => l.trim()).filter(Boolean),
    favorite: input.favorite ?? false,
    createdAt: now,
    updatedAt: now,
  };
  await db.dentalItems.put(record);
  await enqueueMutation("dentalItem", record.id, "create", record);
  return record;
}

export type DentalItemPatch = Partial<
  Pick<DentalItem, "title" | "category" | "fields" | "files" | "links" | "favorite">
>;

/** Update an item's editable fields (title, category, text fields, files, links…). */
export async function updateItem(id: string, patch: DentalItemPatch): Promise<void> {
  const existing = await db.dentalItems.get(id);
  if (!existing) return;
  const record: DentalItem = {
    ...existing,
    ...patch,
    title: (patch.title ?? existing.title).trim(),
    links: (patch.links ?? existing.links).map((l) => l.trim()).filter(Boolean),
    updatedAt: nowIso(),
  };
  await db.dentalItems.put(record);
  await enqueueMutation("dentalItem", id, "update", record);
}

/** Toggle an item's favorite flag. */
export async function toggleFavorite(id: string): Promise<void> {
  const existing = await db.dentalItems.get(id);
  if (!existing) return;
  await updateItem(id, { favorite: !existing.favorite });
}

/** Mark an item as just opened (powers "Continue learning"). */
export async function touchItem(id: string): Promise<void> {
  const existing = await db.dentalItems.get(id);
  if (!existing) return;
  const record: DentalItem = { ...existing, openedAt: nowIso() };
  await db.dentalItems.put(record);
  await enqueueMutation("dentalItem", id, "update", record);
}

/** Delete one item (and its inline files) everywhere. */
export async function deleteItem(id: string): Promise<void> {
  await db.dentalItems.delete(id);
  await enqueueMutation("dentalItem", id, "delete", { id });
}

/* ------------------------------- Queries -------------------------------- */

const byUpdatedDesc = (a: DentalItem, b: DentalItem) => b.updatedAt.localeCompare(a.updatedAt);

/** All items of one library for the current profile, newest-edited first. */
export async function listItems(section: DentalSection, profileId = localProfileId()): Promise<DentalItem[]> {
  const rows = await db.dentalItems.where("[profileId+section]").equals([profileId, section]).toArray();
  return rows.sort(byUpdatedDesc);
}

/** All favorites across every library. */
export async function listFavorites(profileId = localProfileId()): Promise<DentalItem[]> {
  const rows = await db.dentalItems.where("profileId").equals(profileId).toArray();
  return rows.filter((r) => r.favorite).sort(byUpdatedDesc);
}

/** Free-text search across title, specialty, text fields and links. */
export async function searchItems(query: string, profileId = localProfileId()): Promise<DentalItem[]> {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const rows = await db.dentalItems.where("profileId").equals(profileId).toArray();
  return rows
    .filter((r) => {
      const hay = [r.title, r.category ?? "", ...Object.values(r.fields), ...r.links].join(" ").toLowerCase();
      return hay.includes(q);
    })
    .sort(byUpdatedDesc);
}

/** The most recently created items, across libraries. */
export async function recentItems(limit = 8, profileId = localProfileId()): Promise<DentalItem[]> {
  const rows = await db.dentalItems.where("profileId").equals(profileId).toArray();
  return rows.sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, limit);
}

/** The most recently opened items, across libraries (for "Continue learning"). */
export async function continueItems(limit = 4, profileId = localProfileId()): Promise<DentalItem[]> {
  const rows = await db.dentalItems.where("profileId").equals(profileId).toArray();
  return rows
    .filter((r) => !!r.openedAt)
    .sort((a, b) => (b.openedAt ?? "").localeCompare(a.openedAt ?? ""))
    .slice(0, limit);
}

/** Item counts per library, for the home cards. */
export async function countsBySection(profileId = localProfileId()): Promise<Record<string, number>> {
  const rows = await db.dentalItems.where("profileId").equals(profileId).toArray();
  const counts: Record<string, number> = {};
  let favorites = 0;
  for (const r of rows) {
    counts[r.section] = (counts[r.section] ?? 0) + 1;
    if (r.favorite) favorites += 1;
  }
  counts.favorites = favorites;
  return counts;
}
