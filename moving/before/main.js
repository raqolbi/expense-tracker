import { describe, readGoals, together, weeks } from "./goals.js";

const goals = readGoals(`
Rice cooker;250000;Pasar Baru
Bicycle;1200000;Toko Jaya
`);

for (const goal of goals) {
  console.log(`${describe(goal)}: ${weeks(goal, 100000, 50000)} weeks`);
}
console.log(`Together: ${together(goals)}`);
