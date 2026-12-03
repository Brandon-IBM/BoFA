import type { Dispatch } from "react";
import type { PlayerState } from "../domain/types";
import type { PlayerAction } from "../domain/playbackReducer";
import { getCase } from "../data/workflows";
import { evaluate } from "../domain/evaluate";
import { SourcePanel } from "./SourcePanel";
import { CaseViewer } from "./CaseViewer";
import { ChecksPanel } from "./ChecksPanel";

export function DemoFrame({ state, dispatch }: { state: PlayerState; dispatch: Dispatch<PlayerAction> }) {
  const active = state.workflows[state.activeWorkflow];
  const record = getCase(state.activeWorkflow, active.caseId);
  const evaluation = evaluate(record);
  const select = (sourceId: string) => dispatch({ type: "SELECT_SOURCE", sourceId });
  return <main id="workflow-panel" role="tabpanel" aria-labelledby={`tab-${state.activeWorkflow}`} className="demo-frame" tabIndex={0}>
    <SourcePanel record={record} selected={active.selectedSourceId} onSelect={select} onCaseChange={(caseId) => dispatch({ type: "SWITCH_CASE", caseId })} />
    <CaseViewer record={record} selected={active.selectedSourceId} step={active.stepIndex} evaluation={evaluation} />
    <ChecksPanel record={record} evaluation={evaluation} step={active.stepIndex} onSelect={select} />
  </main>;
}
