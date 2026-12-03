import { workflows } from "../data/workflows";
import type { WorkflowId } from "../domain/types";
import { Icon } from "./Icon";

export function HumanReviewBoundary({ workflow, atBoundary, clean }: { workflow: WorkflowId; atBoundary: boolean; clean: boolean }) {
  return <aside className={`human-boundary ${atBoundary ? "at-boundary" : ""}`} aria-label="Human review boundary">
    <Icon name="lock" size={18} /><div><strong>{atBoundary ? clean ? "Ready for human review" : "Awaiting human review" : "Human review required"}</strong><p>{workflows[workflow].boundary}</p></div>
  </aside>;
}
