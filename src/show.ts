import { KINDS, NAMES, type Entry } from "./entries.ts";
import { rupiah } from "./money.ts";
import { balance, effect, perMonth, spentOn } from "./totals.ts";

export function describe(entry: Entry): string {
  switch (entry.type) {
    case "expense":
      return entry.note ? `${entry.what} (${entry.note})` : entry.what;
    case "income":
      return `From: ${entry.from}`;
  }
}

// The number in front is the one that `remove` wants, so it does not change when you look at one month.
export function list(entries: Entry[], month = ""): string {
  return entries
    .map((entry, index) => ({ entry, number: index + 1 }))
    .filter(({ entry }) => entry.date.startsWith(month))
    .map(({ entry, number }) => {
      const amount = rupiah(effect(entry)).padStart(14);
      return `${String(number).padStart(3)}  ${entry.date}  ${describe(entry).padEnd(24)}${amount}`;
    })
    .join("\n");
}

export function totals(entries: Entry[]): string {
  const kinds = KINDS.map((kind) => `${NAMES[kind].padEnd(12)}${rupiah(spentOn(entries, kind)).padStart(14)}`);
  return [...kinds, `${"Left".padEnd(12)}${rupiah(balance(entries)).padStart(14)}`].join("\n");
}

export function months(entries: Entry[]): string {
  return [...perMonth(entries)]
    .toSorted(([a], [b]) => a.localeCompare(b))
    .map(([month, entries]) => `${month}  ${rupiah(balance(entries)).padStart(14)}`)
    .join("\n");
}
