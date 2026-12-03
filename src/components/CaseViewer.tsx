import type { DemoCase, Evaluation } from "../domain/types";
import { sourcesFor, workflows } from "../data/workflows";
import { fieldDisplay, fieldLabel, usd } from "../data/source";
import { Icon } from "./Icon";

export function CaseViewer({ record, selected, step, evaluation }: { record: DemoCase; selected: string | null; step: number; evaluation: Evaluation }) {
  const doc = sourcesFor(record).find((s) => s.id === selected);
  return <section className="panel case-panel" aria-labelledby="case-heading">
    <div className="panel-heading"><h2 id="case-heading">Case</h2><span className="synthetic-tag">Synthetic record</span></div>
    <div className="panel-scroll case-content" tabIndex={0} role="region" aria-label="Evidence document viewer">
      <div className="case-context"><span className="eyebrow">{record.id}</span>
        {record.workflow === "servicing" && <span className="assumption-badge" title="Provisional interpretation of the truncated third concept.">Scope assumption<span className="sr-only">: The third concept was truncated. This demo provisionally interprets it as document completeness for a fictional organization-contact update.</span></span>}
      </div>
      <h3 className="case-title">{workflows[record.workflow].title}</h3>
      <p className="case-question">{workflows[record.workflow].question}</p>
      {record.workflow === "close" && <div className="input-amounts"><span>Budget <strong>{usd(record.budget.fields.amountCents)}</strong></span><span>Actual <strong>{usd(record.actual.fields.amountCents)}</strong></span><span>Period <strong>{record.budget.fields.period}</strong></span></div>}
      {doc ? <article className="document" aria-label={`Document ${doc.id}`}>
        <div className="document-toolbar"><span><Icon name="file" size={15} />{doc.id}</span><span>LOCAL / DEMO</span></div>
        <div className="document-body">
          <p className="eyebrow">Evidence document</p><h4>{doc.title}</h4>
          <dl className="document-fields">{Object.entries(doc.fields).map(([key, value]) => <div key={key}><dt>{fieldLabel(key)}</dt><dd>{fieldDisplay(key, value)}</dd></div>)}</dl>
          <p className="document-text">{doc.body}</p>
          <div className="document-stamp">Fabricated ID &middot; Illustrative content</div>
        </div>
      </article> : <p className="pending-message">No document supplied. Inspect the unavailable evidence slots in Sources.</p>}
      {record.workflow === "close" && step >= 3 && <aside className="review-note"><h4>Draft review note</h4><p>{evaluation.note}</p></aside>}
    </div>
    <div className="panel-footnote"><span className="tiny-dot" />Evidence selection does not change check results.</div>
  </section>;
}
