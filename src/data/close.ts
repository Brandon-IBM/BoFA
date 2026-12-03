import type { CloseCase } from "../domain/types";
import { source } from "./source";

function close(id: string, budget: number, actual: number, amounts: number[], supported: boolean[]): CloseCase {
  const caseId = `VAR-${id}`;
  const period = "2026-02";
  return {
    workflow: "close", id: caseId, label: id === "021" ? "Demo expense A" : "Demo expense B",
    budget: source(`BUD-${id}`, caseId, "Budget record", "budget", { amountCents: budget, period }),
    actual: source(`ACT-${id}`, caseId, "Actual expense", "actual", { amountCents: actual, period }),
    adjustments: amounts.map((amountCents, index) => {
      const suffix = `${id}${index === 0 ? "A" : "B"}`;
      return {
        record: source(`ADJ-${suffix}`, caseId, `Adjustment ${index === 0 ? "A" : "B"}`, "adjustment", {
          amountCents, period, explanation: index === 0 ? "Synthetic timing adjustment" : "Synthetic allocation adjustment",
        }),
        support: supported[index] ? source(`SUP-${suffix}`, caseId, `Supporting schedule ${index === 0 ? "A" : "B"}`, "support", { period, adjustmentId: `ADJ-${suffix}` }) : undefined,
      };
    }),
  };
}
export const closeCases: CloseCase[] = [
  close("021", 50_000_000, 62_000_000, [8_000_000, 3_000_000], [true, false]),
  close("022", 40_000_000, 44_000_000, [2_500_000, 1_500_000], [true, true]),
];
