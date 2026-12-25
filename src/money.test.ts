import assert from "node:assert/strict";
import { test } from "node:test";
import { readAmount, rupiah } from "./money.ts";

test("with and without dots", () => {
  assert.deepEqual(readAmount("28000"), { ok: true, value: 28000 });
  assert.deepEqual(readAmount(" 1.500.000 "), { ok: true, value: 1500000 });
});

test("what is not an amount", () => {
  for (const text of ["", "0", "-5", "28,5", "28.00", "1.5", "28k", "Rp 28000", "9".repeat(20)]) {
    assert.equal(readAmount(text).ok, false, text);
  }
});

test("what we show, we can read back", () => {
  for (const amount of [1, 999, 1000, 28000, 1500000]) {
    assert.deepEqual(readAmount(rupiah(amount).replace("Rp ", "")), { ok: true, value: amount });
  }
});
