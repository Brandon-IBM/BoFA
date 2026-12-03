import type { Evaluation, Finding, ServicingCase } from "./types";

export function evaluateServicing(c: ServicingCase): Evaluation {
  const findings: Finding[] = [];
  for (const [slot, record, label] of [
    ["request", c.request, "Request form"],
    ["authorization", c.authorization, "Authorization"],
    ["register", c.register, "Supporting register"],
  ] as const) {
    findings.push({
      id: `${c.id}-${slot}`, ruleId: `required-${slot}`, status: record ? "pass" : "flag",
      title: record ? `${label} present` : "Evidence missing",
      detail: record ? `${record.id} is in the supplied packet.` : `${label} was not supplied.`,
      sourceIds: record ? [record.id] : c.request ? [c.request.id] : [],
      missingSlotIds: record ? [] : [slot], revealedAt: 2,
    });
  }
  if (c.authorization) {
    // ISO calendar dates compare lexically; the expiry date itself is inclusive.
    const current = c.authorization.fields.expires >= c.asOf;
    findings.push({
      id: `${c.id}-expiry`, ruleId: "authorization-current", status: current ? "pass" : "flag",
      title: current ? "Authorization current" : "Authorization expired",
      detail: `Expires ${c.authorization.fields.expires}; fixed as-of date ${c.asOf}. This check does not validate identity.`,
      sourceIds: [c.authorization.id, ...(c.request ? [c.request.id] : [])], missingSlotIds: [], revealedAt: 2,
    });
  }
  return { findings, note: findings.some((f) => f.status === "flag") ? "Obtain current, missing documents for servicing-review handoff." : "Complete packet under the illustrative rules. Ready for human review." };
}
