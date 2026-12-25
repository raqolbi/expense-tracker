import assert from "node:assert/strict";
import { test } from "node:test";
import { readCommand, type Command } from "./command.ts";
import { run } from "./run.ts";
import { sample } from "./sample.ts";
import { balance } from "./totals.ts";

const TODAY = "2026-12-25";

function understood(...args: string[]): Command {
  const command = readCommand(args, TODAY);
  assert.ok(command.ok, command.ok ? "" : command.problem);
  return command.value;
}

test("adding something, today", () => {
  const command = understood("add", "Fried noodles", "18.000", "--kind", "food");
  assert.deepEqual(command, {
    name: "add",
    entry: { type: "expense", date: TODAY, what: "Fried noodles", amount: 18000, kind: "food" },
  });
  const { entries } = run(command, sample);
  assert.equal(entries?.length, sample.length + 1);
  assert.equal(balance(entries ?? []), balance(sample) - 18000);
});

test("removing takes the number from the list, also when it shows one month", () => {
  assert.match(run(understood("list", "--month", "2026-12"), sample).text, / 9 {2}2026-12-19/);
  const { text, entries } = run(understood("remove", "9"), sample);
  assert.match(text, /Train home/);
  assert.equal(entries?.length, sample.length - 1);
  assert.equal(run(understood("remove", "99"), sample).entries, undefined);
});

test("looking does not save anything", () => {
  for (const name of ["help", "list", "totals", "months"]) assert.equal(run(understood(name), sample).entries, undefined);
});

test("what we do not understand, we say", () => {
  const cases: [args: string[], problem: RegExp][] = [
    [["ad", "Coffee", "5000"], /do not know "ad"/],
    [["add", "Coffee", "5k", "--kind", "food"], /5k/],
    [["add", "Coffee", "5000"], /food, transport, rent/],
    [["add", "Coffee", "5000", "--kin", "food"], /--kin/],
    [["add", "Coffee", "5000", "--kind", "food", "--date", "2026-02-31"], /date/],
    [["list", "--month", "december"], /2026-12/],
    [["remove", "first"], /remove 3/],
  ];
  for (const [args, problem] of cases) {
    const command = readCommand(args, TODAY);
    assert.ok(!command.ok, args.join(" "));
    assert.match(command.problem, problem);
  }
});

test("changing an amount leaves everything else as it was", () => {
  const { entries } = run(understood("change", "3", "--amount", "30.000"), sample);
  assert.deepEqual(entries?.[2], { ...sample[2], amount: 30000 });
  assert.equal(entries?.length, sample.length);
  assert.equal(sample[2]?.amount, 28000);
  for (const args of [["change", "3"], ["change", "3", "--amount", "x"], ["change", "3", "--date", "today"], ["change"]]) {
    assert.equal(readCommand(args, TODAY).ok, false, args.join(" "));
  }
});
