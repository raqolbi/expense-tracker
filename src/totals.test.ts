import assert from "node:assert/strict";
import { test } from "node:test";
import { KINDS } from "./entries.ts";
import { sample } from "./sample.ts";
import { balance, spentOn } from "./totals.ts";

test("December of Dewi", () => {
  assert.equal(balance(sample), 760000);
  assert.deepEqual(KINDS.map((kind) => spentOn(sample, kind)), [78000, 112000, 800000]);
});

test("nothing is zero", () => {
  assert.equal(balance([]), 0);
});
