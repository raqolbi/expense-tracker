import { parseArgs } from "node:util";
import { isDate, readEntry } from "./check.ts";
import type { Changes, Entry } from "./entries.ts";
import { readAmount } from "./money.ts";
import { good, wrong, type Result } from "./result.ts";

export type Command =
  | { name: "list"; month?: string }
  | { name: "totals"; month?: string }
  | { name: "months" }
  | { name: "add"; entry: Entry }
  | { name: "remove"; number: number }
  | { name: "change"; number: number; changes: Changes }
  | { name: "help" };

export const HELP = `What you can do:

  add "Fried noodles" 18.000 --kind food
  income Parents 1.500.000
  list
  totals --month 2026-12
  months
  remove 3
  change 3 --amount 20.000

With add and income: --date 2026-12-25, otherwise it is today.
With add: --note "a few words".`;

function readArgs(args: string[]) {
  return parseArgs({
    args,
    allowPositionals: true,
    options: {
      kind: { type: "string" },
      date: { type: "string" },
      note: { type: "string" },
      amount: { type: "string" },
      month: { type: "string" },
    },
  });
}

type Options = ReturnType<typeof readArgs>["values"];

function readChanges({ date, amount }: Options): Result<Changes> {
  const changes: Changes = {};
  if (date !== undefined) {
    if (!isDate(date)) return wrong("A date looks like this: 2026-12-25");
    changes.date = date;
  }
  if (amount !== undefined) {
    const read = readAmount(amount);
    if (!read.ok) return read;
    changes.amount = read.value;
  }
  return Object.keys(changes).length > 0 ? good(changes) : wrong("What has to change? For example: change 3 --amount 20.000");
}

function readNumber(text: string | undefined, example: string): Result<number> {
  const number = Number(text);
  return Number.isInteger(number) && number > 0 ? good(number) : wrong(`Which one? For example: ${example}`);
}

// today comes from outside, so that a test can decide which day it is.
export function readCommand(args: string[], today: string): Result<Command> {
  let read;
  try {
    read = readArgs(args);
  } catch (error) {
    return wrong(error instanceof Error ? error.message : String(error));
  }
  const { values, positionals } = read;
  const [name = "help", ...rest] = positionals;

  switch (name) {
    case "help":
    case "months":
      return good({ name });

    case "list":
    case "totals":
      if (values.month === undefined) return good({ name });
      if (!isDate(`${values.month}-01`)) return wrong("A month looks like this: 2026-12");
      return good({ name, month: values.month });

    case "add":
    case "income": {
      const [text = "", typed = ""] = rest;
      const amount = readAmount(typed);
      if (!amount.ok) return wrong(amount.problem);
      const date = values.date ?? today;
      const entry = readEntry(
        name === "income"
          ? { type: "income", date, from: text, amount: amount.value }
          : { type: "expense", date, what: text, amount: amount.value, kind: values.kind, note: values.note },
      );
      return entry.ok ? good({ name: "add", entry: entry.value }) : wrong(`This entry ${entry.problem}.`);
    }

    case "remove": {
      const number = readNumber(rest[0], "remove 3");
      return number.ok ? good({ name, number: number.value }) : number;
    }

    case "change": {
      const number = readNumber(rest[0], "change 3 --amount 20.000");
      if (!number.ok) return number;
      const changes = readChanges(values);
      return changes.ok ? good({ name, number: number.value, changes: changes.value }) : changes;
    }

    default:
      return wrong(`I do not know "${name}".`);
  }
}
