import type { Dispatch } from "react";
import type { PlayerState } from "../domain/types";
import type { PlayerAction } from "../domain/playbackReducer";
import { WorkflowTabs } from "./WorkflowTabs";
import { PlaybackControls } from "./PlaybackControls";
import { ProgressIndicator } from "./ProgressIndicator";
import { Icon } from "./Icon";

export function CommandBar({ state, dispatch }: { state: PlayerState; dispatch: Dispatch<PlayerAction> }) {
  const active = state.workflows[state.activeWorkflow];
  return <header className="command-bar">
    <div className="heading-row">
      <div className="brand-heading"><div className="demo-mark" aria-hidden="true"><Icon name="file" size={21} /></div><div><h1>Bank of America Demo</h1><p>Evidence, checks, and the human decision.</p></div></div>
      <div className="top-actions">
        <button className="research-button" onClick={() => dispatch({ type: "OVERLAY", overlay: "research" })}>Research &amp; assumptions</button>
        <button className="primary-button" id="discuss-button" onClick={() => dispatch({ type: "OVERLAY", overlay: "discovery" })}>Let&apos;s discuss<Icon name="arrow" /></button>
      </div>
    </div>
    <div className="navigation-row">
      <WorkflowTabs active={state.activeWorkflow} onSelect={(workflow) => dispatch({ type: "SWITCH_WORKFLOW", workflow })} />
      <PlaybackControls step={active.stepIndex} playing={state.isPlaying} dispatch={dispatch} />
    </div>
    <ProgressIndicator step={active.stepIndex} />
  </header>;
}
