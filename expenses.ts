const KINDS = ["food", "transport", "rent"] as const;
type Kind = (typeof KINDS)[number];

const NAMES: Record<Kind, string> = {
  food: "Food",
  transport: "Transport",
  rent: "Rent",
};

type Expense = {
  type: "expense";
  date: string;
  what: string;
  amount: number;
  kind: Kind;
  note?: string;
};

type Income = {
  type: "income";
  date: string;
  from: string;
  amount: number;
};

type Entry = Expense | Income;

const entries: Entry[] = [
  { type: "income", date: "2026-12-01", from: "Parents", amount: 1500000 },
  { type: "expense", date: "2026-12-01", what: "Room", amount: 800000, kind: "rent" },
  { type: "expense", date: "2026-12-02", what: "Rice and eggs", amount: 28000, kind: "food" },
  { type: "expense", date: "2026-12-02", what: "Bus", amount: 7000, kind: "transport" },
  { type: "expense", date: "2026-12-02", what: "Coffee with Sari", amount: 32000, kind: "food" },
  { type: "expense", date: "2026-12-05", what: "Motorbike taxi", amount: 15000, kind: "transport" },
  { type: "expense", date: "2026-12-07", what: "Fried noodles", amount: 18000, kind: "food" },
  { type: "income", date: "2026-12-12", from: "Tutoring", amount: 250000 },
  { type: "expense", date: "2026-12-19", what: "Train home", amount: 90000, kind: "transport", note: "Christmas" },
];

function rupiah(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

function describe(entry: Entry): string {
  switch (entry.type) {
    case "expense":
      return entry.note ? `${entry.what} (${entry.note})` : entry.what;
    case "income":
      return `From: ${entry.from}`;
  }
}

const effect = (entry: Entry) => (entry.type === "income" ? entry.amount : -entry.amount);

const balance = (entries: Entry[]) => entries.reduce((total, entry) => total + effect(entry), 0);

function spentOn(kind: Kind): number {
  let total = 0;
  for (const entry of entries) {
    if (entry.type === "expense" && entry.kind === kind) total += entry.amount;
  }
  return total;
}

for (const entry of entries) {
  console.log(`${entry.date}  ${describe(entry).padEnd(24)}${rupiah(effect(entry)).padStart(14)}`);
}
for (const kind of KINDS) {
  console.log(`${NAMES[kind]}: ${rupiah(spentOn(kind))}`);
}
console.log(`Left: ${rupiah(balance(entries))}`);
