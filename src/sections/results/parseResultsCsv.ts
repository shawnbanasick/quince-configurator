import Papa from "papaparse";
import { parseQSortRecord } from "./parseQsortRecords";
import { prepareResultsRows, ResultsCsvError, validateQSortRecord, validateQSortBatch } from "./resultsCsvImport";
import type { PreparedResults, RawCsvRow } from "./resultsCsvImport";

export type QSortResult = ReturnType<typeof parseQSortRecord>;

/** Existing record-separator-delimited export format, deliberately preserved. */
export function parseResultsCsv(text: string, expectedStatementCount?: number): PreparedResults<QSortResult> {
  if (!text.trim()) throw new ResultsCsvError("empty");

  const parsed = Papa.parse<RawCsvRow>(text, {
    header: true,
    delimiter: Papa.RECORD_SEP,
    skipEmptyLines: true,
    dynamicTyping: false,
  });

  // The supplied parser requires the Baserow id field. Other column names
  // can vary, because parser labels are embedded inside each field value.
  if (!parsed.meta.fields?.includes("id")) throw new ResultsCsvError("header");

  const prepared = prepareResultsRows(parsed, parseQSortRecord, validateQSortRecord);
  return { ...prepared, warnings: validateQSortBatch(prepared.formattedData, expectedStatementCount) };
}
