import { KINDS, type Entry, type Kind } from "./entries.ts";

export type ReadEntry = { ok: true; value: Entry } | { ok: false; problem: string };

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isText = (value: unknown): value is string => typeof value === "string" && value.trim() !== "";

const isAmount = (value: unknown): value is number => typeof value === "number" && Number.isSafeInteger(value) && value > 0;

const isKind = (value: unknown): value is Kind => KINDS.some((kind) => kind === value);

// 2026-12-25, and a day that exists: 2026-02-31 does not come back as itself.
export function isDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

export function readEntry(value: unknown): ReadEntry {
  const wrong = (problem: string): ReadEntry => ({ ok: false, problem });

  if (!isObject(value)) return wrong("is not an object");
  const { type, date, amount, what, from, kind, note } = value;
  if (!isDate(date)) return wrong("has no valid date");
  if (!isAmount(amount)) return wrong("has no valid amount");

  if (type === "income") {
    if (!isText(from)) return wrong("does not say who the money is from");
    return { ok: true, value: { type, date, from, amount } };
  }
  if (type === "expense") {
    if (!isText(what)) return wrong("does not say what it was for");
    if (!isKind(kind)) return wrong(`has to be one of these kinds: ${KINDS.join(", ")}`);
    if (note === undefined) return { ok: true, value: { type, date, what, amount, kind } };
    if (!isText(note)) return wrong("has a note that is not a text");
    return { ok: true, value: { type, date, what, amount, kind, note } };
  }
  return wrong("is not an expense and not an income");
}

export function readEntries(value: unknown): Entry[] {
  if (!Array.isArray(value)) throw new Error("this is not a list of entries");
  return value.map((one: unknown, index) => {
    const read = readEntry(one);
    if (!read.ok) throw new Error(`entry ${index + 1} ${read.problem}`);
    return read.value;
  });
}
