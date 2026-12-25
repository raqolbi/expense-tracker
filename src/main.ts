#!/usr/bin/env node
import { readCommand } from "./command.ts";
import { run } from "./run.ts";
import { load, save } from "./store.ts";

const PATH = process.env.MONEY_FILE ?? "money.json";
const today = new Date().toLocaleDateString("sv-SE"); // the Swedish way is 2026-12-25

const command = readCommand(process.argv.slice(2), today);

if (command.ok) {
  const { text, entries } = run(command.value, await load(PATH));
  if (entries) await save(PATH, entries);
  console.log(text);
} else {
  console.error(command.problem);
  process.exitCode = 1;
}
