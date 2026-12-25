import { good, wrong, type Result } from "./result.ts";

export function rupiah(amount: number): string {
  // This can only happen if we made a mistake ourselves. "Rp NaN" would hide it.
  if (!Number.isSafeInteger(amount)) throw new Error(`rupiah: ${amount} is not a whole number`);
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

// "28000" and "28.000" are both twenty-eight thousand. Everything else is a question for the person who typed it.
export function readAmount(text: string): Result<number> {
  const typed = text.trim();
  if (!/^(\d+|\d{1,3}(\.\d{3})+)$/.test(typed)) {
    return wrong(`"${typed}" is not an amount. Type for example 28000 or 28.000.`);
  }
  const value = Number(typed.replaceAll(".", ""));
  if (value === 0) return wrong("An amount of zero is not worth writing down.");
  if (!Number.isSafeInteger(value)) return wrong("That is more money than this program can count.");
  return good(value);
}
