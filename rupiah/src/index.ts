export type Result<T> = { ok: true; value: T } | { ok: false; problem: string };

/** `28000` becomes `Rp 28.000`. Throws if the amount is not a whole number. */
export function rupiah(amount: number): string {
  if (!Number.isSafeInteger(amount)) throw new Error(`rupiah: ${amount} is not a whole number`);
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

/** Reads `28000`, `28.000` and `Rp 28.000`. Everything else comes back with a problem. */
export function readRupiah(text: string): Result<number> {
  const typed = text.trim().replace(/^Rp\.?\s*/i, "");
  if (!/^(\d+|\d{1,3}(\.\d{3})+)$/.test(typed)) return { ok: false, problem: `"${text}" is not an amount` };
  const value = Number(typed.replaceAll(".", ""));
  return Number.isSafeInteger(value) ? { ok: true, value } : { ok: false, problem: "too large" };
}
