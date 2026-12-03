import { describe, expect, it } from "vitest";
import { releaseCases } from "../src/data/release";
import { closeCases } from "../src/data/close";
import { servicingCases } from "../src/data/servicing";
import { workflows, workflowIds, sourcesFor, slotsFor } from "../src/data/workflows";
import { fieldDisplay, fieldLabel } from "../src/data/source";
import { evaluate } from "../src/domain/evaluate";
import { evaluateRelease } from "../src/domain/evaluateRelease";
import { evaluateClose } from "../src/domain/evaluateClose";
import { evaluateServicing } from "../src/domain/evaluateServicing";

describe("release readiness", () => {
  it("derives the two release exceptions and traces them to evidence", () => {
    const result = evaluateRelease(releaseCases[0]);
    const flags = result.findings.filter((f) => f.status === "flag");
    expect(flags.map((f) => f.title).sort()).toEqual(["Evidence missing", "Version mismatch"]);
    expect(flags.find((f) => f.ruleId === "evaluation-version")?.sourceIds).toEqual(["MAN-014", "EVAL-014"]);
    expect(flags.find((f) => f.ruleId === "required-rollback")?.missingSlotIds).toEqual(["rollback"]);
  });
  it("keeps a clean packet at human review, never authorizing release", () => {
    const result = evaluateRelease(releaseCases[1]);
    expect(result.findings.every((f) => f.status === "pass")).toBe(true);
    expect(result.note).toContain("Ready for human review");
  });
  it("evaluates changed source values rather than case IDs", () => {
    const c = structuredClone(releaseCases[1]);
    c.evaluation!.fields.result = "fail";
    c.owner!.fields.name = " ";
    c.evaluation!.fields.version = "9.1";
    expect(evaluateRelease(c).findings.filter((f) => f.status === "flag").map((f) => f.ruleId)).toEqual(["evaluation-version", "evaluation-result", "named-owner"]);
    delete c.evaluation;
    delete c.owner;
    expect(evaluateRelease(c).findings.filter((f) => f.status === "flag").map((f) => f.ruleId)).toEqual(["required-evaluation", "required-owner"]);
  });
});

describe("close reconciliation in integer cents", () => {
  it("does not double-count the unsupported amount in the unexplained residual", () => {
    const result = evaluateClose(closeCases[0]);
    expect(result.amounts).toEqual({ variance: 12_000_000, documented: 11_000_000, backed: 8_000_000, unsupported: 3_000_000, unexplained: 1_000_000 });
    expect(result.note).toContain("$30,000 unsupported");
    expect(result.note).toContain("Residual unexplained: $10,000");
    expect(result.findings.find((f) => f.title === "Unsupported: $30,000")?.missingSlotIds).toEqual(["support-ADJ-021B"]);
  });
  it("reconciles the clean case exactly", () => {
    const result = evaluateClose(closeCases[1]);
    expect(result.amounts).toEqual({ variance: 4_000_000, documented: 4_000_000, backed: 4_000_000, unsupported: 0, unexplained: 0 });
    expect(result.findings.every((f) => f.status === "pass")).toBe(true);
  });
  it("preserves cents and signed over-explanation without rounding", () => {
    const c = structuredClone(closeCases[1]);
    c.actual.fields.amountCents += 1;
    expect(evaluateClose(c).amounts?.unexplained).toBe(1);
    expect(evaluateClose(c).note).toContain("$0.01");
    c.adjustments[0].record.fields.amountCents += 2;
    expect(evaluateClose(c).amounts?.unexplained).toBe(-1);
  });
});

describe("servicing completeness", () => {
  it("flags expiry against the fixed case date and the absent register", () => {
    const flags = evaluateServicing(servicingCases[0]).findings.filter((f) => f.status === "flag");
    expect(flags.map((f) => f.title).sort()).toEqual(["Authorization expired", "Evidence missing"]);
    expect(flags.find((f) => f.ruleId === "authorization-current")?.detail).toContain("2026-03-15");
  });
  it("recognizes a complete packet and treats expiry on the as-of date as current", () => {
    expect(evaluateServicing(servicingCases[1]).findings.every((f) => f.status === "pass")).toBe(true);
    const c = structuredClone(servicingCases[1]);
    c.authorization!.fields.expires = c.asOf;
    expect(evaluateServicing(c).findings.every((f) => f.status === "pass")).toBe(true);
    delete c.authorization;
    expect(evaluateServicing(c).findings.find((f) => f.ruleId === "required-authorization")?.status).toBe("flag");
  });
});

describe("fixture integrity", () => {
  for (const workflow of workflowIds) {
    for (const c of workflows[workflow].cases) {
      it(`${c.id}: every finding has real evidence or an explicit missing slot`, () => {
        const sources = sourcesFor(c);
        const slots = slotsFor(c);
        for (const f of evaluate(c).findings) {
          expect(f.sourceIds.length + f.missingSlotIds.length).toBeGreaterThan(0);
          for (const id of f.sourceIds) expect(sources.some((s) => s.id === id)).toBe(true);
          for (const id of f.missingSlotIds) expect(slots.some((s) => s.id === id && !s.sourceId)).toBe(true);
        }
        for (const s of sources) {
          expect(s.caseId).toBe(c.id);
          for (const [key, value] of Object.entries(s.fields)) expect(s.body).toContain(`${fieldLabel(key)}: ${fieldDisplay(key, value)}.`);
        }
      });
    }
  }
});
