import {
  BOOLEAN_FIELDS, INDEX_FIELDS, LABEL_PRESETS, MAP_COLUMNS, DEFAULT_MAP_COLOR,
  DEFAULT_PRESORT_EMOJI_INDEXES, isPresortEmojiIndex,
  countUpdate, readCounts, escapeXml, emojiCount, hasValidTextLabels, isWhiteSmoke,
  normalizeColor, parseCount, parseScore, type MapState, type LabelPreset,
} from "./mapModel";

const COLOR_STYLES = ["headers", "headersAndColumns", "noColoring"] as const;
const DEFAULT_BOOLS: Record<typeof BOOLEAN_FIELDS[number], boolean> = {
  useColLabelEmojiPresort: false, useColLabelNums: true, useColLabelText: false,
  useColLabelEmoji: false, useColLabelEmojiPostsort: false,
  useColLabelTextPostsort: false, useColLabelNumsPostsort: true,
};
const sameColor = (a: string, b: string) => a.toLowerCase() === b.toLowerCase() || (isWhiteSmoke(a) && isWhiteSmoke(b));
const normalizePreset = (raw: string): LabelPreset =>
  Object.prototype.hasOwnProperty.call(LABEL_PRESETS, raw) ? raw as LabelPreset : "otherDesigns";

export function validateExport(state: MapState): void {
  const counts = readCounts(state);
  const total = counts.reduce((sum, n) => sum + n, 0);
  const activeCount = counts.filter(n => n > 0).length;
  if (!Number.isSafeInteger(total) || Number(state.numStatements) <= 0 || total !== Number(state.numStatements)) {
    throw new Error("All statements must be allocated before saving the map.");
  }
  if ((state.useColLabelText || state.useColLabelTextPostsort) && !hasValidTextLabels(state.colTextLabelsArray, activeCount))
    throw new Error("Provide exactly one nonempty text label per active column.");
  if ((state.useColLabelEmoji || state.useColLabelEmojiPostsort) && emojiCount(state.emojiArrayType) !== activeCount)
    throw new Error("The emoji preset must match the number of active columns.");
  if (state.useColLabelEmojiPresort) {
    if (INDEX_FIELDS.some(key => !isPresortEmojiIndex(state[key])))
      throw new Error("Select valid presort emojis (indexes 0–10).");
  }
}
const item = (id: string, value: unknown) => `     <item id="${id}">${escapeXml(value)}</item>`;
const info = (order: string, id: string, value: unknown) => `     <info order="${order}" id="${id}">${escapeXml(value)}</info>`;

export function serializeMapXml(state: MapState, now = new Date()): string {
  validateExport(state);
  const counts = readCounts(state);
  const active = MAP_COLUMNS.filter((_, index) => counts[index] > 0);
  const style = state.mapColColorsStyle;
  if (!COLOR_STYLES.includes(style)) throw new Error("Invalid map color style.");
  const pattern = counts.filter(n => n > 0);
  const colors = active.map(col => normalizeColor(state[col.colorKey] ?? DEFAULT_MAP_COLOR));
  const headers = style === "noColoring" ? active.map(() => DEFAULT_MAP_COLOR) : colors;
  const columns = style === "headersAndColumns" ? colors : active.map(() => DEFAULT_MAP_COLOR);
  const time = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}@${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<map version="${escapeXml(state.xmlFileVersion ?? "")}" htmlParse="false">`,
    "    <!-- 0. FILE INFORMATION -->",
    info("0-1", "mapFileVersion", state.xmlFileVersion),
    info("0-2", "iterationDate", state.xmlIterationDate),
    info("0-3", "studyTitle", state.studyTitle ?? "my Q study"),
    info("0-4", "creationDate", time),
    "    <!-- 1. Q SORT GRID DESIGN AND COLORS -->",
    ...active.map((c, index) => `     <column id="${c.score}" colour="${c.score < 0 ? "FFD5D5" : c.score > 0 ? "9FDFBF" : "E9E9E9"}">${pattern[index]}</column>`),
    // Retain legacy item names and order for existing participant-side readers.
    item("qSortHeaderNumbers", active.map(c => c.score).join(",")),
    item("qSortHeaders", active.map(c => c.header).join(",")),
    item("qSortPattern", pattern.join(",")),
    item("columnHeadersColorsArray", headers.join(",")),
    item("columnColorsArray", columns.join(",")),
    "    <!-- 2. COLUMN LABELS -->",
    item("colTextLabelsArray", state.colTextLabelsArray),
    item("emojiArrayType", state.emojiArrayType),
    item("mobileHeadersDefaultLabels", state.mobileHeadersDefaultLabels),
    item("useColLabelEmojiPresort", Boolean(state.useColLabelEmojiPresort)),
    ...INDEX_FIELDS.map(key => item(key, state[key] ?? DEFAULT_PRESORT_EMOJI_INDEXES[key])),
    ...BOOLEAN_FIELDS.filter(key => key !== "useColLabelEmojiPresort").map(key => item(key, Boolean(state[key]))),
    // Optional editor-only metadata; append rather than shifting legacy item positions.
    item("mapColColorsStyle", style),
    item("mapColorPalette", state.mapColorPalette ?? "custom"),
    item("editorColumnColorsArray", MAP_COLUMNS.map(c => normalizeColor(state[c.colorKey] ?? DEFAULT_MAP_COLOR)).join(",")),
    "</map>",
    "",
  ].join("\n");
}

/** Parse and validate without touching the store or browser persistence. */
export function parseMapXml(xmlText: string, numStatements: unknown): MapState {
  if (/<!\s*(DOCTYPE|ENTITY)\b/i.test(xmlText)) throw new Error("XML document types and entities are not supported.");
  const doc = new DOMParser().parseFromString(xmlText, "application/xml");
  if (doc.querySelector("parsererror") || doc.documentElement?.localName !== "map")
    throw new Error("Invalid map XML file.");
  const root = doc.documentElement;
  const values = new Map<string, string>();
  const directChildren = Array.from(root.children);
  for (const node of directChildren.filter(n => n.localName === "item")) {
    const key = node.getAttribute("id");
    if (!key || values.has(key)) throw new Error("Missing or duplicate XML item ID.");
    values.set(key, node.textContent ?? "");
  }
  const read = (key: string) => values.get(key);
  const csv = (key: string) => {
    const v = read(key);
    return v === undefined ? undefined : v.trim() === "" ? [] : v.split(",").map(s => s.trim());
  };
  const columnNodes = directChildren.filter(n => n.localName === "column");
  const columnScores = columnNodes.map(n => parseScore(n.getAttribute("id")));
  const columnCounts = columnNodes.map(n => parseCount(n.textContent?.trim()));
  if (new Set(columnScores).size !== columnScores.length) throw new Error("Duplicate XML columns.");
  const headerScores = csv("qSortHeaders")?.map(parseScore);
  const numericScores = csv("qSortHeaderNumbers")?.map(parseScore);
  const scores = headerScores ?? numericScores ?? columnScores;
  const capacities = csv("qSortPattern")?.map(parseCount) ?? (scores.map(score => columnCounts[columnScores.indexOf(score)]));
  if (!scores.length || scores.length !== capacities.length || new Set(scores).size !== scores.length ||
      capacities.some(n => !Number.isSafeInteger(n) || n <= 0)) throw new Error("Invalid map column scores or capacities.");
  if (numericScores && (numericScores.length !== scores.length || numericScores.some((n,i) => n !== scores[i])))
    throw new Error("Map header arrays disagree.");
  if (columnScores.length && (columnScores.length !== scores.length ||
      scores.some((score,i) => columnCounts[columnScores.indexOf(score)] !== capacities[i])))
    throw new Error("Column elements and Q-sort pattern disagree.");
  const getColors = (key: string, length: number) => {
    const list = csv(key);
    if (!list) return undefined;
    if (list.length !== length) throw new Error("Incorrect color array length: " + key);
    return list.map(normalizeColor);
  };
  const headers = getColors("columnHeadersColorsArray", scores.length) ?? scores.map(() => DEFAULT_MAP_COLOR);
  const columns = getColors("columnColorsArray", scores.length) ?? headers;
  const inferredStyle = headers.every(isWhiteSmoke) && columns.every(isWhiteSmoke) ? "noColoring" :
    columns.every(isWhiteSmoke) ? "headers" : headers.every((c,i) => sameColor(c, columns[i])) ? "headersAndColumns" : null;
  const explicitStyle = read("mapColColorsStyle")?.trim();
  if (explicitStyle && !COLOR_STYLES.includes(explicitStyle as typeof COLOR_STYLES[number])) throw new Error("Invalid map color style.");
  const style = explicitStyle || inferredStyle;
  if (!style) throw new Error("Independent header and column colors cannot be represented in this map editor.");
  if ((style === "noColoring" && !headers.every(isWhiteSmoke)) ||
      (style !== "headersAndColumns" && !columns.every(isWhiteSmoke)) ||
      (style === "headersAndColumns" && !headers.every((c,i) => sameColor(c, columns[i]))))
    throw new Error("Map color arrays do not match their color style.");
  const editorColors = getColors("editorColumnColorsArray", MAP_COLUMNS.length);
  const counts = MAP_COLUMNS.map(c => capacities[scores.indexOf(c.score)] ?? 0);
  const patch: MapState = {
    ...countUpdate(counts, numStatements),
    ...Object.fromEntries(MAP_COLUMNS.map((c,i) => {
      const index = scores.indexOf(c.score);
      return [c.colorKey, index >= 0 && style !== "noColoring" ? headers[index] : editorColors?.[i] ?? (index >= 0 ? headers[index] : DEFAULT_MAP_COLOR)];
    })),
    mapColColorsStyle: style,
    mapColorPalette: read("mapColorPalette")?.trim() || "custom",
    colTextLabelsArray: read("colTextLabelsArray") ?? "",
    isMapXmlLoaded: true,
  };
  // Presets and emoji type can be restored independently of researcher-edited text.
  const rawType = read("emojiArrayType")?.trim();
  const matchingPreset = Object.entries(LABEL_PRESETS).find(([,p]) => p.type && p.type === rawType)?.[0];
  const preset = normalizePreset(read("mobileHeadersDefaultLabels")?.trim() || matchingPreset || "otherDesigns");
  patch.mobileHeadersDefaultLabels = preset;
  const type = rawType === undefined ? LABEL_PRESETS[preset].type : rawType;
  if (type && !emojiCount(type)) throw new Error("Unsupported emoji array type: " + type);
  patch.emojiArrayType = type;
  for (const key of BOOLEAN_FIELDS) {
    const raw = read(key)?.trim().toLowerCase();
    if (raw !== undefined && raw !== "true" && raw !== "false") throw new Error("Invalid boolean item: " + key);
    patch[key] = raw === undefined ? DEFAULT_BOOLS[key] : raw === "true";
  }
  INDEX_FIELDS.forEach(key => {
    const raw = read(key)?.trim();
    patch[key] = raw === undefined ? DEFAULT_PRESORT_EMOJI_INDEXES[key] : parseCount(raw);
    // Legacy indexes are already absolute: preserve them exactly, not by preset.
    if (patch.useColLabelEmojiPresort && !isPresortEmojiIndex(patch[key])) throw new Error("Invalid presort emoji index: " + key);
  });
  return patch;
}
