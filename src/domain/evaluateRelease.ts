import type { Evaluation, Finding, ReleaseCase } from "./types";

export function evaluateRelease(c: ReleaseCase): Evaluation {
  const findings: Finding[] = [];
  const add = (f: Omit<Finding, "id" | "ruleId">, rule: string) => findings.push({ ...f, id: `${c.id}-${rule}`, ruleId: rule });
  for (const [slot, record, label] of [
    ["evaluation", c.evaluation, "Evaluation"],
    ["owner", c.owner, "Review owner"],
    ["rollback", c.rollback, "Rollback plan"],
  ] as const) {
    if (!record) add({ status: "flag", title: "Evidence missing", detail: `${label} was not supplied.`, sourceIds: [c.manifest.id], missingSlotIds: [slot], revealedAt: 2 }, `required-${slot}`);
  }
  if (c.evaluation) {
    const matches = c.evaluation.fields.version === c.manifest.fields.version;
    add({
      status: matches ? "pass" : "flag", title: matches ? "Version matches" : "Version mismatch",
      detail: `Target ${c.manifest.fields.version}; evaluation ${c.evaluation.fields.version}.`,
      sourceIds: [c.manifest.id, c.evaluation.id], missingSlotIds: [], revealedAt: 2,
    }, "evaluation-version");
    add({
      status: c.evaluation.fields.result === "pass" ? "pass" : "flag",
      title: c.evaluation.fields.result === "pass" ? "Evaluation passed" : "Evaluation failed",
      detail: `Supplied result: ${c.evaluation.fields.result}. A passing result alone does not authorize release.`,
      sourceIds: [c.evaluation.id], missingSlotIds: [], revealedAt: 2,
    }, "evaluation-result");
  }
  if (c.owner) add({
    status: c.owner.fields.name.trim() ? "pass" : "flag",
    title: c.owner.fields.name.trim() ? "Review owner named" : "Review owner missing",
    detail: c.owner.fields.name.trim() || "Owner record contains no name.",
    sourceIds: [c.owner.id], missingSlotIds: [], revealedAt: 2,
  }, "named-owner");
  if (c.rollback) add({ status: "pass", title: "Rollback plan present", detail: `Supplied plan ${c.rollback.id}.`, sourceIds: [c.rollback.id], missingSlotIds: [], revealedAt: 2 }, "rollback-present");
  return { findings, note: findings.some((f) => f.status === "flag") ? "Resolve packet exceptions with the control owner before a readiness decision." : "No readiness exceptions found by the illustrative checks. Ready for human review." };
}
