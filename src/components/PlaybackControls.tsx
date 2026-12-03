import type { Dispatch } from "react";
import type { PlayerAction } from "../domain/playbackReducer";
import { Icon } from "./Icon";

export function PlaybackControls({ step, playing, dispatch }: { step: number; playing: boolean; dispatch: Dispatch<PlayerAction> }) {
  return <div className="playback-group">
    <div className="playback-controls" role="group" aria-label="Playback controls">
      <button className="control-button" aria-label="Previous step" disabled={step === 0} onClick={() => dispatch({ type: "PREVIOUS" })}><Icon name="previous" /><span>Previous</span></button>
      <button className="control-button play-button" aria-label={playing ? "Pause playback" : "Play playback"} aria-describedby="playback-state" disabled={step >= 4} onClick={() => dispatch({ type: playing ? "PAUSE" : "PLAY" })}><Icon name={playing ? "pause" : "play"} /><span>{playing ? "Pause" : "Play"}</span></button>
      <button className="control-button" aria-label="Next step" disabled={step === 5} onClick={() => dispatch({ type: "NEXT" })}><span>Next</span><Icon name="next" /></button>
      <span className="control-divider" />
      <button className="control-button" aria-label="Reset workflow" onClick={() => dispatch({ type: "RESET" })}><Icon name="reset" /><span>Reset</span></button>
    </div>
    <span id="playback-state" className="sr-only">{step === 4 ? "Playback paused at the human-review boundary. Use Next to discuss; no decision is automated." : step === 5 ? "Final stage. Playback is unavailable. Reset or go to the previous step." : "Playback advances every 1.8 seconds and stops at human review."}</span>
  </div>;
}
