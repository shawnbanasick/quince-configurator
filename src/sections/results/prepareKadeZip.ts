import { KADE_SCORES, getQSortPatternCounts } from "./createQSortPattern";
import { createSortsTextDetails } from "./createSortsText";
import type { KadeParticipantAlias } from "./createSortsText";
import { csvHeaderRow } from "./csvHeaderRow";
import { generateStaContent } from "./generateStaContent";
import { KadeZipError } from "./kadeZipErrors";

export interface KadeZipInput {
  projectName: unknown;
  currentStatements: unknown;
  numStatements: unknown;
  qSortPatternObject: unknown;
  userData: unknown;
  participantIdent: unknown;
  rawData: unknown;
}
export interface KadeZipPrepared {
  files: Record<string, string>;
  aliases: KadeParticipantAlias[];
  aliasesChanged: number;
  unforcedCount: number;
  hasRawData: boolean;
  projectName: string;
}
export type CsvSerializer = (fields: string[], rows: Record<string, string>[]) => string;

export function prepareKadeZip(input: KadeZipInput, serializeCsv: CsvSerializer): KadeZipPrepared {
  const { projectName, currentStatements, numStatements, qSortPatternObject, userData, participantIdent, rawData } = input;
  if (typeof projectName !== "string" || !projectName.trim() || /[\x00-\x1f\x7f-\x9f\u2028\u2029]/.test(projectName)) {
    throw new KadeZipError("project");
  }
  const { content: statements, statementCount } = generateStaContent(currentStatements, numStatements);
  const counts = getQSortPatternCounts(qSortPatternObject);
  const total = counts.reduce((sum, count) => sum + count, 0);
  if (total !== statementCount) throw new KadeZipError("mapCount", { expected: statementCount, actual: total });
  const sorts = createSortsTextDetails(userData, participantIdent);
  const first = counts.findIndex((count) => count > 0);
  const last = counts.length - 1 - [...counts].reverse().findIndex((count) => count > 0);
  const min = KADE_SCORES[first];
  const max = KADE_SCORES[last];
  let unforcedCount = 0;
  sorts.scores.forEach((scores, index) => {
    const row = index + 1;
    if (scores.length !== statementCount) {
      throw new KadeZipError("sortLength", { row, expected: statementCount, actual: scores.length });
    }
    const distribution = counts.map(() => 0);
    scores.forEach((score, position) => {
      if (score < min || score > max) {
        throw new KadeZipError("scoreRange", { row, statement: position + 1, min, max });
      }
      distribution[score - KADE_SCORES[0]]++;
    });
    // Unforced Q-sorts are allowed; retain them exactly, with an advisory.
    if (distribution.some((count, i) => count !== counts[i])) unforcedCount++;
  });

  const files: Record<string, string> = {
    "name.txt": projectName,
    "statements.txt": statements,
    "pattern.txt": counts.join(","),
    "sorts.txt": sorts.content,
  };
  const hasRawData = rawData !== "" && rawData != null &&
    !(Array.isArray(rawData) && rawData.length === 0);
  if (hasRawData) {
    if (!Array.isArray(rawData) || rawData.length !== sorts.scores.length) {
      throw new KadeZipError("rawData", { expected: sorts.scores.length, actual: Array.isArray(rawData) ? rawData.length : undefined });
    }
    const fields = csvHeaderRow();
    const validFields = new Set(fields);
    const records = userData as Record<string, unknown>[];
    const csvRows = Array.from(rawData, (value: unknown, index) => {
      const row = index + 1;
      if (typeof value !== "object" || value === null || Array.isArray(value)) {
        throw new KadeZipError("rawData", { row });
      }
      const raw = value as Record<string, unknown>;
      if (Object.keys(raw).some((key) => !validFields.has(key))) {
        throw new KadeZipError("rawColumns", { row });
      }
      if (Object.values(raw).some((field) => typeof field !== "string")) {
        throw new KadeZipError("rawData", { row });
      }
      // Confirm both ID and Q-sort scores belong to the same result snapshot.
      if (typeof raw.id !== "string" || !raw.id.trim() || raw.id !== records[index].id) {
        throw new KadeZipError("rawMismatch", { row });
      }
      const rawSorts = Object.values(raw).filter((field): field is string =>
        typeof field === "string" && field.startsWith("sort:"));
      const tokens = rawSorts.length === 1 ? rawSorts[0].slice(5).split("|").map((v) => v.trim()) : [];
      if (tokens.length !== sorts.scores[index].length ||
        tokens.some((token, i) => !/^[+-]?\d+$/.test(token) || Number(token) !== sorts.scores[index][i])) {
        throw new KadeZipError("rawMismatch", { row });
      }
      return { ...raw } as Record<string, string>;
    });
    // Keep the fixed header; absent known values become blank fields in Papa.
    const csv = serializeCsv(fields, csvRows);
    if (typeof csv !== "string" || !csv.length) throw new KadeZipError("csv");
    files["sortData.csv"] = csv;
  }
  return { files, aliases: sorts.aliases, aliasesChanged: sorts.aliasesChanged, unforcedCount, hasRawData, projectName };
}
