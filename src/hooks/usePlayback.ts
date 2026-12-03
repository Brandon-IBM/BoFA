import { useEffect, useReducer } from "react";
import { initialState, playbackReducer } from "../domain/playbackReducer";

export function usePlayback() {
  const [state, dispatch] = useReducer(playbackReducer, undefined, initialState);
  useEffect(() => {
    if (!state.isPlaying || state.overlay !== "none") return;
    const timer = window.setInterval(() => dispatch({ type: "TICK" }), 1800);
    return () => window.clearInterval(timer);
  }, [state.isPlaying, state.activeWorkflow, state.workflows[state.activeWorkflow].caseId, state.overlay]);
  return { state, dispatch };
}
