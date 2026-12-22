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
