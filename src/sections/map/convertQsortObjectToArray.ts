import { parseCount, parseScore } from "./mapModel";

const convertQsortObjectToArray = (data: Record<string, number | string>): number[] => {
  const entries = Object.entries(data).map(([key, count]) => [parseScore(key), parseCount(count)] as const);
  if (new Set(entries.map(([score]) => score)).size !== entries.length) throw new Error("Duplicate column scores.");
  const total = entries.reduce((sum, [, count]) => sum + count, 0);
  // Protect against accidental huge allocations; ordinary Q studies are far below this.
  if (!Number.isSafeInteger(total) || total > 1_000_000) throw new Error("Q-sort pattern is too large.");
  const result: number[] = [];
  for (const [score, count] of entries.sort((a, b) => a[0] - b[0])) {
    for (let i = 0; i < count; i++) result.push(score);
  }
  return result;
};
export { convertQsortObjectToArray };
