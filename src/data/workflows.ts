import type { DemoCase, EvidenceSlot, SyntheticSource, WorkflowId } from "../domain/types";
import { releaseCases } from "./release";
import { closeCases } from "./close";
import { servicingCases } from "./servicing";

export const workflowIds: WorkflowId[] = ["release", "close", "servicing"];
export const workflows = {
  release: {
    title: "Release evidence",
    question: "Is the supplied packet complete enough for a control owner to review?",
    rules: "Current evaluation, named review owner, rollback plan. Evaluation version must match; result must be pass.",
    boundary: "A control owner decides readiness. Nothing here authorizes release.",
    checks: ["Read release manifest", "Match required artifact types", "Compare evaluation version and result", "Compile evidence-linked findings", "Stop at control-owner review"],
    cases: releaseCases,
  },
  close: {
    title: "Close variance",
    question: "How much of one supplied variance is explained by available records?",
    rules: "Reconcile actual minus budget against documented adjustments; distinguish missing support from the unexplained residual.",
    boundary: "A reviewer validates the explanation. No journal entries, posting, or financial sign-off.",
    checks: ["Read budget and actual", "Calculate variance", "Match explanation records", "Check support and reconcile residual", "Draft an evidence-linked review note"],
    cases: closeCases,
  },
  servicing: {
    title: "Servicing documents",
    question: "Does a synthetic service-request packet contain the required, current documents?",
    rules: "Request, current authorization, and supporting register. Validity is checked only against the fixed case date.",
    boundary: "A servicing reviewer decides next steps. No identity or compliance determination; no account updates.",
    checks: ["Read request type", "Identify illustrative required documents", "Check presence and validity", "Assemble completeness checklist", "Stop at servicing-review handoff"],
    cases: servicingCases,
  },
} satisfies Record<WorkflowId, { title: string; question: string; rules: string; boundary: string; checks: string[]; cases: DemoCase[] }>;

export function getCase(workflow: WorkflowId, id: string): DemoCase {
  const record = workflows[workflow].cases.find((item) => item.id === id);
  if (!record) throw new Error(`Unknown ${workflow} case: ${id}`);
  return record;
}

export function sourcesFor(c: DemoCase): SyntheticSource[] {
  const present = (records: (SyntheticSource | undefined)[]) => records.filter((s): s is SyntheticSource => s !== undefined);
  switch (c.workflow) {
    case "release": return present([c.manifest, c.evaluation, c.owner, c.rollback]);
    case "close": return present([c.budget, c.actual, ...c.adjustments.flatMap((a) => [a.record, a.support])]);
    case "servicing": return present([c.request, c.authorization, c.register]);
  }
}

export function slotsFor(c: DemoCase): EvidenceSlot[] {
  function slot(id: string, label: string, record?: SyntheticSource): EvidenceSlot {
    return { id, label, sourceId: record?.id, required: true, explanation: record ? undefined : "Not supplied in this synthetic packet. A reviewer must obtain and validate it." };
  }
  switch (c.workflow) {
    case "release": return [slot("manifest", "Release manifest", c.manifest), slot("evaluation", "Evaluation report", c.evaluation), slot("owner", "Review owner", c.owner), slot("rollback", "Rollback plan", c.rollback)];
    case "close": return [slot("budget", "Budget record", c.budget), slot("actual", "Actual expense", c.actual), ...c.adjustments.flatMap((a) => [slot(a.record.id, a.record.title, a.record), slot(`support-${a.record.id}`, `Schedule for ${a.record.id}`, a.support)])];
    case "servicing": return [slot("request", "Request form", c.request), slot("authorization", "Authorization", c.authorization), slot("register", "Supporting register", c.register)];
  }
}
