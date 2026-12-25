import { readEntries } from "../src/check.ts";
import type { Entry } from "../src/entries.ts";
import { good, wrong, type Result } from "../src/result.ts";

const KEY = "money";

export function remember(entries: Entry[]): void {
  localStorage.setItem(KEY, JSON.stringify(entries));
}

export function recall(): Result<Entry[]> {
  const text = localStorage.getItem(KEY);
  if (text === null) return good([]);
  try {
    const data: unknown = JSON.parse(text);
    return good(readEntries(data));
  } catch (error) {
    // Put it aside. Starting again with an empty list would overwrite it.
    localStorage.setItem(`${KEY}-broken`, text);
    return wrong(`What was saved here cannot be read: ${error instanceof Error ? error.message : error}`);
  }
}
