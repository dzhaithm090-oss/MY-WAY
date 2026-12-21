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
});
