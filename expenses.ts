function rupiah(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

function sum(amounts: number[]): number {
  let total = 0;
  for (const amount of amounts) {
    total += amount;
  }
  return total;
}

function verdict(total: number, budget: number): string {
  if (total > budget) return `That is ${rupiah(total - budget)} too much.`;
  if (total === budget) return "Exactly enough.";
  return `There is ${rupiah(budget - total)} left.`;
}

const amounts = [28000, 7000, 32000];

for (const amount of amounts) {
  console.log(rupiah(amount));
}
console.log(`Spent today: ${rupiah(sum(amounts))}`);
console.log(verdict(sum(amounts), 50000));
