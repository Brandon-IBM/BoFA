import { stages } from "../domain/types";

export function ProgressIndicator({ step }: { step: number }) {
  return <div className="progress-row">
    <p className="step-label" role="status">Step {step + 1} of 6 &middot; <strong>{stages[step]}</strong></p>
    <div className="stage-track" role="progressbar" aria-label="Workflow progress" aria-valuemin={1} aria-valuemax={6} aria-valuenow={step + 1} aria-valuetext={stages[step]}>
      {stages.map((stage, index) => <span key={stage} className={index <= step ? "reached" : ""} aria-hidden="true"><i />{stage}</span>)}
    </div>
    <span className="manual-note">{step >= 4 ? "Your decision, not an automated action" : "Deterministic checks. Traceable evidence."}</span>
  </div>;
}
