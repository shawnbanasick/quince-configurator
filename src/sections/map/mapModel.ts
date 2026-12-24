export type CountPattern = Record<string, string>;
export type MapState = Record<string, any>; // Boundary to the existing JavaScript Zustand store.
export const DEFAULT_MAP_COLOR = "whitesmoke";
// Participant-side PresortDND always uses N5, N4, ... N1, 0, 1, ... 5.
export const PRESORT_EMOJI_COUNT = 11;
export const DEFAULT_PRESORT_EMOJI_INDEXES = {
  presortEmojiPositiveIndex: 10,
  presortEmojiNeutralIndex: 5,
  presortEmojiNegativeIndex: 0,
} as const;
export function isPresortEmojiIndex(value: unknown): boolean {
  if (typeof value !== "number" && (typeof value !== "string" || !/^\d+$/.test(value.trim()))) return false;
  const n = Number(value);
  return Number.isInteger(n) && n >= 0 && n < PRESORT_EMOJI_COUNT;
}

export const MAP_COLUMNS = Array.from({ length: 20 }, (_, index) => {
  const score = index - 6;
  const name = score < 0 ? `M${-score}` : String(score);
  const header = score < 0 ? `N${-score}` : String(score);
  return { score, name, header, countKey: `activeValue${name}`, colorKey: `colCol${header}` };
});
export const LABEL_PRESETS = {
  labels5: { count: 5, type: "emoji2Array" },
  labels7: { count: 7, type: "emoji3Array" },
  labels9: { count: 9, type: "emoji4Array" },
  labels11: { count: 11, type: "emoji5Array" },
  labels13: { count: 13, type: "" },
  otherDesigns: { count: 0, type: "" },
} as const;
export type LabelPreset = keyof typeof LABEL_PRESETS;
export const BOOLEAN_FIELDS = [
  "useColLabelEmojiPresort", "useColLabelNums", "useColLabelText",
  "useColLabelEmoji", "useColLabelEmojiPostsort", "useColLabelTextPostsort",
  "useColLabelNumsPostsort",
] as const;
export const INDEX_FIELDS = [
  "presortEmojiPositiveIndex", "presortEmojiNeutralIndex", "presortEmojiNegativeIndex",
] as const;
export function parseCount(value: unknown): number {
  if (typeof value !== "number" && (typeof value !== "string" || !/^\d+$/.test(value.trim()))) {
    throw new Error("Column capacities must be nonnegative whole numbers.");
  }
  const n = Number(value);
  if (!Number.isSafeInteger(n) || n < 0) throw new Error("Column capacities must be nonnegative whole numbers.");
  return n;
}
export function parseScore(value: unknown): number {
  const str = String(value).trim().replace(/^[MN]/, "-");
  if (!/^[+-]?\d+$/.test(str)) throw new Error("Invalid column score: " + str);
  const n = Number(str);
  if (!MAP_COLUMNS.some(c => c.score === n)) throw new Error("Unsupported column score: " + str);
  return n;
}
export function readCounts(state: MapState): number[] {
  return MAP_COLUMNS.map(c => parseCount(state[c.countKey] ?? "0"));
}
export function countUpdate(counts: number[], numStatements: unknown): MapState {
  if (counts.length !== MAP_COLUMNS.length) throw new Error("Incorrect column count array length.");
  const validated = counts.map(parseCount);
  const active = MAP_COLUMNS.filter((_, i) => validated[i] > 0);
  const sum = validated.reduce((a, b) => a + b, 0);
  if (!Number.isSafeInteger(sum)) throw new Error("Total capacity is too large.");
  return {
    ...Object.fromEntries(MAP_COLUMNS.map((c, i) => [c.countKey, String(validated[i])])),
    qSortPatternObject: Object.fromEntries(active.map(c => [String(c.score), String(validated[MAP_COLUMNS.indexOf(c)])])),
    mapInputQsortPattern: validated,
    qSortHeaderNumbers: active.map(c => c.score),
    qSortPattern: validated.filter(n => n > 0),
    numMapTotalColumns: active.length,
    allStatementsAllocated: Number(numStatements) > 0 && sum === Number(numStatements),
  };
}
export function normalizeColor(value: unknown): string {
  const color = String(value ?? "").trim();
  if (/^#[\da-f]{6}$/i.test(color)) return color;
  if (/^#[\da-f]{3}$/i.test(color)) return "#" + color.slice(1).split("").map(c => c + c).join("");
  if (/^whitesmoke$/i.test(color)) return DEFAULT_MAP_COLOR;
  // Existing files may use named colors; normalize them only when a browser is available.
  if (/^[a-z]+$/i.test(color) && typeof document !== "undefined") {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#010203"; ctx.fillStyle = color;
      if (ctx.fillStyle !== "#010203" && /^#[\da-f]{6}$/i.test(ctx.fillStyle)) return ctx.fillStyle;
    }
  }
  throw new Error("Invalid or unsupported map color: " + color);
}
export function pickerColor(value: unknown): string {
  try { const c = normalizeColor(value); return c === DEFAULT_MAP_COLOR ? "#f5f5f5" : c; }
  catch { return "#f5f5f5"; }
}
export const isWhiteSmoke = (color: string) => /^(whitesmoke|#f5f5f5)$/i.test(color);
export function escapeXml(value: unknown): string {
  const s = String(value ?? "");
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/u.test(s)) throw new Error("Text contains characters not allowed in XML.");
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
export function labelCount(text: unknown): number {
  const s = String(text ?? "").trim();
  return s ? s.split(",").length : 0;
}
export function hasValidTextLabels(text: unknown, count: number): boolean {
  const labels = String(text ?? "").split(",").map(s => s.trim());
  return labels.length === count && labels.every(Boolean);
}
export function emojiCount(type: unknown): number {
  return Object.values(LABEL_PRESETS).find(p => p.type && p.type === type)?.count ?? 0;
}
