import { describe, expect, it } from "vitest";
import { initialState, playbackReducer as reduce, type PlayerAction } from "../src/domain/playbackReducer";
import type { PlayerState } from "../src/domain/types";

function apply(...actions: PlayerAction[]): PlayerState {
  return actions.reduce(reduce, initialState());
}
const next: PlayerAction = { type: "NEXT" };
const tick: PlayerAction = { type: "TICK" };

describe("playback reducer", () => {
  it("starts with the release exception and clamps manual stepping", () => {
    const state = initialState();
    expect(state.activeWorkflow).toBe("release");
    expect(state.workflows.release).toEqual({ caseId: "REL-014", stepIndex: 0, selectedSourceId: "MAN-014" });
    expect(reduce(state, { type: "PREVIOUS" }).workflows.release.stepIndex).toBe(0);
    expect(apply(...Array<PlayerAction>(10).fill(next)).workflows.release.stepIndex).toBe(5);
  });
  it("automatically pauses at human review; late ticks and Play cannot cross it", () => {
    const state = apply({ type: "PLAY" }, ...Array<PlayerAction>(8).fill(tick));
    expect(state.workflows.release.stepIndex).toBe(4);
    expect(state.isPlaying).toBe(false);
    expect(state.overlay).toBe("none");
    expect(reduce(state, { type: "PLAY" }).isPlaying).toBe(false);
    const discussed = reduce(state, next);
    expect(discussed.workflows.release.stepIndex).toBe(5);
    expect(discussed.overlay).toBe("discovery");
    expect(reduce(discussed, { type: "PLAY" }).isPlaying).toBe(false);
  });
  it("does not advance when paused or while a dialog is open", () => {
    const paused = apply({ type: "PLAY" }, tick, { type: "PAUSE" }, tick);
    expect(paused.workflows.release.stepIndex).toBe(1);
    for (const overlay of ["research", "discovery"] as const) {
      const open = apply({ type: "PLAY" }, { type: "OVERLAY", overlay }, tick, { type: "PLAY" });
      expect(open.isPlaying).toBe(false);
      expect(open.workflows.release.stepIndex).toBe(0);
    }
  });
  it("preserves each workflow's selected case, step, and document, pausing on switch", () => {
    const state = apply(next, next, { type: "SELECT_SOURCE", sourceId: "EVAL-014" }, { type: "PLAY" }, { type: "SWITCH_WORKFLOW", workflow: "close" }, { type: "SWITCH_CASE", caseId: "VAR-022" }, next, { type: "SWITCH_WORKFLOW", workflow: "release" });
    expect(state.isPlaying).toBe(false);
    expect(state.workflows.release).toEqual({ caseId: "REL-014", stepIndex: 2, selectedSourceId: "EVAL-014" });
    expect(state.workflows.close.caseId).toBe("VAR-022");
    expect(state.workflows.close.stepIndex).toBe(1);
  });
  it("resets only the active workflow and retains its current case", () => {
    const state = apply({ type: "SWITCH_CASE", caseId: "REL-015" }, next, next, { type: "SELECT_SOURCE", sourceId: "EVAL-015" }, { type: "PLAY" }, { type: "RESET" }, tick);
    expect(state.workflows.release).toEqual({ caseId: "REL-015", stepIndex: 0, selectedSourceId: "MAN-015" });
    expect(state.isPlaying).toBe(false);
  });
  it("resets case changes and ignores missing or cross-case document selection", () => {
    const state = apply(next, next, { type: "PLAY" }, { type: "SWITCH_CASE", caseId: "REL-015" }, tick);
    expect(state.workflows.release.stepIndex).toBe(0);
    expect(state.isPlaying).toBe(false);
    expect(reduce(state, { type: "SELECT_SOURCE", sourceId: "RBK-014" })).toBe(state);
    expect(reduce(state, { type: "SELECT_SOURCE", sourceId: "EVAL-014" })).toBe(state);
  });
  it("returns to earlier presentation on Previous and closes the transition", () => {
    const state = apply(next, next, next, next, next, { type: "PREVIOUS" });
    expect(state.workflows.release.stepIndex).toBe(4);
    expect(state.overlay).toBe("none");
    expect(state.isPlaying).toBe(false);
  });
});
