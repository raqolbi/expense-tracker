import { KINDS, NAMES, type Entry } from "./entries.ts";
import { rupiah } from "./money.ts";
import { balance, effect, spentOn } from "./totals.ts";

export function describe(entry: Entry): string {
  switch (entry.type) {
    case "expense":
      return entry.note ? `${entry.what} (${entry.note})` : entry.what;
    case "income":
      return `From: ${entry.from}`;
  }
}

export function list(entries: Entry[]): string {
  return entries
    .map((entry) => `${entry.date}  ${describe(entry).padEnd(24)}${rupiah(effect(entry)).padStart(14)}`)
    .join("\n");
}

export function totals(entries: Entry[]): string {
  const kinds = KINDS.map((kind) => `${NAMES[kind].padEnd(12)}${rupiah(spentOn(entries, kind)).padStart(14)}`);
  return [...kinds, `${"Left".padEnd(12)}${rupiah(balance(entries)).padStart(14)}`].join("\n");
}
