// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { render, screen, cleanup, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactElement } from "react";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { TodayTasks } from "./TodayTasks";
import { db } from "@/lib/db/database";
import { toDateKey } from "@/lib/datetime";

/**
 * UI ↔ real data flow, driven headlessly through the component (no browser).
 * Renders the dashboard Tasks widget against the real Dexie repository backed
 * by an in-memory IndexedDB, exercising the exact user interactions.
 */

function renderWithProviders(ui: ReactElement) {
  return render(<LanguageProvider>{ui}</LanguageProvider>);
}

function seedTask(title: string, done = false) {
  const today = toDateKey(new Date());
  const now = new Date().toISOString();
  return db.tasks.add({
    id: `seed-${title}`,
    title,
    done,
    category: "general",
    date: today,
    order: 0,
    createdAt: now,
    updatedAt: now,
  });
}

beforeEach(async () => {
  await db.tasks.clear();
  await db.outbox.clear();
});

afterEach(() => cleanup());

describe("TodayTasks (UI ↔ IndexedDB)", () => {
  it("adds a task via quick-add and persists it to the database", async () => {
    const user = userEvent.setup();
    renderWithProviders(<TodayTasks />);

    const input = await screen.findByPlaceholderText(/أضف مهمة لليوم/);
    await user.type(input, "اختبار المهمة");
    await user.click(screen.getByRole("button", { name: "إضافة" }));

    // Appears in the UI (reactive live query)...
    expect(await screen.findByText("اختبار المهمة")).toBeTruthy();

    // ...and is actually stored for today, with an outbox entry recorded.
    const today = toDateKey(new Date());
    const stored = await db.tasks.where("date").equals(today).toArray();
    expect(stored.map((t) => t.title)).toContain("اختبار المهمة");
    expect(await db.outbox.count()).toBeGreaterThan(0);
  });

  it("shows a previously saved task on a fresh mount (simulated reload)", async () => {
    await seedTask("مهمة محفوظة");
    renderWithProviders(<TodayTasks />);
    expect(await screen.findByText("مهمة محفوظة")).toBeTruthy();
  });

  it("toggles completion from the UI and writes it back to the database", async () => {
    const user = userEvent.setup();
    await seedTask("مهمة قيد التنفيذ");
    renderWithProviders(<TodayTasks />);

    await screen.findByText("مهمة قيد التنفيذ");

    // The checkbox is the button carrying aria-pressed.
    const checkbox = screen
      .getAllByRole("button")
      .find((b) => b.getAttribute("aria-pressed") !== null);
    expect(checkbox).toBeTruthy();
    await user.click(checkbox!);

    await waitFor(async () => {
      const stored = await db.tasks.get("seed-مهمة قيد التنفيذ");
      expect(stored?.done).toBe(true);
    });
  });
});
