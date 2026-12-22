// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TreatmentPlanner } from "./TreatmentPlanner";
import { LABELS } from "./labels";
import type { ClinicalCaseView } from "@/lib/learning";

const CASE: ClinicalCaseView = {
  id: "case-x",
  group: "Endodontie",
  difficulty: "medium",
  title: "Cas test",
  presentation: [{ heading: "Motif", body: "douleur" }],
  questionCardId: "dental:clinical:q",
  stem: "?",
  choices: [],
  plan: [
    { heading: "Étape 1 : anesthésie" },
    { heading: "Étape 2 : cavité d'accès" },
    { heading: "Étape 3 : obturation" },
  ],
  references: ["Ref A"],
};

afterEach(cleanup);

describe("TreatmentPlanner", () => {
  it("records a correct result when steps are ordered correctly", async () => {
    const user = userEvent.setup();
    const record = vi.fn().mockResolvedValue(undefined);
    render(<TreatmentPlanner cases={[CASE]} labels={LABELS.fr} record={record} onComplete={vi.fn()} />);

    // Click the steps in the authored order (by text, regardless of shuffle).
    await user.click(screen.getByText("Étape 1 : anesthésie"));
    await user.click(screen.getByText("Étape 2 : cavité d'accès"));
    await user.click(screen.getByText("Étape 3 : obturation"));
    await user.click(screen.getByRole("button", { name: LABELS.fr.plannerCheck }));

    expect(record).toHaveBeenCalledWith("case-x", true);
    expect(screen.getByText(LABELS.fr.plannerCorrect)).toBeTruthy();
  });

  it("records an incorrect result when the order is wrong", async () => {
    const user = userEvent.setup();
    const record = vi.fn().mockResolvedValue(undefined);
    render(<TreatmentPlanner cases={[CASE]} labels={LABELS.fr} record={record} onComplete={vi.fn()} />);

    await user.click(screen.getByText("Étape 3 : obturation"));
    await user.click(screen.getByText("Étape 1 : anesthésie"));
    await user.click(screen.getByText("Étape 2 : cavité d'accès"));
    await user.click(screen.getByRole("button", { name: LABELS.fr.plannerCheck }));

    expect(record).toHaveBeenCalledWith("case-x", false);
  });
});
