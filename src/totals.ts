import type { Entry, Kind } from "./entries.ts";

export const effect = (entry: Entry) => (entry.type === "income" ? entry.amount : -entry.amount);

export const balance = (entries: Entry[]) => entries.reduce((total, entry) => total + effect(entry), 0);

export function spentOn(entries: Entry[], kind: Kind): number {
  let total = 0;
  for (const entry of entries) {
    if (entry.type === "expense" && entry.kind === kind) total += entry.amount;
  }
  return total;
}
