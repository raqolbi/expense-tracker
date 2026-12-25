import type { Entry, Kind } from "./entries.ts";

export const effect = (entry: Entry) => (entry.type === "income" ? entry.amount : -entry.amount);

// Adds up anything, as long as you say what the amount of one thing is.
export const sumBy = <T>(items: Iterable<T>, amountOf: (item: T) => number): number => {
  let total = 0;
  for (const item of items) total += amountOf(item);
  return total;
};

export const balance = (entries: Entry[]) => sumBy(entries, effect);

export const spentOn = (entries: Entry[], kind: Kind) =>
  sumBy(entries, (entry) => (entry.type === "expense" && entry.kind === kind ? entry.amount : 0));

export const perMonth = (entries: Entry[]) => Map.groupBy(entries, (entry) => entry.date.slice(0, 7));
