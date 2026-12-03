import type { PlayerState, WorkflowId, WorkflowState } from "./types";
import { getCase, sourcesFor, workflows } from "../data/workflows";

export type PlayerAction =
  | { type: "SWITCH_WORKFLOW"; workflow: WorkflowId }
  | { type: "SWITCH_CASE"; caseId: string }
  | { type: "SELECT_SOURCE"; sourceId: string }
  | { type: "OVERLAY"; overlay: PlayerState["overlay"] }
  | { type: "PLAY" | "PAUSE" | "NEXT" | "PREVIOUS" | "RESET" | "TICK" };

function initialWorkflow(workflow: WorkflowId): WorkflowState {
  const c = workflows[workflow].cases[0];
  return { caseId: c.id, stepIndex: 0, selectedSourceId: sourcesFor(c)[0]?.id ?? null };
}
export function initialState(): PlayerState {
  return { activeWorkflow: "release", workflows: { release: initialWorkflow("release"), close: initialWorkflow("close"), servicing: initialWorkflow("servicing") }, isPlaying: false, overlay: "none" };
}

export function playbackReducer(state: PlayerState, action: PlayerAction): PlayerState {
  const active = state.workflows[state.activeWorkflow];
  const update = (patch: Partial<WorkflowState>, extra: Partial<PlayerState> = {}): PlayerState => ({
    ...state, ...extra, workflows: { ...state.workflows, [state.activeWorkflow]: { ...active, ...patch } },
  });
  switch (action.type) {
    case "SWITCH_WORKFLOW": return { ...state, activeWorkflow: action.workflow, isPlaying: false, overlay: "none" };
    case "SWITCH_CASE": {
      const c = getCase(state.activeWorkflow, action.caseId);
      return update({ caseId: c.id, stepIndex: 0, selectedSourceId: sourcesFor(c)[0]?.id ?? null }, { isPlaying: false, overlay: "none" });
    }
    case "SELECT_SOURCE": {
      const c = getCase(state.activeWorkflow, active.caseId);
      return sourcesFor(c).some((s) => s.id === action.sourceId) ? update({ selectedSourceId: action.sourceId }) : state;
    }
    case "PLAY": return { ...state, isPlaying: active.stepIndex < 4 && state.overlay === "none" };
    case "PAUSE": return { ...state, isPlaying: false };
    case "OVERLAY": return { ...state, overlay: action.overlay, isPlaying: false };
    case "RESET": return update({ stepIndex: 0, selectedSourceId: sourcesFor(getCase(state.activeWorkflow, active.caseId))[0]?.id ?? null }, { isPlaying: false, overlay: "none" });
    case "PREVIOUS": return update({ stepIndex: Math.max(0, active.stepIndex - 1) }, { isPlaying: false, overlay: "none" });
    case "NEXT": {
      const stepIndex = Math.min(5, active.stepIndex + 1);
      return update({ stepIndex }, { isPlaying: false, overlay: stepIndex === 5 ? "discovery" : "none" });
    }
    case "TICK": {
      if (!state.isPlaying || state.overlay !== "none" || active.stepIndex >= 4) return state;
      const stepIndex = active.stepIndex + 1;
      return update({ stepIndex }, { isPlaying: stepIndex < 4 });
    }
  }
}
