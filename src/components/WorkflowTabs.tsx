import type { KeyboardEvent } from "react";
import type { WorkflowId } from "../domain/types";
import { workflowIds, workflows } from "../data/workflows";

export function WorkflowTabs({ active, onSelect }: { active: WorkflowId; onSelect: (id: WorkflowId) => void }) {
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const offsets: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 };
    const next = event.key === "Home" ? 0 : event.key === "End" ? workflowIds.length - 1
      : event.key in offsets ? (index + offsets[event.key] + workflowIds.length) % workflowIds.length : null;
    if (next === null) return;
    event.preventDefault();
    onSelect(workflowIds[next]);
    document.getElementById(`tab-${workflowIds[next]}`)?.focus();
  }
  return <div role="tablist" aria-label="Workflows" className="workflow-tabs">
    {workflowIds.map((id, index) => <button
      key={id} id={`tab-${id}`} role="tab" aria-selected={active === id}
      aria-controls="workflow-panel" tabIndex={active === id ? 0 : -1}
      onKeyDown={(event) => navigate(event, index)} onClick={() => onSelect(id)}
    ><span className="tab-number" aria-hidden="true">0{index + 1}</span>{workflows[id].title}</button>)}
  </div>;
}
