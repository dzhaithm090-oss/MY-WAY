import { describe, it, expect, beforeEach } from "vitest";
import { db } from "@/lib/db/database";
import {
  addMaterial,
  deleteMaterial,
  replaceMaterialImage,
  updateMaterialCaption,
  listMaterials,
  countMaterials,
  MaterialTooLargeError,
  MaterialTypeError,
  MAX_MATERIAL_BYTES,
} from "./germanMaterialsRepository";

const PNG = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAAAAAA="; // tiny stub
const JPG = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBD"; // tiny stub
const P = "profile-A";

beforeEach(async () => {
  await db.germanLessonMaterials.clear();
  await db.outbox.clear();
});

describe("germanMaterialsRepository", () => {
  it("adds an image bound to the lesson + profile, with an outbox entry", async () => {
    const rec = await addMaterial({
      lessonId: "momente-a2-1-l01",
      dataUrl: PNG,
      mimeType: "image/png",
      kind: "handwritten",
      caption: "  my summary  ",
      profileId: P,
    });
    expect(rec).toMatchObject({
      lessonId: "momente-a2-1-l01",
      profileId: P,
      kind: "handwritten",
      mimeType: "image/png",
      caption: "my summary", // trimmed
    });
    expect(rec.id).toBeTruthy();
    expect(await db.outbox.count()).toBe(1);
    const out = (await db.outbox.toArray())[0];
    expect(out.entity).toBe("germanMaterial");
    expect(out.op).toBe("create");
  });

  it("stores several images for one lesson and lists them newest-first", async () => {
    await addMaterial({ lessonId: "l1", dataUrl: PNG, mimeType: "image/png", caption: "one", profileId: P });
    await new Promise((r) => setTimeout(r, 2));
    await addMaterial({ lessonId: "l1", dataUrl: PNG, mimeType: "image/png", caption: "two", profileId: P });
    await new Promise((r) => setTimeout(r, 2));
    await addMaterial({ lessonId: "l1", dataUrl: PNG, mimeType: "image/png", caption: "three", profileId: P });

    const list = await listMaterials("l1", P);
    expect(list).toHaveLength(3);
    expect(list.map((m) => m.caption)).toEqual(["three", "two", "one"]); // newest first
    expect(await countMaterials("l1", P)).toBe(3);
  });

  it("keeps each lesson's gallery isolated (no wrong-lesson leakage)", async () => {
    await addMaterial({ lessonId: "lessonA", dataUrl: PNG, mimeType: "image/png", profileId: P });
    await addMaterial({ lessonId: "lessonB", dataUrl: PNG, mimeType: "image/png", profileId: P });
    await addMaterial({ lessonId: "lessonB", dataUrl: PNG, mimeType: "image/png", profileId: P });

    expect(await listMaterials("lessonA", P)).toHaveLength(1);
    expect(await listMaterials("lessonB", P)).toHaveLength(2);
    expect((await listMaterials("lessonA", P)).every((m) => m.lessonId === "lessonA")).toBe(true);
  });

  it("isolates galleries by profile (ready for S2 user binding)", async () => {
    await addMaterial({ lessonId: "l1", dataUrl: PNG, mimeType: "image/png", profileId: "profile-A" });
    await addMaterial({ lessonId: "l1", dataUrl: PNG, mimeType: "image/png", profileId: "profile-B" });

    expect(await listMaterials("l1", "profile-A")).toHaveLength(1);
    expect(await listMaterials("l1", "profile-B")).toHaveLength(1);
  });

  it("persists across a fresh read (survives reload)", async () => {
    const rec = await addMaterial({ lessonId: "l1", dataUrl: PNG, mimeType: "image/png", profileId: P });
    // Re-read directly from the store, simulating a reload reading IndexedDB.
    const again = await db.germanLessonMaterials.get(rec.id);
    expect(again?.dataUrl).toBe(PNG);
    expect(again?.lessonId).toBe("l1");
  });

  it("deletes one image without touching the rest, and enqueues a delete", async () => {
    const a = await addMaterial({ lessonId: "l1", dataUrl: PNG, mimeType: "image/png", profileId: P });
    await addMaterial({ lessonId: "l1", dataUrl: PNG, mimeType: "image/png", profileId: P });
    await db.outbox.clear();

    await deleteMaterial(a.id);
    const list = await listMaterials("l1", P);
    expect(list).toHaveLength(1);
    expect(list.find((m) => m.id === a.id)).toBeUndefined();
    const out = (await db.outbox.toArray())[0];
    expect(out.entity).toBe("germanMaterial");
    expect(out.op).toBe("delete");
  });

  it("replaces an image in place, keeping id/caption/kind and enqueuing an update", async () => {
    const rec = await addMaterial({
      lessonId: "l1",
      dataUrl: PNG,
      mimeType: "image/png",
      kind: "bookPage",
      caption: "keep me",
      profileId: P,
    });
    await db.outbox.clear();

    await replaceMaterialImage(rec.id, { dataUrl: JPG, mimeType: "image/jpeg", fileName: "fixed.jpg" });

    const after = await db.germanLessonMaterials.get(rec.id);
    expect(after?.id).toBe(rec.id); // same record, not a new one
    expect(after?.dataUrl).toBe(JPG); // new image
    expect(after?.mimeType).toBe("image/jpeg");
    expect(after?.caption).toBe("keep me"); // preserved
    expect(after?.kind).toBe("bookPage"); // preserved
    expect(await countMaterials("l1", P)).toBe(1); // no duplicate created

    const out = (await db.outbox.toArray())[0];
    expect(out.entity).toBe("germanMaterial");
    expect(out.op).toBe("update");
  });

  it("rejects a replacement of an unsupported type and leaves the image intact", async () => {
    const rec = await addMaterial({ lessonId: "l1", dataUrl: PNG, mimeType: "image/png", profileId: P });
    await expect(
      replaceMaterialImage(rec.id, { dataUrl: "data:application/pdf;base64,AAAA", mimeType: "application/pdf" }),
    ).rejects.toBeInstanceOf(MaterialTypeError);
    expect((await db.germanLessonMaterials.get(rec.id))?.dataUrl).toBe(PNG); // unchanged
  });

  it("updates a caption", async () => {
    const rec = await addMaterial({ lessonId: "l1", dataUrl: PNG, mimeType: "image/png", profileId: P });
    await updateMaterialCaption(rec.id, "renamed");
    expect((await db.germanLessonMaterials.get(rec.id))?.caption).toBe("renamed");
  });

  it("rejects non-image types", async () => {
    await expect(
      addMaterial({ lessonId: "l1", dataUrl: "data:application/pdf;base64,AAAA", mimeType: "application/pdf", profileId: P }),
    ).rejects.toBeInstanceOf(MaterialTypeError);
    expect(await countMaterials("l1", P)).toBe(0);
  });

  it("rejects images over the size cap", async () => {
    const huge = "data:image/png;base64," + "A".repeat(MAX_MATERIAL_BYTES + 1);
    await expect(
      addMaterial({ lessonId: "l1", dataUrl: huge, mimeType: "image/png", profileId: P }),
    ).rejects.toBeInstanceOf(MaterialTooLargeError);
    expect(await countMaterials("l1", P)).toBe(0);
  });
});
