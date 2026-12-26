import React, { useId, useState } from "react";
import * as FileSaver from "file-saver";
import { useTranslation } from "react-i18next";
import { useStore } from "../../globalState/useStore";
import { generateStaContent, StaValidationError } from "./generateStaContent";
import type { StaValidationErrorCode } from "./generateStaContent";
import { getPqMethodFilename } from "./getPqMethodFilename";

interface StaExportState {
  currentStatements: string;
  studyTitle: string;
  numStatements: number | string;
}

const getCurrentStatements = (state: StaExportState) => state.currentStatements;
const getProjectName = (state: StaExportState) => state.studyTitle;
const getStatementCount = (state: StaExportState) => state.numStatements;

type ExportErrorCode = StaValidationErrorCode | "save";
type ExportStatus =
  | { kind: "error"; code: ExportErrorCode; details?: StaValidationError["details"] }
  | { kind: "requested"; filename: string; containsMarkup: boolean; containsNonAscii: boolean };

const errorMessages: Record<ExportErrorCode, string> = {
  noStatements: "Please load your statements.xml file first.",
  noProjectName: "Please load your config.xml file and provide a project name.",
  invalidCount: "The expected statement count is missing or invalid. Check the project settings.",
  blankStatement: "Statement {{line}} is blank. Correct the statements before exporting.",
  countMismatch: "The project expects {{expected}} statements, but the statement text contains {{actual}} lines.",
  save: "Unable to start the STA download. Please try again.",
};

const ExportStaButton: React.FC = () => {
  const { t } = useTranslation();
  const currentStatements = useStore(getCurrentStatements);
  const projectName = useStore(getProjectName);
  const numStatements = useStore(getStatementCount);
  const [feedback, setFeedback] = useState<{
    status: ExportStatus;
    projectName: string;
    currentStatements: string;
    numStatements: number | string;
  } | null>(null);
  const setStatus = (status: ExportStatus | null) => {
    setFeedback(status ? { status, projectName, currentStatements, numStatements } : null);
  };
  const statusId = useId();

  const handleOnClick = () => {
    setStatus(null);

    try {
      // Keep the original validation order: statements, project settings.
      if (typeof currentStatements !== "string" || !currentStatements.trim()) {
        throw new StaValidationError("noStatements");
      }
      if (typeof projectName !== "string" || !projectName.trim()) {
        throw new StaValidationError("noProjectName");
      }

      const prepared = generateStaContent(currentStatements, numStatements);
      const filename = getPqMethodFilename(projectName, "STA");

      // Blob strings are UTF-8 encoded. This correctly describes the existing
      // byte encoding; no BOM or legacy transcoding is introduced.
      const blob = new Blob([prepared.content], { type: "text/plain;charset=utf-8" });
      // Stay within the user's click event for browser download compatibility.
      FileSaver.saveAs(blob, filename);

      setStatus({
        kind: "requested",
        filename,
        containsMarkup: prepared.containsMarkup,
        containsNonAscii: prepared.containsNonAscii,
      });
    } catch (error) {
      setStatus(error instanceof StaValidationError
        ? { kind: "error", code: error.code, details: error.details }
        : { kind: "error", code: "save" });
    }
  };

  // Do not label an earlier download as belonging to modified settings.
  const visibleStatus =
    feedback &&
    feedback.projectName === projectName &&
    feedback.currentStatements === currentStatements &&
    feedback.numStatements === numStatements
      ? feedback.status
      : null;

  return (
    <div className="flex w-full min-w-0 max-w-[240px] flex-col items-center gap-2">
      <button
        type="button"
        onClick={handleOnClick}
        aria-describedby={visibleStatus ? statusId : undefined}
        className="flex w-full min-w-0 sm:min-w-[180px] items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
      >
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
        <span className="min-w-0 break-words">{t("downloadStaFile")}</span>
      </button>

      {visibleStatus?.kind === "error" && (
        <div id={statusId} role="alert" className="w-full rounded-lg border border-red-200 bg-red-50 p-3 text-left text-sm text-red-800 break-words">
          <p className="font-semibold mb-1">
            {t("exportStaErrorTitle", { defaultValue: "Unable to export STA file" })}
          </p>
          <p>
            {t("exportStaError_" + visibleStatus.code, {
              defaultValue: errorMessages[visibleStatus.code],
              ...visibleStatus.details,
            })}
          </p>
        </div>
      )}

      {visibleStatus?.kind === "requested" && (
        <div id={statusId} role="status" className="w-full text-center text-xs text-slate-600 break-words">
          <p>{t("exportStaDownloadRequested", {
            defaultValue: "Download requested: {{filename}}",
            filename: visibleStatus.filename,
          })}</p>

          {(visibleStatus.containsNonAscii || visibleStatus.containsMarkup) && (
            <div className="mt-2 rounded-lg border border-amber-200 bg-amber-50 p-2 text-left text-amber-900">
              {visibleStatus.containsNonAscii && (
                <p>{t("exportStaNonAsciiWarning", {
                  defaultValue: "Non-ASCII characters were preserved in UTF-8. Check that your PQMethod installation supports this encoding.",
                })}</p>
              )}
              {visibleStatus.containsMarkup && (
                <p className={visibleStatus.containsNonAscii ? "mt-1" : undefined}>
                  {t("exportStaMarkupWarning", {
                    defaultValue: "Some statement text appears to contain markup. It has been preserved without modification.",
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

export { ExportStaButton };
