export const KINDS = ["food", "transport", "rent"] as const;
export type Kind = (typeof KINDS)[number];

export const NAMES: Record<Kind, string> = {
  food: "Food",
  transport: "Transport",
  rent: "Rent",
};

export type Expense = {
  type: "expense";
  date: string;
  what: string;
  amount: number;
  kind: Kind;
  note?: string;
};

export type Income = {
  type: "income";
  date: string;
  from: string;
  amount: number;
};

export type Entry = Expense | Income;

// What may be corrected afterwards: whatever an expense and an income both have.
export type Changes = Partial<Pick<Entry, "date" | "amount">>;
