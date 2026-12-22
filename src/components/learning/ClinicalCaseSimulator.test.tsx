// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ClinicalCaseSimulator } from "./ClinicalCaseSimulator";
import { LABELS } from "./labels";
import type { ClinicalCaseView } from "@/lib/learning";

afterEach(cleanup);
const labels = LABELS.fr;

const cases: ClinicalCaseView[] = [
  {
    id: "case-x",
    group: "endodontie",
    difficulty: "easy",
    title: "Douleur molaire",
    presentation: [{ heading: "Motif", body: "Douleur spontanée" }],
    questionCardId: "dental:clinical:q-x",
    stem: "Diagnostic ?",
    choices: [
      { text: "Pulpite irréversible", correct: true, explain: "Signes typiques." },
      { text: "Pulpite réversible", correct: false, explain: "Douleur brève." },
    ],
    plan: [{ heading: "Plan", body: "Traitement endodontique" }],
    references: ["Cohen"],
  },
];

describe("ClinicalCaseSimulator", () => {
  it("records the diagnosis via the engine callback and reveals the plan", async () => {
    const user = userEvent.setup();
    const record = vi.fn().mockResolvedValue({ correct: true });
    const onComplete = vi.fn();
    render(<ClinicalCaseSimulator cases={cases} labels={labels} record={record} onComplete={onComplete} />);

    expect(screen.getByText("Diagnostic ?")).toBeTruthy();
    await user.click(screen.getByText("Pulpite irréversible"));
    expect(record).toHaveBeenCalledWith("dental:clinical:q-x", "Pulpite irréversible");
    expect(await screen.findByText(labels.treatmentPlan)).toBeTruthy();

    await user.click(screen.getByText(labels.finish));
    expect(onComplete).toHaveBeenCalledWith(1, 1);
  });

  it("shows the empty state when there are no cases", () => {
    render(<ClinicalCaseSimulator cases={[]} labels={labels} record={vi.fn()} onComplete={vi.fn()} />);
    expect(screen.getByText(labels.noCards)).toBeTruthy();
  });
});
