export type KadeZipErrorCode =
  | "project" | "map" | "mapCount" | "noResults" | "identifier"
  | "sort" | "sortLength" | "scoreRange" | "rawData" | "rawMismatch"
  | "rawColumns" | "csv" | "save";

export type KadeZipErrorDetails = {
  row?: number;
  statement?: number;
  expected?: number;
  actual?: number;
  min?: number;
  max?: number;
};

export class KadeZipError extends Error {
  readonly code: KadeZipErrorCode;
  readonly details: KadeZipErrorDetails;

  constructor(code: KadeZipErrorCode, details: KadeZipErrorDetails = {}) {
    super(code);
    this.name = "KadeZipError";
    this.code = code;
    this.details = details;
  }
}
