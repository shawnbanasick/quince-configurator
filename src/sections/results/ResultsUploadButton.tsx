import React, { useId, useRef } from "react";
import type { ChangeEvent } from "react";
import { useTranslation } from "react-i18next";
import { useResultsCsvUpload } from "./useResultsCsvUpload";
import type { CsvImportErrorCode } from "./resultsCsvImport";

const errorMessages: Record<CsvImportErrorCode, string> = {
  fileType: "Please select a CSV file.",
  read: "Unable to read this file. Please try again.",
  parse: "The CSV contains parsing errors. Check the file and its export format.",
  header: "The CSV contains missing or invalid column headers.",
  duplicateHeader: "The CSV contains duplicate column headers.",
  empty: "No participant records were found in this file.",
  row: "A participant record contains missing, extra, blank, or invalid fields.",
  record: "A participant's Q-sort record could not be processed.",
  recordId: "A participant record is missing its Baserow row ID.",
  sort: "A Q-sort is missing, repeated, or contains invalid score values.",
  sortLength: "Q-sorts have different statement counts within this file.",
  store: "Unable to update the results store. Check the current results before retrying.",
};

const ResultsUploadButton: React.FC = () => {
  const { t } = useTranslation();
  const input = useRef<HTMLInputElement>(null);
  const messageId = useId();
  const {
    hasResultsFileBeenLoaded, responseCount, isLoading, status,
    lastFilename, uploadFile,
  } = useResultsCsvUpload();

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    // Reset immediately so corrected or unchanged files can be selected again.
    event.currentTarget.value = "";
    if (file) void uploadFile(file);
  };

  const hasError = status?.kind === "error";
  const hasMessage = hasError || (!isLoading && hasResultsFileBeenLoaded);
  const warnings = status?.kind === "success" ? status.warnings : [];

  return (
    <div className="flex w-full min-w-0 max-w-[400px] flex-col items-center gap-2 p-2" aria-busy={isLoading}>
      <button
        id="results-upload-button"
        type="button"
        disabled={isLoading}
        aria-describedby={hasMessage ? messageId : undefined}
        onClick={() => input.current?.click()}
        className={`flex w-full min-w-0 items-center justify-center gap-3 rounded-md border border-gray-900 px-3 py-3 font-semibold
          ${isLoading ? "bg-blue-100 text-blue-800 cursor-wait" : hasResultsFileBeenLoaded
            ? "bg-green-600 text-white" : "bg-orange-300 text-gray-900"}
          enabled:hover:opacity-75 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 disabled:opacity-75`}
      >
        {isLoading ? (
          <svg className="h-7 w-7 shrink-0 motion-safe:animate-spin" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="9" opacity=".25" />
            <path d="M12 3a9 9 0 0 1 9 9" />
          </svg>
        ) : hasResultsFileBeenLoaded ? (
          <svg className="h-7 w-7 shrink-0" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 12 4 4L19 6" />
          </svg>
        ) : (
          <svg className="h-8 w-8 shrink-0" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
        )}
        <span className="min-w-0 break-words">
          {isLoading
            ? t("resultsCsvLoading", { defaultValue: "Processing results…" })
            : hasResultsFileBeenLoaded
              ? t("resultsFileLoaded")
              : t("loadResultsButtonText")}
        </span>
      </button>

      <input
        ref={input}
        type="file"
        accept=".csv,text/csv"
        onChange={handleFileChange}
        disabled={isLoading}
        className="hidden"
      />

      {hasError ? (
        <div id={messageId} role="alert" className="w-full rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800 text-left break-words">
          <p className="font-semibold">{t("resultsCsvErrorTitle", { defaultValue: "Unable to import results" })}</p>
          <p>{t("resultsCsvError_" + status.code, { defaultValue: errorMessages[status.code] })}</p>
          {status.row !== undefined && (
            <p>{t("resultsCsvErrorRow", { defaultValue: "Reported data record: {{row}}", row: status.row })}</p>
          )}
          <p className="mt-1 text-xs">{status.filename}</p>
          {hasResultsFileBeenLoaded && status.code !== "store" && (
            <p className="mt-2 font-medium">
              {t("resultsCsvPreviousRetained", { defaultValue: "The previously imported results are still available." })}
            </p>
          )}
        </div>
      ) : !isLoading && hasResultsFileBeenLoaded ? (
        <div id={messageId} role="status" className="w-full text-center text-sm text-green-800">
          <p className="font-semibold tabular-nums">
            {responseCount} {t("totalResponses")}
          </p>
          {lastFilename && <p className="mt-1 text-xs text-gray-600 break-all">{lastFilename}</p>}
          {warnings.length > 0 && (
            <div className="mt-2 w-full rounded-lg border border-amber-200 bg-amber-50 p-3 text-left text-amber-900">
              <p className="font-semibold mb-1">{t("resultsCsvWarningTitle", { defaultValue: "Review imported results" })}</p>
              <ul className="list-disc pl-4 space-y-1">
                {warnings.map((warning) => (
                  <li key={warning.kind === "duplicate" ? warning.identifier : warning.kind}>
                    {warning.kind === "duplicate"
                      ? t("resultsCsvDuplicateIdentifier", {
                          defaultValue: "{{count}} repeated {{identifier}} identifier(s). All records were retained.",
                          count: warning.count,
                          identifier: warning.identifier,
                        })
                      : t("resultsCsvStatementCountMismatch", {
                          defaultValue: "Q-sorts contain {{actual}} statements, but the loaded statements file contains {{expected}}. Check that the settings belong to this project before exporting.",
                          actual: warning.actual,
                          expected: warning.expected,
                        })}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : null}
      {isLoading && (
        <span role="status" className="sr-only">{t("resultsCsvLoading", { defaultValue: "Processing results…" })}</span>
      )}
    </div>
  );
};

export { ResultsUploadButton };
