import { KadeZipError } from "./kadeZipErrors";

// The supplied KADE format has exactly twenty counts, indexed -6 through +13.
export const KADE_SCORES = Array.from({ length: 20 }, (_, index) => index - 6);

export function getQSortPatternCounts(pattern: unknown): number[] {
  if (typeof pattern !== "object" || pattern === null || Array.isArray(pattern)) {
    throw new KadeZipError("map");
  }
  const source = pattern as Record<string, unknown>;
  const validKeys = new Set(KADE_SCORES.map(String));
  // Do not silently ignore occupied columns outside the supported range.
  for (const key of Object.keys(source)) {
    if (!validKeys.has(key)) throw new KadeZipError("map");
  }
  const counts = KADE_SCORES.map((score) => {
    if (!Object.prototype.hasOwnProperty.call(source, score)) return 0;
    const value = source[String(score)];
    const count = typeof value === "number" ||
      (typeof value === "string" && /^\d+$/.test(value.trim()))
      ? Number(value) : NaN;
    if (!Number.isSafeInteger(count) || count < 0) throw new KadeZipError("map");
    return count;
  });
  const total = counts.reduce((sum, count) => sum + count, 0);
  if (!Number.isSafeInteger(total) || total <= 0) throw new KadeZipError("map");
  return counts;
}

export function createQSortPattern(pattern: unknown): string {
  return getQSortPatternCounts(pattern).join(",");
}
