import { references } from "../data/research";
import { Modal } from "./Modal";

export function ResearchDialog({ onClose }: { onClose: () => void }) {
  return <Modal title="Research & assumptions" onClose={onClose} className="research-dialog">
    <div className="research-cautions"><strong>Existing tools may already cover these checks.</strong><p>Workflow relevance is unconfirmed. No ownership, pain points, partner feedback, or implementation permissions have been established.</p></div>
    <h3>Context, not workflow evidence</h3>
    {references.filter((r) => r.verifiedClaim).map((r) => <p key={r.id} className="context-note">{r.verifiedClaim}</p>)}
    <h3>Scope &amp; boundaries</h3>
    <p>Demo requirements are illustrative, not Bank of America policies. Release evidence is explicitly supported by the supplied concept. Close variance is named with limited detail. The third concept is truncated; servicing document completeness is a provisional interpretation, limited to a fictional organization-contact update.</p>
    <p>Erica, employee-assistance, EricaAssist, and coding-support claims are not independently established here. Current governance, finance, servicing, and automation tools may overlap. No bank systems connected. No endorsement or production integration is implied.</p>
    <h3>Visual research</h3>
    <p>Official homepage CSS inspected December 3, 2026: red #E31837 and navy #012169 appear as exact CSS tokens, not verified brand specifications. Neutral colors are demo design choices. No official masthead or assets are reproduced.</p>
    <h3>Public references</h3>
    <p className="research-caption">Titles are supplied metadata. Dates in titles are not independently verified publication dates. July-November 2026 references do not substantiate deployment claims here. Inspected newsroom pages returned only an app shell.</p>
    <ul className="reference-list">{references.map((r) => <li key={r.id}>
      <a href={r.url} target="_blank" rel="noopener noreferrer">{r.suppliedTitle}<span className="sr-only"> (opens in new tab)</span></a>
      <span className="reference-status">{r.verificationStatus}{r.accessDate ? ` / accessed ${r.accessDate}` : ""}</span>
    </li>)}</ul>
  </Modal>;
}
