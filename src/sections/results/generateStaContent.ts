export type StaValidationErrorCode =
  | "noStatements"
  | "noProjectName"
  | "invalidCount"
  | "blankStatement"
  | "countMismatch";

interface StaValidationDetails {
  expected?: number;
  actual?: number;
  line?: number;
}

export class StaValidationError extends Error {
  readonly code: StaValidationErrorCode;
  readonly details: StaValidationDetails;

  constructor(code: StaValidationErrorCode, details: StaValidationDetails = {}) {
    super(code);
    this.name = "StaValidationError";
    this.code = code;
    this.details = details;
  }
}

export interface StaContent {
  content: string;
  statementCount: number;
  containsNonAscii: boolean;
  containsMarkup: boolean;
}

/**
 * Validate the existing newline-delimited statement text, without changing it.
 * A single terminating line ending is allowed. Multiple trailing blank lines
 * or a whitespace-only statement within the file are reported, not removed.
 */
export function generateStaContent(
  currentStatements: unknown,
  expectedStatementCount: unknown,
): StaContent {
  if (typeof currentStatements !== "string" || !currentStatements.trim()) {
    throw new StaValidationError("noStatements");
  }

  const expected =
    typeof expectedStatementCount === "number" ||
    (typeof expectedStatementCount === "string" && /^\d+$/.test(expectedStatementCount.trim()))
      ? Number(expectedStatementCount)
      : NaN;
  if (!Number.isSafeInteger(expected) || expected < 1) {
    throw new StaValidationError("invalidCount");
  }

  const lines = currentStatements.split(/\r\n|\n|\r/);
  if (lines[lines.length - 1] === "") lines.pop();

  const blankIndex = lines.findIndex((line) => !line.trim());
  if (blankIndex !== -1) {
    throw new StaValidationError("blankStatement", { line: blankIndex + 1 });
  }

  if (lines.length !== expected) {
    throw new StaValidationError("countMismatch", { expected, actual: lines.length });
  }

  return {
    content: currentStatements,
    statementCount: lines.length,
    containsNonAscii: /[^\x00-\x7F]/.test(currentStatements),
    // Advisory only: angle-bracket expressions may be intentional text.
    containsMarkup: /<\/?[A-Za-z][^>]*>/.test(currentStatements),
  };
}
