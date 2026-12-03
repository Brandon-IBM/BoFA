import type { ServicingCase } from "../domain/types";
import { source } from "./source";

function servicing(id: string, expires: string, hasRegister: boolean): ServicingCase {
  const caseId = `SRV-${id}`;
  const asOf = "2026-03-15";
  const organization = id === "031" ? "Demo organization A" : "Demo organization B";
  return {
    workflow: "servicing", id: caseId, label: organization, asOf,
    request: source(`REQ-${id}`, caseId, "Contact-update request", "request", { requestType: "Organization-contact update", organization, asOf }),
    authorization: source(`AUTH-${id}`, caseId, "Authorization", "authorization", { expires, organization }),
    register: hasRegister ? source(`REG-${id}`, caseId, "Supporting register", "register", { organization, asOf }) : undefined,
  };
}
export const servicingCases: ServicingCase[] = [
  servicing("031", "2026-02-28", false),
  servicing("032", "2026-12-31", true),
];
