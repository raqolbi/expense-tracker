function rupiah(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

function verdict(total: number, budget: number): string {
  if (total > budget) return `That is ${rupiah(total - budget)} too much.`;
  if (total === budget) return "Exactly enough.";
  return `There is ${rupiah(budget - total)} left.`;
}

const total = 28000 + 7000 + 32000;

console.log(`Spent today: ${rupiah(total)}`);
console.log(verdict(total, 50000));
