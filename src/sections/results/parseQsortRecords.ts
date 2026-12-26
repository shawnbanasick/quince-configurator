/**
 * Parses a raw Q-sort survey record (r1..r34 style object) into a clean,
 * typed structure.
 *
 * Strategy:
 * 1. Most fields look like "(label): value" -> strip the parens, use label as key.
 * 2. A few fields are delimited lists (comma or pipe) that need splitting into
 *    arrays/objects (pos/neu/neg, sort, presortTrace).
 * 3. A few fields repeat the same outer label with a nested "(subLabel): value"
 *    (column4, columnN4) -> collect these into arrays of {slot, value}.
 * 4. itemNumN fields are free-form: numeric, comma-list, or text -> auto-coerced.
 */

export interface ColumnEntry {
  slot: string | null;
  value: string;
}

export type ItemNumValue = string | number | number[];

export interface QSortRecord {
  id: string;
  projectName?: string;
  randomId?: string;
  partId?: string | null;
  urlUsercode?: string | null;
  dateTime?: string;
  device?: string;
  timing: Record<string, string>; // raw "HH:MM:SS" strings, unparsed
  counts: {
    pos?: number;
    neu?: number;
    neg?: number;
  };
  items: {
    pos?: number[];
    neu?: number[];
    neg?: number[];
  };
  sort: number[];
  presortTrace: string; // kept as the raw "id*category*value|..." string, unparsed
  columns: Record<string, ColumnEntry[]>;
  itemNums: Record<string, ItemNumValue>;
  rawItemNums?: Record<string, string>; // exact survey payloads for Word
}

export type RawQSortRecord = Record<string, string>;

function parseLabeled(str: string): { label: string; value: string } | null {
  const m = str.match(/^[ \t]*\(([^)]+)\):[ \t]?([\s\S]*)$/);
  if (m) return { label: m[1], value: m[2] };
  return null;
}

function toNullable(v: string): string | null {
  return /^no .* set$|^no .*id$/i.test(v) ? null : v;
}

// Turns "1,2,3" -> [1,2,3], "2" -> 2, "info - n.a." -> "info - n.a." (left as string)
function coerceItemNumValue(value: string): ItemNumValue {
  if (/^(?:0|[1-9]\d*)(?:,(?:0|[1-9]\d*))*$/.test(value) && value.split(",").every(v=>Number.isSafeInteger(Number(v)))) {
    return value.includes(",") ? value.split(",").map(Number) : Number(value);
  }
  return value;
}

function parsePresortCount(value:string):number {
  const count=Number(value);
  if(!/^\d+$/.test(value)||!Number.isSafeInteger(count))throw new Error("Invalid presort count");
  return count;
}
export function parseQSortRecord(raw: RawQSortRecord): QSortRecord {
  const result: QSortRecord = {
    id: raw.id,
    timing: {},
    counts: {},
    items: {},
    sort: [],
    presortTrace: "",
    columns: {},
    itemNums: {},
    rawItemNums: {},
  };

  let seenSort = false;
  for (const [key, str] of Object.entries(raw)) {
    if (key === "id") continue;
    const parsed = parseLabeled(str);

    if (parsed) {
      const { label } = parsed;
      const value = parsed.value.trim();

      switch (label) {
        case "projectName":
          result.projectName = value;
          break;
        case "randomId":
          result.randomId = value;
          break;
        case "partId":
          result.partId = toNullable(value);
          break;
        case "urlUsercode":
          result.urlUsercode = toNullable(value);
          break;
        case "dateTime":
          result.dateTime = value; // keep as string; parse with your own date lib if needed
          break;
        case "desktop/mobile":
          result.device = value;
          break;
        case "timeOnConsentPage":
        case "timeOnWelcomePage":
        case "timeOnPresortPage":
        case "timeOnRefinePage":
        case "timeOnSortPage":
        case "timeOnPostsortPage":
        case "timeOnSurveyPage": {
          const pageName = label.replace("timeOn", "").replace("Page", "");
          const key = pageName.charAt(0).toLowerCase() + pageName.slice(1);
          result.timing[key] = value; // e.g. "00:00:32"
          break;
        }
        case "numPos":
          if(value) result.counts.pos = parsePresortCount(value);
          break;
        case "numNeu":
          if(value) result.counts.neu = parsePresortCount(value);
          break;
        case "numNeg":
          if(value) result.counts.neg = parsePresortCount(value);
          break;
        case "pos":
        case "neu":
        case "neg":
          if(value) {
            const tokens=value.split(",").map(v=>v.trim());
            if(tokens[tokens.length-1]==="")tokens.pop(); // existing trailing-comma format
            if(tokens.some(v=>!/^s?\d+$/i.test(v)||!Number.isSafeInteger(Number(v.replace(/^s/i,"")))))throw new Error("Invalid presort statement");
            result.items[label as "pos" | "neu" | "neg"]=tokens.map(v=>Number(v.replace(/^s/i,"")));
          }
          break;
        default:
          // Nested-label fields (column4/columnN4) are handled below since
          // `label` here would actually be the sub-label, not the outer key.
          break;
      }
      continue;
    }

    if (str.startsWith("sort:")) {
      if (seenSort) throw new Error("Duplicate Q-sort field");
      seenSort = true;
      const tokens = str.slice(5).split("|").map(v=>v.trim());
      if (tokens.some(v=>! /^[+-]?\d+$/.test(v)||!Number.isSafeInteger(Number(v)))) {
        throw new Error("Invalid Q-sort score");
      }
      result.sort = tokens.map(Number);
      continue;
    }

    if (str.startsWith("presortTrace:")) {
      result.presortTrace = str.replace(/^presortTrace:\s*/, "");
      continue;
    }

    // if (/^column(N)?4:/.test(str)) {
    if (/^column(N)?\d+:/.test(str)) {
      const outerLabel = str.slice(0, str.indexOf(":"));
      const rest = str.slice(str.indexOf(":") + 1).replace(/^[ \t]/, "");
      const sub = parseLabeled(rest);
      if (!result.columns[outerLabel]) result.columns[outerLabel] = [];
      result.columns[outerLabel].push({
        slot: sub ? sub.label : null,
        value: sub ? sub.value : rest,
      });
      continue;
    }

    if (/^itemNum\d+:/.test(str)) {
      const outerLabel = str.slice(0, str.indexOf(":"));
      const value = str.slice(str.indexOf(":") + 1).replace(/^[ \t]/, "");
      if (Object.prototype.hasOwnProperty.call(result.itemNums,outerLabel)) throw new Error("Duplicate survey answer");
      result.rawItemNums![outerLabel] = value;
      result.itemNums[outerLabel] = coerceItemNumValue(value.trim());
      continue;
    }
  }

  return result;
}
