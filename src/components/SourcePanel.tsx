import type { DemoCase } from "../domain/types";
import { sourcesFor, slotsFor, workflows } from "../data/workflows";
import { Icon } from "./Icon";

export function SourcePanel({ record, selected, onSelect, onCaseChange }: {
  record: DemoCase; selected: string | null; onSelect: (id: string) => void; onCaseChange: (id: string) => void;
}) {
  const slots = slotsFor(record);
  const sources = sourcesFor(record);
  return <section className="panel source-panel" aria-labelledby="sources-heading">
    <div className="panel-heading"><h2 id="sources-heading">Sources</h2><span className="panel-index">01</span></div>
    <div className="source-content panel-scroll">
      <label className="field-label" htmlFor="case-select">Synthetic case</label>
      <select id="case-select" value={record.id} onChange={(event) => onCaseChange(event.target.value)}>
        {workflows[record.workflow].cases.map((c, index) => <option key={c.id} value={c.id}>{c.id} &middot; {index === 0 ? "Exception" : "Clean"}</option>)}
      </select>
      <p className="case-label">{record.label}</p>
      <div className="source-summary"><span>Packet contents</span><strong>{sources.length} of {slots.length} present</strong></div>
      <ul className="source-list">
        {slots.map((slot) => <li key={slot.id}>
          {slot.sourceId ? <button className={`source-card ${selected === slot.sourceId ? "selected" : ""}`} aria-pressed={selected === slot.sourceId} onClick={() => onSelect(slot.sourceId!)} aria-label={`View ${slot.sourceId}: ${slot.label}`}>
            <span className="source-icon"><Icon name="file" /></span>
            <span><strong>{slot.label}</strong><span className="source-id">{slot.sourceId}<span className="present-word">Present</span></span></span>
            {selected === slot.sourceId && <span className="selected-dot" aria-label="Selected" />}
          </button> : <div className="missing-source" id={`slot-${slot.id}`}>
            <Icon name="flag" /><div><strong>{slot.label}</strong><span>Missing &middot; Not supplied</span><p>{slot.explanation}</p></div>
          </div>}
        </li>)}
      </ul>
    </div>
    <div className="panel-footnote">Local records only. Select any document to inspect it.</div>
  </section>;
}
