import { describe, it, expect, beforeEach } from "vitest";
import { db } from "@/lib/db/database";
import {
  addItem,
  updateItem,
  deleteItem,
  toggleFavorite,
  touchItem,
  listItems,
  listFavorites,
  searchItems,
  recentItems,
  continueItems,
  countsBySection,
} from "./dentalRepository";
import type { DentalFile } from "@/lib/db/types";

const P = "profile-A";
const img: DentalFile = {
  id: "f1",
  name: "x.png",
  mimeType: "image/png",
  dataUrl: "data:image/png;base64,AAAA",
  size: 4,
};

beforeEach(async () => {
  await db.dentalItems.clear();
  await db.outbox.clear();
});

describe("dentalRepository", () => {
  it("adds an item scoped to section + profile, with a create outbox entry", async () => {
    const rec = await addItem({
      section: "lessons",
      title: "  Caries ",
      category: "dentisterie-conservatrice",
      fields: { description: "intro" },
      files: [img],
      links: ["https://a.test"],
      profileId: P,
    });
    expect(rec).toMatchObject({ section: "lessons", title: "Caries", profileId: P, favorite: false });
    expect(rec.files).toHaveLength(1);
    const out = (await db.outbox.toArray())[0];
    expect(out.entity).toBe("dentalItem");
    expect(out.op).toBe("create");
  });

  it("lists items by section, newest-edited first, isolated per section", async () => {
    await addItem({ section: "lessons", title: "A", profileId: P });
    await new Promise((r) => setTimeout(r, 2));
    await addItem({ section: "lessons", title: "B", profileId: P });
    await addItem({ section: "videos", title: "V", profileId: P });

    const lessons = await listItems("lessons", P);
    expect(lessons.map((i) => i.title)).toEqual(["B", "A"]);
    expect(await listItems("videos", P)).toHaveLength(1);
  });

  it("toggles favorite and lists favorites across sections", async () => {
    const a = await addItem({ section: "lessons", title: "A", profileId: P });
    await addItem({ section: "videos", title: "V", profileId: P });
    await toggleFavorite(a.id);
    const favs = await listFavorites(P);
    expect(favs).toHaveLength(1);
    expect(favs[0].id).toBe(a.id);
  });

  it("searches across title and text fields", async () => {
    await addItem({ section: "notes", title: "Endo basics", profileId: P });
    await addItem({ section: "materials", title: "Composite", fields: { properties: "esthétique et résistant" }, profileId: P });
    expect((await searchItems("endo", P)).map((i) => i.title)).toEqual(["Endo basics"]);
    expect((await searchItems("résistant", P)).map((i) => i.title)).toEqual(["Composite"]);
    expect(await searchItems("", P)).toEqual([]);
  });

  it("updates fields/files and enqueues an update", async () => {
    const a = await addItem({ section: "cases", title: "Case 1", profileId: P });
    await db.outbox.clear();
    await updateItem(a.id, { title: "Case 1 (fixed)", files: [img], fields: { diagnosis: "pulpitis" } });
    const after = await db.dentalItems.get(a.id);
    expect(after?.title).toBe("Case 1 (fixed)");
    expect(after?.files).toHaveLength(1);
    expect(after?.fields.diagnosis).toBe("pulpitis");
    expect((await db.outbox.toArray())[0].op).toBe("update");
  });

  it("deletes an item and enqueues a delete", async () => {
    const a = await addItem({ section: "lessons", title: "A", profileId: P });
    await db.outbox.clear();
    await deleteItem(a.id);
    expect(await db.dentalItems.get(a.id)).toBeUndefined();
    expect((await db.outbox.toArray())[0].op).toBe("delete");
  });

  it("tracks recently opened for continue-learning", async () => {
    const a = await addItem({ section: "lessons", title: "A", profileId: P });
    const b = await addItem({ section: "videos", title: "B", profileId: P });
    await touchItem(a.id);
    await new Promise((r) => setTimeout(r, 2));
    await touchItem(b.id);
    const cont = await continueItems(5, P);
    expect(cont.map((i) => i.id)).toEqual([b.id, a.id]);
  });

  it("counts items per section plus favorites", async () => {
    const a = await addItem({ section: "lessons", title: "A", profileId: P });
    await addItem({ section: "lessons", title: "B", profileId: P });
    await addItem({ section: "videos", title: "V", profileId: P });
    await toggleFavorite(a.id);
    const counts = await countsBySection(P);
    expect(counts.lessons).toBe(2);
    expect(counts.videos).toBe(1);
    expect(counts.favorites).toBe(1);
  });

  it("recentItems returns newest-created first", async () => {
    await addItem({ section: "lessons", title: "old", profileId: P });
    await new Promise((r) => setTimeout(r, 2));
    await addItem({ section: "lessons", title: "new", profileId: P });
    expect((await recentItems(5, P)).map((i) => i.title)).toEqual(["new", "old"]);
  });
});
