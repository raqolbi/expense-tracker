import { readFile, rename, writeFile } from "node:fs/promises";
import { readEntries } from "./check.ts";
import type { Entry } from "./entries.ts";

export async function load(path: string): Promise<Entry[]> {
  try {
    const data: unknown = JSON.parse(await readFile(path, "utf8"));
    return readEntries(data);
  } catch (error) {
    // No file yet: this is the first time.
    if (error instanceof Error && "code" in error && error.code === "ENOENT") return [];
    throw error;
  }
}

// First completely into a new file, and only then in the place of the old one.
// If the power goes out while writing, the old one is still there.
export async function save(path: string, entries: Entry[]): Promise<void> {
  const next = `${path}.new`;
  await writeFile(next, `${JSON.stringify(entries, null, 2)}\n`);
  await rename(next, path);
}
