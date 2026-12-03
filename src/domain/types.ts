export type WorkflowId = "release" | "close" | "servicing";
export type CheckStatus = "pending" | "pass" | "flag" | "unknown";
export type Phase = "sources" | "extract" | "check" | "findings" | "human-review" | "discovery";
export const stages = ["Sources", "Read", "Check", "Findings", "Human review", "Discuss"] as const;
export type FieldValue = string | number | boolean;

export interface SyntheticSource<F extends Record<string, FieldValue> = Record<string, FieldValue>> {
  id: string;
  caseId: string;
  title: string;
  kind: string;
  fields: F;
  body: string;
}
export interface EvidenceSlot {
  id: string;
  label: string;
  sourceId?: string;
  required: boolean;
  explanation?: string;
}
export interface Finding {
  id: string;
  ruleId: string;
  status: CheckStatus;
  title: string;
  detail: string;
  sourceIds: string[];
  missingSlotIds: string[];
  revealedAt: number;
}
interface BaseCase {
  id: string;
  label: string;
}
export interface ReleaseCase extends BaseCase {
  workflow: "release";
  manifest: SyntheticSource<{ version: string; scenarioDate: string }>;
  evaluation?: SyntheticSource<{ version: string; result: "pass" | "fail"; scenarioDate: string }>;
  owner?: SyntheticSource<{ name: string; scenarioDate: string }>;
  rollback?: SyntheticSource<{ version: string; scenarioDate: string }>;
}
export interface CloseCase extends BaseCase {
  workflow: "close";
  budget: SyntheticSource<{ amountCents: number; period: string }>;
  actual: SyntheticSource<{ amountCents: number; period: string }>;
  adjustments: {
    record: SyntheticSource<{ amountCents: number; period: string; explanation: string }>;
    support?: SyntheticSource<{ period: string; adjustmentId: string }>;
  }[];
}
export interface ServicingCase extends BaseCase {
  workflow: "servicing";
  asOf: string;
  request?: SyntheticSource<{ requestType: string; organization: string; asOf: string }>;
  authorization?: SyntheticSource<{ expires: string; organization: string }>;
  register?: SyntheticSource<{ organization: string; asOf: string }>;
}
export type DemoCase = ReleaseCase | CloseCase | ServicingCase;
export interface CloseAmounts {
  variance: number;
  documented: number;
  backed: number;
  unsupported: number;
  unexplained: number;
}
export interface Evaluation {
  findings: Finding[];
  note: string;
  amounts?: CloseAmounts;
}
export interface WorkflowState {
  caseId: string;
  stepIndex: number;
  selectedSourceId: string | null;
}
export interface PlayerState {
  activeWorkflow: WorkflowId;
  workflows: Record<WorkflowId, WorkflowState>;
  isPlaying: boolean;
  overlay: "none" | "discovery" | "research";
}
