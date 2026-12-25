import assert from "node:assert/strict";
import { test } from "node:test";
import { isDate, readEntries, readEntry } from "./check.ts";
import { sample } from "./sample.ts";

const lunch = { type: "expense", date: "2026-12-02", what: "Rice and eggs", amount: 28000, kind: "food" };

test("what we save, we can read back", () => {
  assert.deepEqual(readEntries(JSON.parse(JSON.stringify(sample))), sample);
});

test("one thing wrong at a time", () => {
  const cases: [change: object, problem: RegExp][] = [
    [{ amount: "28000" }, /amount/],
    [{ amount: 0 }, /amount/],
    [{ date: "2-12-2026" }, /date/],
    [{ kind: "foood" }, /food, transport, rent/],
    [{ what: " " }, /what it was for/],
    [{ type: "gift" }, /not an expense/],
    [{ note: 5 }, /note/],
  ];
  for (const [change, problem] of cases) {
    const read = readEntry({ ...lunch, ...change });
    assert.ok(!read.ok, JSON.stringify(change));
    assert.match(read.problem, problem);
  }
});

test("things that are not even an object", () => {
  for (const value of [null, undefined, 5, "text", [lunch]]) assert.equal(readEntry(value).ok, false);
  assert.throws(() => readEntries({}), /not a list/);
  assert.throws(() => readEntries([lunch, {}]), /entry 2/);
});

test("a day that does not exist", () => {
  assert.equal(isDate("2028-02-29"), true);
  assert.equal(isDate("2026-02-29"), false);
  assert.equal(isDate("2026-13-01"), false);
});
