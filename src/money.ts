export function rupiah(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}
