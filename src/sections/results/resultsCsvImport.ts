import type { QSortRecord } from "./parseQsortRecords";

export type CsvRow = Record<string, string>;
export type RawCsvRow = Record<string, unknown>;

export type CsvImportErrorCode =
  | "fileType"
  | "read"
  | "parse"
  | "header"
  | "duplicateHeader"
  | "empty"
  | "row"
  | "record"
  | "recordId"
  | "sort"
  | "sortLength"
  | "store";

export class ResultsCsvError extends Error {
  readonly code: CsvImportErrorCode;
  readonly row?: number;

  constructor(code: CsvImportErrorCode, row?: number) {
    super(code);
    this.name = "ResultsCsvError";
    this.code = code;
    this.row = row;
  }
}

export type CsvImportWarning =
  | { kind: "duplicate"; identifier: "id" | "randomId" | "partId" | "urlUsercode"; count: number }
  | { kind: "statementCount"; expected: number; actual: number };

export interface PreparedResults<T> {
  cleanedData: CsvRow[];
  formattedData: T[];
  warnings?: CsvImportWarning[];
}

// A small structural contract allows validation to be tested without Papa
// Parse, while accepting its real ParseResult directly in the adapter.
interface ParsedCsv {
  data: unknown[];
  errors: readonly { row?: number }[];
  meta: { fields?: readonly string[]; renamedHeaders?: unknown };
}

const RESERVED_HEADERS = new Set([
  "__parsed_extra", "__proto__", "constructor", "prototype",
]);

/**
 * Validate the complete parsed document and run the existing record parser.
 * Do not filter, reorder, trim nonblank values, or commit partial results.
 */
export function prepareResultsRows<T>(
  parsed: ParsedCsv,
  parseRecord: (row: CsvRow) => T,
  validateRecord?: (raw: CsvRow, formatted: T, row: number) => void,
): PreparedResults<T> {
  const fields = parsed.meta.fields ?? [];
  if (!fields.length || fields.some((field) => typeof field !== "string" || !field.trim() || RESERVED_HEADERS.has(field))) {
    throw new ResultsCsvError("header");
  }

  // Older Papa versions may retain duplicate names; newer versions can
  // automatically rename them and expose the mapping in meta.renamedHeaders.
  const renamed = parsed.meta.renamedHeaders;
  if (
    new Set(fields).size !== fields.length ||
    (typeof renamed === "object" && renamed !== null && Object.keys(renamed).length > 0)
  ) {
    throw new ResultsCsvError("duplicateHeader");
  }

  if (parsed.errors.length) {
    const row = parsed.errors[0].row;
    throw new ResultsCsvError("parse", typeof row === "number" && Number.isInteger(row) && row >= 0 ? row + 1 : undefined);
  }
  if (!parsed.data.length) throw new ResultsCsvError("empty");

  const expected = new Set(fields);
  const cleanedData = parsed.data.map((row, index): CsvRow => {
    const rowNumber = index + 1;
    if (typeof row !== "object" || row === null || Array.isArray(row)) {
      throw new ResultsCsvError("row", rowNumber);
    }

    const entries = Object.entries(row);
    // Reject missing or excess fields rather than silently repairing a sort.
    if (entries.length !== fields.length || entries.some(([key]) => !expected.has(key))) {
      throw new ResultsCsvError("row", rowNumber);
    }

    const cleanedRow: CsvRow = {};
    for (const [key, value] of entries) {
      if (typeof value !== "string") throw new ResultsCsvError("row", rowNumber);
      // Preserve the established blank-field cleanup, and retain all
      // whitespace in nonblank values exactly as the preceding importer did.
      if (value.trim() !== "") cleanedRow[key] = value;
    }
    // An entirely blank record is not a participant. Refuse the file instead
    // of shifting the subsequent participant record positions.
    if (!Object.keys(cleanedRow).length) throw new ResultsCsvError("row", rowNumber);
    return cleanedRow;
  });

  const formattedData = cleanedData.map((row, index) => {
    try {
      const formatted = parseRecord(row);
      if (typeof formatted !== "object" || formatted === null ||
          Array.isArray(formatted) || !Object.keys(formatted).length) {
        throw new ResultsCsvError("record", index + 1);
      }
      validateRecord?.(row, formatted, index + 1);
      return formatted;
    } catch (error) {
      if (error instanceof ResultsCsvError) throw error;
      // Do not expose original research values or parser internals in the UI.
      throw new ResultsCsvError("record", index + 1);
    }
  });

  return { cleanedData, formattedData };
}

/** Validate the actual supplied QSortRecord format without changing the parser. */
export function validateQSortRecord(raw: CsvRow, formatted: QSortRecord, row: number): void {
  if (typeof formatted.id !== "string" || !formatted.id.trim()) {
    throw new ResultsCsvError("recordId", row);
  }

  // Number("") is zero. Validate raw tokens before trusting that conversion,
  // so an empty slot never silently becomes a genuine neutral score.
  const sortFields = Object.values(raw).filter((value) => value.startsWith("sort:"));
  if (sortFields.length !== 1) throw new ResultsCsvError("sort", row);
  const tokens = sortFields[0].slice("sort:".length).split("|").map((token) => token.trim());
  if (
    !tokens.length ||
    tokens.some((token) => !/^[+-]?\d+$/.test(token) || !Number.isSafeInteger(Number(token))) ||
    !Array.isArray(formatted.sort) ||
    formatted.sort.length !== tokens.length ||
    formatted.sort.some((value, index) => !Number.isSafeInteger(value) || value !== Number(tokens[index]))
  ) throw new ResultsCsvError("sort", row);

  // Presort data is optional. Validate numeric fields when present.
  for (const count of Object.values(formatted.counts)) {
    if (count !== undefined && (!Number.isSafeInteger(count) || count < 0)) {
      throw new ResultsCsvError("record", row);
    }
  }
  for (const items of Object.values(formatted.items)) {
    if (items !== undefined && (!Array.isArray(items) || items.some((item) => !Number.isSafeInteger(item) || item < 0))) {
      throw new ResultsCsvError("record", row);
    }
  }
}

/** One study should have a consistent number of statements per Q-sort. */
export function validateQSortBatch(records: QSortRecord[], expectedStatementCount?: number): CsvImportWarning[] {
  if (!records.length) throw new ResultsCsvError("empty");
  const actual = records[0].sort.length;
  const mismatched = records.findIndex((record) => record.sort.length !== actual);
  if (mismatched >= 0) throw new ResultsCsvError("sortLength", mismatched + 1);

  const warnings: CsvImportWarning[] = [];
  const identifiers = ["id", "randomId", "partId", "urlUsercode"] as const;
  for (const identifier of identifiers) {
    let count = 0;
    const seen = new Set<string>();
    for (const record of records) {
      const value = record[identifier];
      if (typeof value !== "string" || !value.trim()) continue;
      const key = value.trim();
      if (seen.has(key)) count++;
      seen.add(key);
    }
    if (count) warnings.push({ kind: "duplicate", identifier, count });
  }

  // Settings may belong to a previous study, so a mismatch is advisory
  // here rather than preventing import of another valid results file.
  if (typeof expectedStatementCount === "number" && Number.isSafeInteger(expectedStatementCount) &&
      expectedStatementCount > 0 && actual !== expectedStatementCount) {
    warnings.push({ kind: "statementCount", expected: expectedStatementCount, actual });
  }
  return warnings;
}

interface ReadableCsvFile {
  name: string;
  text: () => Promise<string>;
}

export type CsvImportOutcome =
  | { kind: "success"; filename: string; count: number; warnings: CsvImportWarning[] }
  | { kind: "error"; code: CsvImportErrorCode; row?: number; filename: string }
  | { kind: "cancelled" };

/**
 * Read and validate before allowing any store writes.
 * isCurrent blocks pending imports after unmount or invalidation.
 */
export async function importResultsCsv<T>(
  file: ReadableCsvFile,
  parse: (text: string) => PreparedResults<T>,
  commit: (results: PreparedResults<T>) => void,
  isCurrent: () => boolean = () => true,
): Promise<CsvImportOutcome> {
  const failure = (code: CsvImportErrorCode, row?: number): CsvImportOutcome =>
    ({ kind: "error", code, row, filename: file.name });

  if (!isCurrent()) return { kind: "cancelled" };
  if (!/\.csv$/i.test(file.name)) return failure("fileType");

  let text: string;
  try {
    text = await file.text();
  } catch {
    return isCurrent() ? failure("read") : { kind: "cancelled" };
  }

  if (!isCurrent()) return { kind: "cancelled" };

  let prepared: PreparedResults<T>;
  try {
    if (!text.trim()) throw new ResultsCsvError("empty");
    prepared = parse(text);
    if (!prepared.cleanedData.length || prepared.cleanedData.length !== prepared.formattedData.length) {
      throw new ResultsCsvError("record");
    }
  } catch (error) {
    return error instanceof ResultsCsvError ? failure(error.code, error.row) : failure("parse");
  }

  if (!isCurrent()) return { kind: "cancelled" };

  try {
    commit(prepared);
  } catch {
    return failure("store");
  }
  return { kind: "success", filename: file.name, count: prepared.formattedData.length, warnings: prepared.warnings ?? [] };
}
