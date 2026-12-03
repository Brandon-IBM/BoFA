import type { WorkflowId } from "../domain/types";
import { workflows } from "../data/workflows";
import { Modal } from "./Modal";

export function DiscoveryDialog({ workflow, onClose }: { workflow: WorkflowId; onClose: () => void }) {
  const questions = ["Which workflow does your team own?", "What do current tools already cover?", "Where does review still require coordination?", "What small test would be useful?"];
  return <Modal title="Let's discuss" onClose={onClose} className="discovery-dialog">
    <p className="dialog-context">Active workflow <strong>{workflows[workflow].title}</strong></p>
    <ol className="discovery-questions">{questions.map((q, i) => <li key={q}><span>0{i + 1}</span><h3>{q}</h3></li>)}</ol>
    <div className="discovery-footer">Workflow relevance is unconfirmed. No responses are collected or stored.</div>
  </Modal>;
}
