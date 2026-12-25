import { HELP, type Command } from "./command.ts";
import type { Entry } from "./entries.ts";
import { describe, list, months, totals } from "./show.ts";

export type Outcome = {
  text: string;
  // Only there when something has to be saved.
  entries?: Entry[];
};

const inMonth = (entries: Entry[], month = "") => entries.filter((entry) => entry.date.startsWith(month));

export function run(command: Command, entries: Entry[]): Outcome {
  switch (command.name) {
    case "help":
      return { text: HELP };
    case "list":
      return { text: list(entries, command.month) || "Nothing yet." };
    case "totals":
      return { text: totals(inMonth(entries, command.month)) };
    case "months":
      return { text: months(entries) || "Nothing yet." };
    case "add":
      return { text: `Written down: ${describe(command.entry)}`, entries: [...entries, command.entry] };
    case "remove": {
      const entry = entries[command.number - 1];
      if (!entry) return { text: `There is no number ${command.number}.` };
      return { text: `Removed: ${describe(entry)}`, entries: entries.toSpliced(command.number - 1, 1) };
    }
    case "change": {
      const entry = entries[command.number - 1];
      if (!entry) return { text: `There is no number ${command.number}.` };
      const changed: Entry = { ...entry, ...command.changes };
      return { text: `Changed: ${describe(changed)}`, entries: entries.with(command.number - 1, changed) };
    }
  }
}
