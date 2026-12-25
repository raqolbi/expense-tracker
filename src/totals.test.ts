import assert from "node:assert/strict";
import { test } from "node:test";
import { KINDS } from "./entries.ts";
import { sample } from "./sample.ts";
import { balance, perMonth, spentOn, sumBy } from "./totals.ts";

test("December of Dewi", () => {
  assert.equal(balance(sample), 760000);
  assert.deepEqual(KINDS.map((kind) => spentOn(sample, kind)), [78000, 112000, 800000]);
});

test("nothing is zero", () => {
  assert.equal(balance([]), 0);
});

test("adding up something else than money", () => {
  assert.equal(sumBy(["rice", "eggs", "tea"], (word) => word.length), 11);
});

test("each entry is in exactly one month", () => {
  const months = perMonth([...sample, { type: "income", date: "2027-01-01", from: "Parents", amount: 1500000 }]);
  assert.deepEqual([...months.keys()], ["2026-12", "2027-01"]);
  assert.equal(sumBy(months.values(), (entries) => entries.length), sample.length + 1);
});
