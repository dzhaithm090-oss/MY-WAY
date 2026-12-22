// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TrainingRunner } from "./TrainingRunner";
import { LABELS } from "./labels";
import type { RecallCard } from "@/lib/learning";

afterEach(cleanup);

const labels = LABELS.fr;

const mcq: RecallCard = {
  id: "dental:mcq:q1",
  domain: "dental",
  kind: "mcq",
  group: "endo",
  prompt: "Diagnostic ?",
  answer: "Pulpite",
  choices: [
    { text: "Pulpite", correct: true, explain: "Signes typiques." },
    { text: "Nécrose", correct: false, explain: "Pas de réponse au froid." },
  ],
};

describe("TrainingRunner (real interaction loop)", () => {
  it("grades an MCQ via the injected record callback and completes the session", async () => {
    const user = userEvent.setup();
    const record = vi.fn().mockResolvedValue({ correct: true });
    const onComplete = vi.fn();
    render(<TrainingRunner cards={[mcq]} labels={labels} record={record} onComplete={onComplete} />);

    await user.click(screen.getByText("Pulpite"));
    expect(record).toHaveBeenCalledWith(mcq, "Pulpite");
    expect(await screen.findByText(labels.correct)).toBeTruthy();

    await user.click(screen.getByText(labels.finish));
    expect(onComplete).toHaveBeenCalledWith(1, 1);
  });

  it("skips a question without recording it and without counting it as right or wrong", async () => {
    const user = userEvent.setup();
    const record = vi.fn().mockResolvedValue({ correct: true });
    const onComplete = vi.fn();
    const c1: RecallCard = { ...mcq, id: "q1", prompt: "Q1 ?" };
    const c2: RecallCard = {
      ...mcq,
      id: "q2",
      prompt: "Q2 ?",
      answer: "Bonne",
      choices: [
        { text: "Bonne", correct: true, explain: "" },
        { text: "Mauvaise", correct: false, explain: "" },
      ],
    };
    render(<TrainingRunner cards={[c1, c2]} labels={labels} record={record} onComplete={onComplete} />);

    // Skip the first question (no answer selected).
    await user.click(screen.getByRole("button", { name: labels.skip }));
    // Answer the second (and last) one, then finish.
    await user.click(screen.getByText("Bonne"));
    await user.click(screen.getByText(labels.finish));

    // Only the answered question was recorded; the skipped one is excluded from
    // the denominator (score 1 over 1 answered, not over 2 shown).
    expect(record).toHaveBeenCalledTimes(1);
    expect(record).toHaveBeenCalledWith(c2, "Bonne");
    expect(onComplete).toHaveBeenCalledWith(1, 1);
  });

  it("shows the empty state when there are no cards", () => {
    render(<TrainingRunner cards={[]} labels={labels} record={vi.fn()} onComplete={vi.fn()} />);
    expect(screen.getByText(labels.noCards)).toBeTruthy();
  });

  it("keeps progress and the chosen option when the card is re-localised (language switch)", async () => {
    const user = userEvent.setup();
    const record = vi.fn().mockResolvedValue({ correct: true });
    const onComplete = vi.fn();
    // Same card (same id + option order), rendered with a different language.
    const mcqAr: RecallCard = {
      ...mcq,
      prompt: "التشخيص؟",
      answer: "التهاب اللب",
      choices: [
        { text: "التهاب اللب", correct: true, explain: "علامات نموذجية." },
        { text: "نخر", correct: false, explain: "لا استجابة للبرد." },
      ],
    };
    const { rerender } = render(
      <TrainingRunner cards={[mcq]} labels={labels} record={record} onComplete={onComplete} />,
    );

    await user.click(screen.getByText("Pulpite"));
    expect(await screen.findByText(labels.correct)).toBeTruthy();

    // Switching explanation language re-localises the SAME card in place.
    rerender(<TrainingRunner cards={[mcqAr]} labels={labels} record={record} onComplete={onComplete} />);

    // No restart: still showing the answered state (Finish on the single card),
    // the question is re-localised, and it was NOT re-graded.
    expect(screen.getByText("التشخيص؟")).toBeTruthy();
    expect(screen.getByText(labels.correct)).toBeTruthy();
    expect(screen.getByText(labels.finish)).toBeTruthy();
    expect(record).toHaveBeenCalledTimes(1);
  });
});
