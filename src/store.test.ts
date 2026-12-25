import assert from "node:assert/strict";
import { mkdtemp, readdir, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { sample } from "./sample.ts";
import { load, save } from "./store.ts";

const folder = await mkdtemp(join(tmpdir(), "money-"));

test("no file is an empty list, and what was saved comes back", async () => {
  const path = join(folder, "money.json");
  assert.deepEqual(await load(path), []);
  await save(path, sample);
  assert.deepEqual(await load(path), sample);
  assert.deepEqual(await readdir(folder), ["money.json"]);
});

test("a broken file is not an empty list", async () => {
  const path = join(folder, "broken.json");
  await writeFile(path, '[{ "type": "expense",');
  await assert.rejects(load(path), SyntaxError);
  await writeFile(path, '[{ "type": "expense" }]');
  await assert.rejects(load(path), /entry 1 has no valid date/);
});
