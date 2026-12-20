import { describe, it, expect, beforeEach } from "vitest";
import { db } from "@/lib/db/database";
import {
  completeLesson,
  uncompleteLesson,
  listLessonProgress,
  reviewVocab,
  listVocabProgress,
  listDueVocabIds,
} from "./germanRepository";
import { listEvents } from "@/lib/db/events";
import { toDateKey } from "@/lib/dates";
import { LESSONS, allVocab } from "@/lib/german/content";

const LESSON_ID = LESSONS[0].id;
const VOCAB_ID = allVocab()[0].id;
const TODAY = toDateKey(new Date());

beforeEach(async () => {
  await db.germanLessonProgress.clear();
  await db.germanVocabProgress.clear();
  await db.outbox.clear();
  await db.events.clear();
});

describe("germanRepository — lessons", () => {
  it("completes a lesson with an outbox entry and a History event", async () => {
    await completeLesson(LESSON_ID);

    const progress = await listLessonProgress();
    expect(progress).toHaveLength(1);
    expect(progress[0]).toMatchObject({ id: LESSON_ID, completed: 1 });
    expect(progress[0].completedAt).toBeTruthy();

    expect(await db.outbox.where("entityId").equals(LESSON_ID).count()).toBe(1);

    const events = await listEvents("german");
    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject({
      module: "german",
      type: "german.lessonCompleted",
      entityId: LESSON_ID,
    });
  });

  it("is idempotent and can be undone", async () => {
    await completeLesson(LESSON_ID);
    await completeLesson(LESSON_ID);
    expect(await listLessonProgress()).toHaveLength(1); // put() keeps one row

    await uncompleteLesson(LESSON_ID);
    const progress = await listLessonProgress();
    expect(progress[0].completed).toBe(0);
    expect(progress[0].completedAt).toBeUndefined();
  });
});

describe("germanRepository — vocabulary SRS", () => {
  it("promotes a card and schedules a future due date on a correct answer", async () => {
    const r = await reviewVocab(VOCAB_ID, true);
    expect(r.box).toBe(2);
    expect(r.reps).toBe(1);
    expect(r.lapses).toBe(0);
    expect(r.due > TODAY).toBe(true); // scheduled ahead
    expect(await listVocabProgress()).toHaveLength(1);
  });

  it("resets the box and records a lapse on a wrong answer", async () => {
    await reviewVocab(VOCAB_ID, true); // box 2
    const r = await reviewVocab(VOCAB_ID, false); // back to box 1
    expect(r.box).toBe(1);
    expect(r.reps).toBe(2);
    expect(r.lapses).toBe(1);
  });

  it("lists only cards that are due", async () => {
    await reviewVocab(VOCAB_ID, true); // due in the future
    expect(await listDueVocabIds(TODAY)).toHaveLength(0);
    // a card far in the past is due
    expect(await listDueVocabIds("2999-01-01")).toContain(VOCAB_ID);
  });
});
