import type { Paragraph, Table } from "docx";
import type { QSortRecord, ItemNumValue } from "./parseQsortRecords";
export type WordBlock = Paragraph | Table;
export type WordLabels = Record<string, string>;
export type ParticipantIdentifier = "randomId" | "partId" | "urlUsercode";
export type SurveyType = "information" | "text" | "textarea" | "radio" | "checkbox" | "select" | "rating2" | "rating5" | "rating7" | "rating10";
export interface SurveyQuestion { surveyQuestionType: SurveyType; itemNum?: number; label?: string; note?: string; options?: string; scale?: string; }
export type AnswerMap = Record<string, ItemNumValue>;
export type WordRecord = QSortRecord;
export function isEnabled(value: unknown): boolean { return value === true || value === "true"; }
export type WordErrorCode = "project"|"statements"|"map"|"mapCount"|"results"|"sort"|"range"|"rawMismatch"|"survey"|"surveyMismatch"|"save";
export class WordExportError extends Error {
  readonly code: WordErrorCode;
  readonly row?: number;
  constructor(code: WordErrorCode, row?: number) { super(code); this.name="WordExportError"; this.code=code; this.row=row; }
}
