/** The fixed-width format and index-to-score mapping from the original exporter. */
export const DAT_SCORE_BY_INDEX = Array.from({ length: 20 }, (_, i) => i - 6);
const MAX_I3 = 999;
const IDENTIFIER_WIDTH = 8;
const RECORD_NAME_WIDTH = 10;
const TITLE_MAX_BYTES = 60;

export interface MainDataItem {
  rawSort: number[];
  [key: string]: unknown;
}
export interface PQMethodDATParams {
  projectName: string;
  sorts: number[][];
  numStatements: number;
  multiplierArray: number[];
  respondentNames: string[];
}

export type DatErrorCode =
  | "projectName" | "projectTitleControl" | "noResults" | "tooManyResults"
  | "statementCount" | "map" | "mapCount" | "nameCount" | "name"
  | "sort" | "sortLength" | "score" | "scoreRange" | "save";

export interface DatErrorDetails {
  row?: number;
  statement?: number;
  expected?: number;
  actual?: number;
  min?: number;
  max?: number;
  column?: number;
}
export class DatValidationError extends Error {
  readonly code: DatErrorCode;
  readonly details: DatErrorDetails;

  constructor(code: DatErrorCode, details: DatErrorDetails = {}) {
    super(code);
    this.name = "DatValidationError";
    this.code = code;
    this.details = details;
  }
}

export interface ParticipantAlias {
  /** One-based Q-sort position, matching the input results order. */
  row: number;
  original: string;
  exported: string;
}
export interface DatExportResult {
  content: string;
  aliases: ParticipantAlias[];
  aliasesChanged: number;
  nonAsciiTitle: boolean;
  titleTruncated: boolean;
  unforcedCount: number;
  participantCount: number;
  statementCount: number;
}

/**
 * Read the actual parsed sort property from the supplied Results prop.
 * No sorting, filtering or substitution of rows.
 */
export function getSortsFromResults(results: unknown): number[][] {
  if (!Array.isArray(results) || !results.length) throw new DatValidationError("noResults");
  return Array.from(results, (record: unknown, index): number[] => {
    if (typeof record !== "object" || record === null || !("sort" in record) ||
        !Array.isArray(record.sort)) {
      throw new DatValidationError("sort", { row: index + 1 });
    }
    return Array.from(record.sort);
  });
}

function positiveI3(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0 && value <= MAX_I3;
}

// Printable ASCII is required in the fixed-width name field so UTF-8 cannot
// add bytes and shift the scores. Keep ordinary ASCII names, including
// internal spaces, in the same 8-character scheme as the previous generator.
function baseAlias(original: string, row: number): string {
  const normalized = original.trim().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
  const ascii = normalized.replace(/[^\x20-\x7e]/g, "_");
  if (!/[\x21-\x5e\x60-\x7e]/.test(ascii)) return "P" + String(row).padStart(7, "0");
  return ascii.slice(0, IDENTIFIER_WIDTH).trim() || "P" + String(row).padStart(7, "0");
}

export function makeParticipantAliases(names: readonly string[]): ParticipantAlias[] {
  if (!Array.isArray(names) || !names.length ||
      names.length > MAX_I3) throw new DatValidationError("nameCount");

  const input = Array.from(names);
  input.forEach((name, i) => {
    if (typeof name !== "string" || !name.trim()) {
      throw new DatValidationError("name", { row: i + 1 });
    }
  });
  const bases = input.map((name, i) => baseAlias(name, i + 1));

  // Reserve all natural labels, even labels that occur later in the input.
  // A generated suffix can never steal a later participant's own label.
  const canonical = (value: string) => value.toUpperCase();
  const reserved = new Set(bases.map(canonical));
  const used = new Set<string>();
  const suffixes = new Map<string, number>();

  return input.map((original, index) => {
    const base = bases[index];
    const key = canonical(base);
    let exported = base;

    if (used.has(key)) {
      let next = suffixes.get(key) ?? 2;
      do {
        const suffix = String(next++);
        exported = base.slice(0, IDENTIFIER_WIDTH - suffix.length).trimEnd() + suffix;
      } while (reserved.has(canonical(exported)) || used.has(canonical(exported)));
      suffixes.set(key, next);
    }

    used.add(canonical(exported));
    return { row: index + 1, original, exported };
  });
}

function truncateTitle(title: string): string {
  const encoder = new TextEncoder();
  let result = "";
  let bytes = 0;
  for (const ch of title) {
    const width = encoder.encode(ch).length;
    if (bytes + width > TITLE_MAX_BYTES) break;
    bytes += width;
    result += ch;
  }
  return result;
}

const i3 = (n: number) => String(n).padStart(3, " ");
const i2 = (n: number) => String(n).padStart(2, " ");

/**
 * Validates and generates the same record structure as the supplied helper:
 * header, min/max + multiplier line, then one fixed-width record per Q-sort.
 * Names are exported as reversible aliases; Q-sort values never change.
 */
export function createPQMethodDATDetails(
  projectName: unknown,
  sorts: unknown,
  numStatements: unknown,
  multiplierArray: unknown,
  respondentNames: unknown,
): DatExportResult {
  if (typeof projectName !== "string" || !projectName.trim()) {
    throw new DatValidationError("projectName");
  }
  if (/[\x00-\x1f\x7f-\x9f]/.test(projectName)) {
    throw new DatValidationError("projectTitleControl");
  }

  if (!Array.isArray(sorts) || !sorts.length) throw new DatValidationError("noResults");
  if (sorts.length > MAX_I3) {
    throw new DatValidationError("tooManyResults", { actual: sorts.length, expected: MAX_I3 });
  }
  if (!positiveI3(numStatements)) throw new DatValidationError("statementCount");

  if (!Array.isArray(multiplierArray) || !multiplierArray.length ||
      multiplierArray.length > DAT_SCORE_BY_INDEX.length) {
    throw new DatValidationError("map");
  }
  const multipliers = Array.from(multiplierArray);
  for (let i = 0; i < multipliers.length; i++) {
    const value = multipliers[i];
    if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0 || value > MAX_I3) {
      throw new DatValidationError("map", { column: i + 1 });
    }
  }
  const total = multipliers.reduce((sum, count) => sum + count, 0);
  if (total !== numStatements) {
    throw new DatValidationError("mapCount", { expected: numStatements, actual: total });
  }

  const activeScores = DAT_SCORE_BY_INDEX
    .slice(0, multipliers.length)
    .filter((_, i) => multipliers[i] > 0);
  const min = Math.min(...activeScores);
  const max = Math.max(...activeScores);

  if (!Array.isArray(respondentNames) || respondentNames.length !== sorts.length) {
    throw new DatValidationError("nameCount", {
      expected: sorts.length,
      actual: Array.isArray(respondentNames) ? respondentNames.length : 0,
    });
  }
  const aliases = makeParticipantAliases(respondentNames);

  let unforcedCount = 0;
  const rows = Array.from(sorts, (raw: unknown, index) => {
    if (!Array.isArray(raw)) throw new DatValidationError("sort", { row: index + 1 });
    if (raw.length !== numStatements) {
      throw new DatValidationError("sortLength", { row: index + 1, expected: numStatements, actual: raw.length });
    }

    const counts = Array<number>(multipliers.length).fill(0);
    const scoreText = Array.from(raw, (score: unknown, statement) => {
      if (typeof score !== "number" || !Number.isSafeInteger(score)) {
        throw new DatValidationError("score", { row: index + 1, statement: statement + 1 });
      }
      if (score < min || score > max || String(score).length > 2) {
        throw new DatValidationError("scoreRange", { row: index + 1, statement: statement + 1, min, max });
      }
      counts[score - DAT_SCORE_BY_INDEX[0]]++;
      return i2(score);
    }).join("");

    // Unforced Q-sorts are intentionally preserved, not rejected or
    // redistributed, provided their scores remain within the mapped range.
    if (counts.some((count, i) => count !== multipliers[i])) unforcedCount++;
    return aliases[index].exported.padEnd(RECORD_NAME_WIDTH, " ") + scoreText;
  });

  const title = truncateTitle(projectName);
  const header = "  0" + i3(rows.length) + i3(numStatements) + " " + title;
  const distribution = i3(min) + i3(max) + multipliers.map(i3).join("");
  return {
    content: [header, distribution, ...rows].join("\n") + "\n",
    aliases,
    aliasesChanged: aliases.filter(({ original, exported }) => original !== exported).length,
    nonAsciiTitle: /[^\x00-\x7f]/.test(title),
    titleTruncated: title !== projectName,
    unforcedCount,
    participantCount: rows.length,
    statementCount: numStatements,
  };
}

/** Retain the original default export and five-argument/string-return API. */
export default function createPQMethodDAT(
  projectName: string,
  sorts: number[][],
  numStatements: number,
  multiplierArray: number[],
  respondentNames: string[],
): string {
  return createPQMethodDATDetails(projectName, sorts, numStatements, multiplierArray, respondentNames).content;
}
