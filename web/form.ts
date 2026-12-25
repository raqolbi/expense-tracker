import { readEntry } from "../src/check.ts";
import type { Entry } from "../src/entries.ts";
import { readAmount } from "../src/money.ts";
import { wrong, type Result } from "../src/result.ts";

// A form gives texts and files, and only we know which field should be a text.
function text(data: FormData, name: string): string {
  const value = data.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export function readForm(data: FormData): Result<Entry> {
  const amount = readAmount(text(data, "amount"));
  if (!amount.ok) return amount;

  const type = text(data, "type");
  const said = text(data, "text");
  const entry = readEntry({
    type,
    date: text(data, "date"),
    amount: amount.value,
    ...(type === "income" ? { from: said } : { what: said, kind: text(data, "kind") }),
  });
  return entry.ok ? entry : wrong(`This entry ${entry.problem}.`);
}
