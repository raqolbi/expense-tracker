import { parseArgs } from "node:util";
import { isDate, readEntry } from "./check.ts";
import type { Entry } from "./entries.ts";
import { readAmount } from "./money.ts";

export type Command =
  | { name: "list"; month?: string }
  | { name: "totals"; month?: string }
  | { name: "add"; entry: Entry }
  | { name: "remove"; number: number }
  | { name: "help" };

export type ReadCommand = { ok: true; value: Command } | { ok: false; problem: string };

export const HELP = `What you can do:

  add "Fried noodles" 18.000 --kind food
  income Parents 1.500.000
  list
  totals --month 2026-12
  remove 3

With add and income: --date 2026-12-25, otherwise it is today.
With add: --note "a few words".`;

const wrong = (problem: string): ReadCommand => ({ ok: false, problem });

function readArgs(args: string[]) {
  return parseArgs({
    args,
    allowPositionals: true,
    options: {
      kind: { type: "string" },
      date: { type: "string" },
      note: { type: "string" },
      month: { type: "string" },
    },
  });
}

// today comes from outside, so that a test can decide which day it is.
export function readCommand(args: string[], today: string): ReadCommand {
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
      return { ok: true, value: { name } };

    case "list":
    case "totals":
      if (values.month === undefined) return { ok: true, value: { name } };
      if (!isDate(`${values.month}-01`)) return wrong("A month looks like this: 2026-12");
      return { ok: true, value: { name, month: values.month } };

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
      return entry.ok ? { ok: true, value: { name: "add", entry: entry.value } } : wrong(`This entry ${entry.problem}.`);
    }

    case "remove": {
      const number = Number(rest[0]);
      return Number.isInteger(number) && number > 0 ? { ok: true, value: { name, number } } : wrong("Which one? For example: remove 3");
    }

    default:
      return wrong(`I do not know "${name}".`);
  }
}
