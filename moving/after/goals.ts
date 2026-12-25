import { good, wrong, type Result } from "../../src/result.ts";

export type Goal = { name: string; price: number; shop?: string };

function readGoal(line: string): Result<Goal> {
  const [name = "", price = "", shop] = line.split(";");
  if (name === "") return wrong(`"${line}" has no name`);
  if (!/^\d+$/.test(price)) return wrong(`"${price}" is not a price, in "${line}"`);
  return good(shop ? { name, price: Number(price), shop } : { name, price: Number(price) });
}

// One line per goal: name;price;shop
export function readGoals(text: string): Goal[] {
  return text
    .trim()
    .split("\n")
    .map((line) => {
      const goal = readGoal(line);
      if (!goal.ok) throw new Error(goal.problem);
      return goal.value;
    });
}

export function describe(goal: Goal): string {
  return goal.shop ? `${goal.name} (${goal.shop.toUpperCase()})` : goal.name;
}

export function weeks(goal: Goal, saved: number, perWeek: number): number {
  return Math.max(0, Math.ceil((goal.price - saved) / perWeek));
}

export function together(goals: Goal[]): number {
  return goals.reduce((total, goal) => total + goal.price, 0);
}
