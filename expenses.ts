const budget = 50000;

const lunch = 28000;
const bus = 7000;
const coffee = 32000;
const total = lunch + bus + coffee;

console.log(`Spent today: ${total}`);

if (total > budget) {
  console.log(`That is ${total - budget} too much.`);
} else if (total === budget) {
  console.log("Exactly enough.");
} else {
  console.log(`There is ${budget - total} left.`);
}
