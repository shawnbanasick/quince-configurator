import React from "react";
import { useTranslation } from "react-i18next";
import { ExportStaButton } from "./ExportStaButton";
import { ExportDatButton } from "./ExportDatButton";
import { ExportToZipButton } from "./ExportToZipButton";
import { ExportWordButton } from "./ExportWordButton";
import { SafeExportSubtitle } from "./SafeExportSubtitle";
import type { OutputFormat, ParticipantIdentifier, ResultsData } from "./results.types";
import type { ParticipantValidation } from "./participantIdentifiers";

interface ExportActionsProps {
  data: ResultsData;
  participantIdentifier: ParticipantIdentifier;
  outputFormat: OutputFormat;
  validation: ParticipantValidation;
  importErrorCount: number;
}

const ExportItem = ({
  description, children,
}: { description: string; children: React.ReactNode }): React.ReactElement => (
  <div className="min-w-0 flex flex-col items-center space-y-2 max-w-full">
    {children}
    <span className="text-sm text-gray-500 text-center break-words">{description}</span>
  </div>
);

export const ExportActions = ({
  data, participantIdentifier, outputFormat, validation, importErrorCount,
}: ExportActionsProps): React.ReactElement => {
  const { t } = useTranslation();
  const { names, invalidShape, missingCount, duplicateCount } = validation;
  const isKade = outputFormat === "kadeZip";
  const warnings: string[] = [];

  if (invalidShape) {
    warnings.push(t("resultsInvalidParticipantIdentifiers", {
      defaultValue: "The selected participant identifiers are invalid or do not match the number of responses. Choose another identifier or re-import the results. Participant-dependent exports are unavailable.",
    }));
  }
  if (missingCount > 0) {
    warnings.push(t("resultsMissingParticipantIdentifiers", {
      count: missingCount,
      defaultValue: "{{count}} participant identifier(s) are blank.",
    }));
  }
  if (duplicateCount > 0) {
    warnings.push(t("resultsDuplicateParticipantIdentifiers", {
      count: duplicateCount,
      defaultValue: "{{count}} participant identifier(s) repeat an earlier identifier.",
    }));
  }
  if (importErrorCount > 0) {
    warnings.push(t("resultsParticipantImportErrors", {
      count: importErrorCount,
      defaultValue: "The participant-name importer reported {{count}} issue(s). Review the imported results before exporting.",
    }));
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-8 border border-gray-100">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">{t("downloadResultsAndAnalysis")}</h2>
        <div className="text-gray-600 break-words">
          <SafeExportSubtitle text={t(isKade ? "exportSubtitleKade" : "exportSubtitlePqmethod")} />
        </div>
      </div>

      {warnings.length > 0 && (
        <div role="status" className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-900 mb-6">
          <h3 className="font-semibold mb-2">
            {t("resultsParticipantWarningTitle", { defaultValue: "Participant identifier warning" })}
          </h3>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            {warnings.map((warning, index) => <li key={index}>{warning}</li>)}
          </ul>
          {!invalidShape && (missingCount > 0 || duplicateCount > 0) && (
            <p className="text-sm mt-2">
              {t("resultsParticipantWarningHint", {
                defaultValue: "Consider choosing another identifier before exporting. The original identifiers will be preserved.",
              })}
            </p>
          )}
        </div>
      )}

      <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-6">
        {isKade ? (
          !invalidShape && (
            <ExportItem description={t("analysisDataForKade")}>
              <ExportToZipButton userData={data} participantIdent={participantIdentifier} />
            </ExportItem>
          )
        ) : (
          <>
            <ExportItem description={t("staFileForPqmethod")}>
              <ExportStaButton />
            </ExportItem>
            {!invalidShape && (
              <ExportItem description={t("datFileForPqmethod")}>
                <ExportDatButton userData={data} partNames={names} />
              </ExportItem>
            )}
          </>
        )}
        {!invalidShape && (
          <ExportItem description={t("wordFileDescription")}>
            <ExportWordButton userData={data} participantIdent={participantIdentifier} partNames={names} />
          </ExportItem>
        )}
      </div>
    </div>
  );
};
