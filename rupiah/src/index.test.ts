import assert from "node:assert/strict";
import { test } from "node:test";
import { readRupiah, rupiah } from "./index.ts";

test("what we show, we can read back", () => {
  for (const amount of [0, 1, 999, 1000, 28000, 1500000]) {
    assert.deepEqual(readRupiah(rupiah(amount)), { ok: true, value: amount });
  }
});

test("what is not an amount", () => {
  for (const text of ["", "Rp", "28,5", "28.00", "-5", "28k"]) assert.equal(readRupiah(text).ok, false, text);
  assert.throws(() => rupiah(0.5), /whole number/);
});
