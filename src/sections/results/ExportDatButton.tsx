import React, { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import * as FileSaver from "file-saver";
import { useStore } from "../../globalState/useStore";
import {
  createPQMethodDATDetails,
  DatValidationError,
  getSortsFromResults,
} from "./createPqmethodDat";
import type {
  DatErrorCode,
  DatErrorDetails,
  DatExportResult,
} from "./createPqmethodDat";
import { generateStaContent, StaValidationError } from "./generateStaContent";
import type { StaValidationErrorCode } from "./generateStaContent";
import {
  getPqMethodFilename,
  getPqMethodFileBase,
} from "./getPqMethodFilename";
import { formatParticipantMapping } from "./formatParticipantMapping";

interface StoreState {
  studyTitle: string;
  currentStatements: string;
  numStatements: number | string;
  mapInputQsortPattern: number[];
}
interface ExportDatButtonProps {
  partNames: string[] | undefined;
  // Existing parent passes parsed QSortRecord objects. Validate at the boundary.
  userData: unknown;
}
const getProjectName = (s: StoreState) => s.studyTitle;
const getCurrentStatements = (s: StoreState) => s.currentStatements;
const getStatementCount = (s: StoreState) => s.numStatements;
const getMapInputQsortPattern = (s: StoreState) => s.mapInputQsortPattern;

type ErrorCode = DatErrorCode | StaValidationErrorCode | "mappingSave";
type ErrorDetails = DatErrorDetails & StaValidationError["details"];
type Status =
  | { kind: "error"; code: ErrorCode; details?: ErrorDetails }
  | {
      kind: "requested";
      filename: string;
      prepared: DatExportResult;
      mappingFilename: string;
      mappingFailed?: boolean;
    };

const errorMessages: Record<ErrorCode, string> = {
  projectName: "Please load your config.xml file and provide a project name.",
  projectTitleControl:
    "The project title contains a line break or control character.",
  noResults: "Please load your Baserow CSV data file first.",
  tooManyResults:
    "This DAT layout supports up to {{expected}} participants; {{actual}} were supplied.",
  statementCount: "This DAT layout requires a statement count from 1 to 999.",
  map: "The Q-sort map is missing or contains invalid distribution counts.",
  mapCount:
    "The map contains {{actual}} positions, but the project has {{expected}} statements.",
  nameCount:
    "Expected {{expected}} participant identifiers, but received {{actual}}.",
  name: "Participant {{row}} has an empty or invalid identifier. Select another identifier.",
  sort: "Participant {{row}} has no valid Q-sort data.",
  sortLength:
    "Participant {{row}} has {{actual}} scores; {{expected}} are required.",
  score: "Participant {{row}}, statement {{statement}} has an invalid score.",
  scoreRange:
    "Participant {{row}}, statement {{statement}} has a score outside the map range ({{min}} to {{max}}).",
  noStatements: "Please load your statements.xml file first.",
  noProjectName: "Please load your config.xml file and provide a project name.",
  invalidCount:
    "The expected statement count is missing or invalid. Check the settings.",
  blankStatement:
    "Statement {{line}} is blank. Correct the statements before exporting.",
  countMismatch:
    "The project expects {{expected}} statements, but the statement text contains {{actual}} lines.",
  save: "Unable to start the DAT download. Please try again.",
  mappingSave: "Unable to start the identifier mapping download.",
};

const ExportDatButton: React.FC<ExportDatButtonProps> = ({
  userData,
  partNames,
}) => {
  const { t } = useTranslation();
  const projectName = useStore(getProjectName);
  const currentStatements = useStore(getCurrentStatements);
  const numStatements = useStore(getStatementCount);
  const mapInputQsortPattern = useStore(getMapInputQsortPattern);
  const statusId = useId();

  const [feedback, setFeedback] = useState<{
    status: Status;
    projectName: string;
    currentStatements: string;
    numStatements: number | string;
    mapInputQsortPattern: number[];
    userData: unknown;
    partNames: string[] | undefined;
  } | null>(null);
  const setStatus = (status: Status | null) =>
    setFeedback(
      status
        ? {
            status,
            projectName,
            currentStatements,
            numStatements,
            mapInputQsortPattern,
            userData,
            partNames,
          }
        : null,
    );
  // Results.tsx may recreate the identifier array on unrelated renders.
  const previousNames = feedback?.partNames;
  const namesUnchanged =
    previousNames === partNames ||
    (Array.isArray(previousNames) &&
      Array.isArray(partNames) &&
      previousNames.length === partNames.length &&
      previousNames.every((name, i) => name === partNames[i]));
  const visibleStatus =
    feedback &&
    feedback.projectName === projectName &&
    feedback.currentStatements === currentStatements &&
    feedback.numStatements === numStatements &&
    feedback.mapInputQsortPattern === mapInputQsortPattern &&
    feedback.userData === userData &&
    namesUnchanged
      ? feedback.status
      : null;

  const handleExport = () => {
    setStatus(null);
    try {
      if (typeof projectName !== "string" || !projectName.trim())
        throw new DatValidationError("projectName");
      const sorts = getSortsFromResults(userData);
      // Exactly the same line/count validation used in ExportStaButton.
      const { statementCount } = generateStaContent(
        currentStatements,
        numStatements,
      );
      const prepared = createPQMethodDATDetails(
        projectName,
        sorts,
        statementCount,
        mapInputQsortPattern,
        partNames,
      );
      const filename = getPqMethodFilename(projectName, "DAT");
      const mappingFilename = getPqMethodFileBase(projectName) + "-ids.txt";
      const blob = new Blob([prepared.content], {
        type: "text/plain;charset=utf-8",
      });
      FileSaver.saveAs(blob, filename);
      setStatus({ kind: "requested", filename, prepared, mappingFilename });
    } catch (error) {
      setStatus(
        error instanceof DatValidationError ||
          error instanceof StaValidationError
          ? { kind: "error", code: error.code, details: error.details }
          : { kind: "error", code: "save" },
      );
    }
  };

  const downloadMapping = () => {
    if (visibleStatus?.kind !== "requested") return;
    try {
      // Local, optional sidecar. Never sent to a server or logged.
      const text = formatParticipantMapping(
        visibleStatus.filename,
        projectName,
        visibleStatus.prepared.aliases,
        {
          title: t("exportDatMappingTitle", {
            defaultValue: "PQMethod participant identifier mapping",
          }),
          project: t("exportDatMappingProject", { defaultValue: "Project" }),
          datFile: t("exportDatMappingFile", { defaultValue: "DAT file" }),
          total: t("exportDatMappingTotal", {
            defaultValue: "Total participants",
          }),
          participant: t("exportDatMappingParticipant", {
            defaultValue: "Participant",
          }),
          original: t("exportDatMappingOriginal", {
            defaultValue: "Original identifier",
          }),
          exported: t("exportDatMappingExported", {
            defaultValue: "PQMethod identifier",
          }),
          escapedNote: t("exportDatMappingEscapedNote", {
            defaultValue:
              "Backslashes and control characters are shown as escape sequences.",
          }),
        },
      );
      const blob = new Blob(["\uFEFF", text], {
        type: "text/plain;charset=utf-8",
      });
      FileSaver.saveAs(blob, visibleStatus.mappingFilename);
      if (visibleStatus.mappingFailed)
        setStatus({ ...visibleStatus, mappingFailed: false });
    } catch {
      setStatus({ ...visibleStatus, mappingFailed: true });
    }
  };

  // Preserve the original no-results visibility rule, using the actual prop.
  if (!Array.isArray(userData) || !userData.length) return null;

  return (
    <div className="flex w-full min-w-0 max-w-[240px] flex-col items-center gap-2">
      <button
        type="button"
        onClick={handleExport}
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
        <span className="min-w-0 break-words">{t("downloadDatFile")}</span>
      </button>

      {visibleStatus?.kind === "error" && (
        <div
          id={statusId}
          role="alert"
          className="w-full rounded-lg border border-red-200 bg-red-50 p-3 text-left text-sm text-red-800 break-words"
        >
          <p className="font-semibold mb-1">
            {t("exportDatErrorTitle", {
              defaultValue: "Unable to export DAT file",
            })}
          </p>
          <p>
            {t("exportDatError_" + visibleStatus.code, {
              defaultValue: errorMessages[visibleStatus.code],
              ...visibleStatus.details,
            })}
          </p>
        </div>
      )}

      {visibleStatus?.kind === "requested" && (
        <div
          id={statusId}
          role="status"
          className="w-full text-center text-xs text-slate-600 break-words"
        >
          <p>
            {t("exportDatDownloadRequested", {
              defaultValue: "Download requested: {{filename}}",
              filename: visibleStatus.filename,
            })}
          </p>
          {(visibleStatus.prepared.aliasesChanged > 0 ||
            visibleStatus.prepared.unforcedCount > 0 ||
            visibleStatus.prepared.nonAsciiTitle ||
            visibleStatus.prepared.titleTruncated) && (
            <div className="mt-2 space-y-2 rounded-lg border border-amber-200 bg-amber-50 p-2 text-left text-amber-900">
              {visibleStatus.prepared.aliasesChanged > 0 && (
                <>
                  <p>
                    {t("exportDatAliasWarning", {
                      defaultValue:
                        "{{count}} participant label(s) were adapted for PQMethod. Original identifiers and Q-sorts are unchanged.",
                      count: visibleStatus.prepared.aliasesChanged,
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
                  {visibleStatus.mappingFailed && (
                    <p role="alert">
                      {t("exportDatError_mappingSave", {
                        defaultValue: errorMessages.mappingSave,
                      })}
                    </p>
                  )}
                </>
              )}
              {visibleStatus.prepared.unforcedCount > 0 && (
                <p>
                  {t("exportDatUnforcedWarning", {
                    defaultValue:
                      "{{count}} Q-sort(s) differ from the Q sort pattern. Their original q sort values were retained.",
                    count: visibleStatus.prepared.unforcedCount,
                  })}
                </p>
              )}
              {visibleStatus.prepared.titleTruncated && (
                <p>
                  {t("exportDatTitleTruncated", {
                    defaultValue:
                      "The project title was shortened to fit the DAT header.",
                  })}
                </p>
              )}
              {visibleStatus.prepared.nonAsciiTitle && (
                <p>
                  {t("exportDatNonAsciiTitle", {
                    defaultValue:
                      "The project title contains UTF-8 characters. Check PQMethod's encoding support.",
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

export { ExportDatButton };
