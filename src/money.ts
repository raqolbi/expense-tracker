export function rupiah(amount: number): string {
  // This can only happen if we made a mistake ourselves. "Rp NaN" would hide it.
  if (!Number.isSafeInteger(amount)) throw new Error(`rupiah: ${amount} is not a whole number`);
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

export type ReadAmount = { ok: true; value: number } | { ok: false; problem: string };

// "28000" and "28.000" are both twenty-eight thousand. Everything else is a question for the person who typed it.
export function readAmount(text: string): ReadAmount {
  const typed = text.trim();
  if (!/^(\d+|\d{1,3}(\.\d{3})+)$/.test(typed)) {
    return { ok: false, problem: `"${typed}" is not an amount. Type for example 28000 or 28.000.` };
  }
  const value = Number(typed.replaceAll(".", ""));
  if (value === 0) return { ok: false, problem: "An amount of zero is not worth writing down." };
  if (!Number.isSafeInteger(value)) return { ok: false, problem: "That is more money than this program can count." };
  return { ok: true, value };
}
