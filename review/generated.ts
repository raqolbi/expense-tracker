// An example of what you get when you ask for "a function that imports expenses from a CSV file".
// It passes the type check. Part 24 is about what is wrong with it. Do not use it.
import { readFile } from "node:fs/promises";
import type { Entry, Kind } from "../src/entries.ts";

export async function importEntries(path: any): Promise<Entry[]> {
  try {
    const content = await readFile(path, "utf8");
    const rows = content.split("\n").slice(1);

    return rows.map((row) => {
      const [date, what, amount, kind] = row.split(",");

      return {
        type: "expense",
        date: date!,
        what: what!,
        amount: parseInt(amount!),
        kind: (kind as Kind) || "food",
      };
    });
  } catch (error) {
    console.error("Failed to import entries:", error);
    return [];
  }
}
