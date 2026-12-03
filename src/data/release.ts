import type { ReleaseCase } from "../domain/types";
import { source } from "./source";

function release(id: string, version: string, evaluationVersion: string, hasRollback: boolean): ReleaseCase {
  const caseId = `REL-${id}`;
  const scenarioDate = "2026-03-15";
  return {
    workflow: "release", id: caseId, label: id === "014" ? "Demo release A" : "Demo release B",
    manifest: source(`MAN-${id}`, caseId, "Release manifest", "manifest", { version, scenarioDate }),
    evaluation: source(`EVAL-${id}`, caseId, "Evaluation report", "evaluation", { version: evaluationVersion, result: "pass" as const, scenarioDate }),
    owner: source(`OWN-${id}`, caseId, "Review owner", "owner", { name: "Demo control owner", scenarioDate }),
    rollback: hasRollback ? source(`RBK-${id}`, caseId, "Rollback plan", "rollback", { version, scenarioDate }) : undefined,
  };
}
export const releaseCases: ReleaseCase[] = [
  release("014", "2.4", "2.3", false),
  release("015", "1.8", "1.8", true),
];
