import type { DemoCase, Evaluation } from "./types";
import { evaluateRelease } from "./evaluateRelease";
import { evaluateClose } from "./evaluateClose";
import { evaluateServicing } from "./evaluateServicing";

export function evaluate(c: DemoCase): Evaluation {
  switch (c.workflow) {
    case "release": return evaluateRelease(c);
    case "close": return evaluateClose(c);
    case "servicing": return evaluateServicing(c);
  }
}
