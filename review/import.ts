import { readEntry } from "../src/check.ts";
import type { Entry } from "../src/entries.ts";
import { readAmount } from "../src/money.ts";
import { good, wrong, type Result } from "../src/result.ts";

function readLine(line: string): Result<Entry> {
  const cells = line.split(",");
  if (cells.length !== 4) return wrong(`has ${cells.length} columns, and not 4`);
  const [date, what, typed = "", kind] = cells;
  const amount = readAmount(typed);
  if (!amount.ok) return amount;
  return readEntry({ type: "expense", date, what, amount: amount.value, kind });
}

// All of it or nothing. Half an import is worse than none, because nobody remembers which half.
export function importEntries(text: string): Result<Entry[]> {
  const [, ...lines] = text.trimEnd().split(/\r?\n/);
  const entries: Entry[] = [];
  const problems: string[] = [];
  for (const [index, line] of lines.entries()) {
    const read = readLine(line);
    if (read.ok) entries.push(read.value);
    else problems.push(`Line ${index + 2}: ${read.problem}`);
  }
  return problems.length > 0 ? wrong(problems.join("\n")) : good(entries);
}
