import { usePlayback } from "../hooks/usePlayback";
import { CommandBar } from "../components/CommandBar";
import { DemoFrame } from "../components/DemoFrame";
import { DiscoveryDialog } from "../components/DiscoveryDialog";
import { ResearchDialog } from "../components/ResearchDialog";
import { Disclosure } from "../components/Disclosure";

export default function App() {
  const { state, dispatch } = usePlayback();
  const close = () => dispatch({ type: "OVERLAY", overlay: "none" });
  return <div className="demo-shell">
    <a className="skip-link" href="#workflow-panel">Skip to workflow</a>
    <CommandBar state={state} dispatch={dispatch} />
    <DemoFrame state={state} dispatch={dispatch} />
    <Disclosure />
    {state.overlay === "discovery" && <DiscoveryDialog workflow={state.activeWorkflow} onClose={close} />}
    {state.overlay === "research" && <ResearchDialog onClose={close} />}
  </div>;
}
