// What a function gives back when the other side may have made a mistake.
export type Result<T> = { ok: true; value: T } | { ok: false; problem: string };

export const good = <T>(value: T): Result<T> => ({ ok: true, value });
export const wrong = (problem: string): Result<never> => ({ ok: false, problem });
