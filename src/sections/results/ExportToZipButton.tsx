import React, { useEffect, useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import * as FileSaver from "file-saver";
import { getCurrentDate } from "./getCurrentDate";
import { getCurrentTime } from "./getCurrentTime";
import { useStore } from "../../globalState/useStore";
import { generateKadeArchive, prepareKadeArchive } from "./createKadeZip";
import { getKadeZipFilename } from "./kadeZipFilename";
import { KadeZipError } from "./kadeZipErrors";
import type { KadeZipErrorCode, KadeZipErrorDetails } from "./kadeZipErrors";
import { StaValidationError } from "./generateStaContent";
import type { StaValidationErrorCode } from "./generateStaContent";
import type { KadeZipPrepared } from "./prepareKadeZip";
import { formatKadeIdentifierMapping } from "./formatKadeIdentifierMapping";

interface ExportToZipButtonProps {
  userData: unknown;
  participantIdent: string;
}
interface StoreState {
  currentStatements: string;
  studyTitle: string;
  numStatements: number | string;
  qSortPatternObject: unknown;
  rawData: unknown;
}
const getCurrentStatements = (s: StoreState) => s.currentStatements;
const getProjectName = (s: StoreState) => s.studyTitle;
const getNumStatements = (s: StoreState) => s.numStatements;
const getQSortPattern = (s: StoreState) => s.qSortPatternObject;
const getRawData = (s: StoreState) => s.rawData;

type ErrorCode = KadeZipErrorCode | StaValidationErrorCode;
type ErrorDetails = KadeZipErrorDetails & StaValidationError["details"];
type Feedback =
  | { kind: "error"; code: ErrorCode; details?: ErrorDetails }
  | {
      kind: "requested";
      filename: string;
      result: KadeZipPrepared;
      mappingFailed?: boolean;
    };

const errorMessages: Record<ErrorCode, string> = {
  project:
    "Please load config.xml and provide a valid project name without line breaks.",
  map: "Please load a valid map.xml file.",
  mapCount:
    "The map contains {{actual}} positions, but the project has {{expected}} statements.",
  noResults: "Please load your results CSV file first.",
  identifier:
    "The selected participant identifier is invalid, blank, or contains a comma or control character. Choose another identifier.",
  sort: "Participant {{row}} has missing or invalid Q-sort scores.",
  sortLength:
    "Participant {{row}} has {{actual}} scores; {{expected}} are required.",
  scoreRange:
    "Participant {{row}}, statement {{statement}} has a score outside the map range ({{min}} to {{max}}).",
  rawData:
    "The original CSV data is invalid or has a different response count. Please re-import it.",
  rawMismatch:
    "Original CSV record {{row}} does not match the corresponding Q-sort. Please re-import your results.",
  rawColumns:
    "Original CSV record {{row}} contains columns outside the supported id/r1–r150 schema. Export was stopped to avoid silently dropping data.",
  csv: "Unable to create the CSV data.",
  save: "Unable to create or start downloading the ZIP file. Please try again.",
  noStatements: "Please load statements.xml first.",
  invalidCount:
    "The statement count is missing or invalid. Check the settings.",
  blankStatement: "Statement {{line}} is blank. Correct it before exporting.",
  countMismatch:
    "The project expects {{expected}} statements, but the statement text contains {{actual}} lines.",
  noProjectName: "Please load config.xml and provide a project name.",
};

export const ExportToZipButton = ({
  userData,
  participantIdent,
}: ExportToZipButtonProps): React.ReactElement => {
  const { t } = useTranslation();
  const currentStatements = useStore(getCurrentStatements);
  const projectName = useStore(getProjectName);
  const numStatements = useStore(getNumStatements);
  const qSortPatternObject = useStore(getQSortPattern);
  const rawData = useStore(getRawData);
  const feedbackId = useId();
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const busy = useRef(false);
  const requestId = useRef(0);

  // Invalidate in-flight work and old feedback when the source inputs change.
  useEffect(() => {
    setFeedback(null);
    setIsExporting(false);
    busy.current = false;
    return () => {
      requestId.current++;
    };
  }, [
    userData,
    participantIdent,
    currentStatements,
    projectName,
    numStatements,
    qSortPatternObject,
    rawData,
  ]);

  const handleExport = async () => {
    if (busy.current) return;
    busy.current = true;
    const request = ++requestId.current;
    setIsExporting(true);
    setFeedback(null);
    try {
      const prepared = prepareKadeArchive({
        projectName,
        currentStatements,
        numStatements,
        qSortPatternObject,
        userData,
        participantIdent,
        rawData,
      });
      const now = new Date();
      const filename = getKadeZipFilename(
        prepared.projectName,
        `${getCurrentDate(now)}_${getCurrentTime(now)}`,
      );
      const blob = await generateKadeArchive(prepared);
      if (request !== requestId.current) return;
      FileSaver.saveAs(blob, filename);
      // Retain only the mapping/advisory metadata, not a second copy of the ZIP contents.
      setFeedback({
        kind: "requested",
        filename,
        result: { ...prepared, files: {} },
      });
    } catch (error) {
      if (request !== requestId.current) return;
      setFeedback(
        error instanceof KadeZipError || error instanceof StaValidationError
          ? { kind: "error", code: error.code, details: error.details }
          : { kind: "error", code: "save" },
      );
    } finally {
      if (request === requestId.current) {
        busy.current = false;
        setIsExporting(false);
      }
    }
  };

  const downloadMapping = () => {
    if (feedback?.kind !== "requested") return;
    try {
      const report = formatKadeIdentifierMapping(
        feedback.result.projectName,
        feedback.filename,
        feedback.result.aliases,
        {
          title: t("exportZipMappingTitle", {
            defaultValue: "KADE participant identifier mapping",
          }),
          project: t("exportDatMappingProject", { defaultValue: "Project" }),
          archive: t("exportZipMappingArchive", { defaultValue: "ZIP file" }),
          total: t("exportDatMappingTotal", {
            defaultValue: "Total participants",
          }),
          participant: t("exportDatMappingParticipant", {
            defaultValue: "Participant",
          }),
          original: t("exportDatMappingOriginal", {
            defaultValue: "Original identifier",
          }),
          exported: t("exportZipMappingExported", {
            defaultValue: "KADE identifier",
          }),
        },
      );
      FileSaver.saveAs(
        new Blob(["\uFEFF", report], { type: "text/plain;charset=utf-8" }),
        feedback.filename.replace(/\.zip$/i, "-ids.txt"),
      );
      setFeedback({ ...feedback, mappingFailed: false });
    } catch {
      setFeedback({ ...feedback, mappingFailed: true });
    }
  };

  return (
    <div className="flex w-full min-w-0 max-w-[240px] flex-col items-center gap-2">
      <button
        type="button"
        onClick={handleExport}
        disabled={isExporting}
        aria-busy={isExporting}
        aria-describedby={feedback ? feedbackId : undefined}
        className="flex w-full min-w-0 sm:min-w-[180px] items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 disabled:cursor-wait disabled:opacity-60"
      >
        {isExporting ? (
          <svg
            className="h-5 w-5 shrink-0 animate-spin motion-reduce:animate-none"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="12"
              cy="12"
              r="9"
              stroke="currentColor"
              strokeWidth="3"
              opacity=".3"
            />
            <path
              d="M12 3a9 9 0 0 1 9 9"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <svg
            className="h-5 w-5 shrink-0"
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 3v12m-5-5 5 5 5-5M5 15v5h14v-5" />
          </svg>
        )}
        <span className="min-w-0 break-words">
          {isExporting
            ? t("exportZipPreparing", { defaultValue: "Preparing ZIP file…" })
            : t("downloadZipFile")}
        </span>
      </button>
      {feedback?.kind === "error" && (
        <div
          id={feedbackId}
          role="alert"
          className="w-full rounded-lg border border-red-200 bg-red-50 p-3 text-left text-sm text-red-800 break-words"
        >
          <p className="mb-1 font-semibold">
            {t("exportZipErrorTitle", {
              defaultValue: "Unable to export ZIP file",
            })}
          </p>
          <p>
            {t("exportZipError_" + feedback.code, {
              defaultValue: errorMessages[feedback.code],
              ...feedback.details,
            })}
          </p>
          {feedback.code === "identifier" &&
            feedback.details?.row !== undefined && (
              <p>
                {t("exportZipParticipantRow", {
                  defaultValue: "Participant: {{row}}",
                  row: feedback.details.row,
                })}
              </p>
            )}
        </div>
      )}
      {feedback?.kind === "requested" && (
        <div
          id={feedbackId}
          className="w-full space-y-2 text-center text-xs text-slate-600 break-words"
        >
          <p role="status">
            {t("exportZipRequested", {
              defaultValue: "Download requested: {{filename}}",
              filename: feedback.filename,
            })}
          </p>
          {(feedback.result.aliasesChanged > 0 ||
            feedback.result.unforcedCount > 0 ||
            !feedback.result.hasRawData) && (
            <div className="space-y-2 rounded-lg border border-amber-200 bg-amber-50 p-2 text-left text-amber-900">
              {feedback.result.aliasesChanged > 0 && (
                <>
                  <p>
                    {t("exportZipAliasWarning", {
                      defaultValue:
                        "{{count}} duplicate participant label(s) were renamed in sorts.txt. Original results are unchanged.",
                      count: feedback.result.aliasesChanged,
                    })}
                  </p>
                  <button
                    type="button"
                    onClick={downloadMapping}
                    className="w-full rounded-md border border-amber-400 bg-white p-2 text-xs font-semibold text-amber-900 hover:bg-amber-100 focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    {t("exportDatDownloadMappingText", {
                      defaultValue: "Download identifier mapping (.txt)",
                    })}
                  </button>
                  {feedback.mappingFailed && (
                    <p role="alert">
                      {t("exportDatError_mappingSave", {
                        defaultValue:
                          "Unable to start the identifier mapping download.",
                      })}
                    </p>
                  )}
                </>
              )}
              {feedback.result.unforcedCount > 0 && (
                <p>
                  {t("exportZipUnforcedWarning", {
                    defaultValue:
                      "{{count}} Q-sort(s) differ from the Q sort pattern. Original q sort values were retained.",
                    count: feedback.result.unforcedCount,
                  })}
                </p>
              )}
              {!feedback.result.hasRawData && (
                <p>
                  {t("exportZipRawMissing", {
                    defaultValue:
                      "Original CSV data was unavailable, so sortData.csv is not included.",
                  })}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
