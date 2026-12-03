import { Icon } from "./Icon";

export function EvidenceButton({ id, onSelect }: { id: string; onSelect: (id: string) => void }) {
  return <button className="evidence-button" aria-label={`Open evidence ${id}`} onClick={() => onSelect(id)}><Icon name="file" size={13} />{id}</button>;
}
