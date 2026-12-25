// One line per goal: name;price;shop
export function readGoals(text) {
  return text
    .trim()
    .split("\n")
    .map((line) => {
      const [name, price, shop] = line.split(";");
      return { name, price, shop };
    });
}

export function describe(goal) {
  return `${goal.name} (${goal.shop.toUpperCase()})`;
}

export function weeks(goal, saved, perWeek) {
  return Math.ceil((goal.price - saved) / perWeek);
}

export function together(goals) {
  return goals.reduce((total, goal) => total + goal.price, 0);
}
