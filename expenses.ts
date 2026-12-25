type Expense = {
  date: string;
  what: string;
  amount: number;
  kind: string;
  note?: string;
};

const expenses: Expense[] = [
  { date: "2026-12-01", what: "Room", amount: 800000, kind: "rent" },
  { date: "2026-12-02", what: "Rice and eggs", amount: 28000, kind: "food" },
  { date: "2026-12-02", what: "Bus", amount: 7000, kind: "transport" },
  { date: "2026-12-02", what: "Coffee with Sari", amount: 32000, kind: "food" },
  { date: "2026-12-05", what: "Motorbike taxi", amount: 15000, kind: "transport" },
  { date: "2026-12-07", what: "Fried noodles", amount: 18000, kind: "food" },
  { date: "2026-12-19", what: "Train home", amount: 90000, kind: "transport", note: "Christmas" },
];

function rupiah(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

function line(expense: Expense): string {
  const note = expense.note ? `  (${expense.note})` : "";
  return `${expense.date}  ${expense.what.padEnd(18)}${rupiah(expense.amount).padStart(12)}${note}`;
}

function largest(expenses: Expense[]): Expense | undefined {
  return expenses.toSorted((a, b) => b.amount - a.amount)[0];
}

const sum = (expenses: Expense[]) => expenses.reduce((total, expense) => total + expense.amount, 0);

const ofKind = (kind: string) => expenses.filter((expense) => expense.kind === kind);

console.log(expenses.map(line).join("\n"));
console.log(`Together: ${rupiah(sum(expenses))}`);

for (const kind of ["food", "transport", "rent"]) {
  console.log(`${kind}: ${rupiah(sum(ofKind(kind)))}`);
}

const most = largest(ofKind("food"));
console.log(`Most expensive food: ${most?.what ?? "nothing"}`);
