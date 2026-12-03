import type { DemoCase, Evaluation } from "../domain/types";
import { workflows, slotsFor } from "../data/workflows";
import { usd } from "../data/source";
import { EvidenceButton } from "./EvidenceButton";
import { HumanReviewBoundary } from "./HumanReviewBoundary";
import { Icon } from "./Icon";

export function ChecksPanel({ record, evaluation, step, onSelect }: { record: DemoCase; evaluation: Evaluation; step: number; onSelect: (id: string) => void }) {
  const visible = evaluation.findings.filter((f) => f.revealedAt <= step);
  const exceptions = visible.filter((f) => f.status === "flag");
  const passes = visible.filter((f) => f.status === "pass");
  const allRevealed = visible.length === evaluation.findings.length;
  const checkIndex = Math.min(Math.max(step - 1, 0), 4);
  const slots = slotsFor(record);
  return <section className="panel checks-panel" aria-labelledby="checks-heading">
    <div className="panel-heading"><h2 id="checks-heading">Checks</h2><span className="rule-tag">Illustrative rules</span></div>
    <div className="checks-current"><span className="eyebrow">{step === 0 ? "Up next" : step >= 4 ? "Review handoff" : "Current check"}</span><h3>{workflows[record.workflow].checks[checkIndex]}</h3><details className="illustrative-rules"><summary>View illustrative rules</summary><p>{workflows[record.workflow].rules}</p></details></div>
    <div className="checks-scroll panel-scroll" tabIndex={0} role="region" aria-label="Check findings">
      <div className="findings-summary" role="status">
        {step < 2 ? <><span className="status-dot pending" /><span>Analysis pending</span><span>Inspect sources or advance</span></> : <><span className={`status-dot ${exceptions.length ? "flag" : "pass"}`} /><span>{exceptions.length ? `${exceptions.length} exceptions` : allRevealed ? "No readiness exceptions" : "Checks in progress"}</span><span>{passes.length} checks passed{!allRevealed ? " / more pending" : ""}</span></>}
      </div>
      {step < 2 ? <div className="pending-analysis"><Icon name="file" size={25} /><h4>No findings yet</h4><p>Advance to Check to run the local rules. Documents are available to inspect now.</p></div> : <>
        {evaluation.amounts && <dl className="reconciliation" aria-label="Variance reconciliation">
          {[
            ["Variance", evaluation.amounts.variance, 2],
            ["Explained", evaluation.amounts.documented, 3],
            ["Evidence-backed", evaluation.amounts.backed, 3],
            ["Unsupported", evaluation.amounts.unsupported, 3],
            ["Unexplained", evaluation.amounts.unexplained, 3],
          ].map(([label, amount, revealAt]) => <div key={label}><dt>{label}{label === "Explained" && <small>Documented, not yet validated</small>}</dt><dd>{step >= Number(revealAt) ? usd(Number(amount)) : "Pending"}</dd></div>)}
        </dl>}
        <ul className="findings-list">{[...exceptions, ...passes].map((f) => <li key={f.id} className={`finding ${f.status}`}>
          <div className="finding-title"><Icon name={f.status === "flag" ? "flag" : "check"} size={16} /><h4>{f.title}</h4><span className="sr-only">{f.status === "flag" ? "Flag" : "Pass"}</span></div>
          <p>{f.detail}</p><div className="finding-evidence">{f.sourceIds.map((id) => <EvidenceButton key={id} id={id} onSelect={onSelect} />)}
            {f.missingSlotIds.map((id) => <span className="missing-reference" key={id}><Icon name="flag" size={12} />{slots.find((s) => s.id === id)?.label}: missing<span className="sr-only">. Unavailable; not supplied in this packet.</span></span>)}
          </div>
        </li>)}</ul>
      </>}
    </div>
    <HumanReviewBoundary workflow={record.workflow} atBoundary={step >= 4} clean={allRevealed && exceptions.length === 0} />
  </section>;
}
