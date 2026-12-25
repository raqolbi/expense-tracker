import type { Entry } from "./entries.ts";

// December of Dewi, who does not exist.
export const sample: Entry[] = [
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
