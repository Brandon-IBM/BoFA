import type { CloseCase, Evaluation, Finding } from "./types";
import { usd } from "../data/source";

export function evaluateClose(c: CloseCase): Evaluation {
  const variance = c.actual.fields.amountCents - c.budget.fields.amountCents;
  const documented = c.adjustments.reduce((sum, a) => sum + a.record.fields.amountCents, 0);
  const backed = c.adjustments.reduce((sum, a) => sum + (a.support ? a.record.fields.amountCents : 0), 0);
  const unsupported = documented - backed;
  const unexplained = variance - documented;
  const findings: Finding[] = [
    { id: `${c.id}-variance`, ruleId: "actual-minus-budget", status: "pass", title: `Variance: ${usd(variance)}`, detail: `${usd(c.actual.fields.amountCents)} actual minus ${usd(c.budget.fields.amountCents)} budget.`, sourceIds: [c.budget.id, c.actual.id], missingSlotIds: [], revealedAt: 2 },
    ...c.adjustments.map((a): Finding => ({
      id: `${c.id}-${a.record.id}`, ruleId: "adjustment-support", status: a.support ? "pass" : "flag",
      title: `${a.support ? "Supported" : "Unsupported"}: ${usd(a.record.fields.amountCents)}`,
      detail: a.support ? `${a.record.id} has a supporting schedule.` : `${a.record.id} is documented but its supporting schedule is missing. This amount is not counted again as unexplained.`,
      sourceIds: [a.record.id, ...(a.support ? [a.support.id] : [])],
      missingSlotIds: a.support ? [] : [`support-${a.record.id}`], revealedAt: 3,
    })),
    { id: `${c.id}-residual`, ruleId: "reconcile-residual", status: unexplained === 0 ? "pass" : "flag", title: `Unexplained: ${usd(unexplained)}`, detail: `${usd(variance)} variance minus ${usd(documented)} documented explanation.`, sourceIds: [c.budget.id, c.actual.id, ...c.adjustments.map((a) => a.record.id)], missingSlotIds: [], revealedAt: 3 },
  ];
  return {
    amounts: { variance, documented, backed, unsupported, unexplained }, findings,
    note: `${c.id}: ${usd(variance)} variance; ${usd(documented)} documented explanation, including ${usd(backed)} evidence-backed and ${usd(unsupported)} unsupported. Residual unexplained: ${usd(unexplained)}. Reviewer must validate the explanation; no posting or financial sign-off.`,
  };
}
