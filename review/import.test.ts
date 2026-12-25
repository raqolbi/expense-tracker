import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { importEntries } from "./import.ts";

test("a good file, also one from Windows", () => {
  const read = importEntries("date,what,amount,kind\r\n2026-12-20,Shampoo,24.500,food\r\n");
  assert.deepEqual(read, {
    ok: true,
    value: [{ type: "expense", date: "2026-12-20", what: "Shampoo", amount: 24500, kind: "food" }],
  });
});

test("every line that is wrong is mentioned, and nothing is imported", async () => {
  const read = importEntries(await readFile(new URL("bank.csv", import.meta.url), "utf8"));
  assert.ok(!read.ok);
  assert.match(read.problem, /^Line 3: has 5 columns.*\nLine 4: .*food, transport, rent$/);
});
