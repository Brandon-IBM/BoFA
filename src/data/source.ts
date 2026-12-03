import type { FieldValue, SyntheticSource } from "../domain/types";

export const fieldLabel = (key: string) =>
  key.replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase());

export const usd = (cents: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2, minimumFractionDigits: cents % 100 === 0 ? 0 : 2 }).format(cents / 100);

export function fieldDisplay(key: string, value: FieldValue): string {
  return key === "amountCents" && typeof value === "number" ? usd(value) : String(value);
}

export function source<F extends Record<string, FieldValue>>(
  id: string, caseId: string, title: string, kind: string, fields: F,
): SyntheticSource<F> {
  return {
    id, caseId, title, kind, fields,
    body: Object.entries(fields).map(([key, value]) => `${fieldLabel(key)}: ${fieldDisplay(key, value)}.`).join(" "),
  };
}
