import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { ResultsUploadButton } from "./ResultsUploadButton";
import { useStore } from "../../globalState/useStore";
import { extractPartNames } from "./extractPartNames";
import { BaserowExportGuide } from "./BaserowExportGuide.tsx";
import { ResultsHeader } from "./ResultsHeader";
import { ResultsSummary } from "./ResultsSummary";
import { SettingsXmlUploadPanel } from "./SettingsXmlUploadPanel";
import { useResultsSettingsUpload } from "./useResultsSettingsUpload";
import { isBlockingXmlStatus } from "./settingsXmlImport";
import { ExportOptions } from "./ExportOptions";
import { ExportActions } from "./ExportActions";
import { extractProjectNameFromResults } from "./extractProjectName";
import { countImportErrors, getParticipantNames } from "./participantIdentifiers";
import type { OutputFormat, ParticipantIdentifier, ResultsStoreState, SettingsFile } from "./results.types";

const getData = (state: ResultsStoreState) => state.cleanedResults;
const getIsConfigXmlLoaded = (state: ResultsStoreState) => state.isConfigXmlLoaded;
const getIsStatementsXmlLoaded = (state: ResultsStoreState) => state.isStatementsXmlLoaded;
const getIsMapXmlLoaded = (state: ResultsStoreState) => state.isMapXmlLoaded;
const getIsLanguageXmlLoaded = (state: ResultsStoreState) => state.isLanguageXmlLoaded;

const Results: React.FC = () => {
  const { t } = useTranslation();
  const data = useStore(getData);
  const isConfigXmlLoaded = useStore(getIsConfigXmlLoaded);
  const isStatementsXmlLoaded = useStore(getIsStatementsXmlLoaded);
  const isMapXmlLoaded = useStore(getIsMapXmlLoaded);
  const isLanguageXmlLoaded = useStore(getIsLanguageXmlLoaded);
  const [outputFormat, setOutputFormat] = useState<OutputFormat>("kadeZip");
  const [participantIdentifier, setParticipantIdentifier] =
    useState<ParticipantIdentifier>("randomId");

  const { statuses, unknownNames, isUploading, uploadFiles } = useResultsSettingsUpload();

  const rawSettingsFiles: SettingsFile[] = [
    { name: "config.xml", loaded: isConfigXmlLoaded },
    { name: "statements.xml", loaded: isStatementsXmlLoaded },
    { name: "map.xml", loaded: isMapXmlLoaded },
    { name: "language.xml", loaded: isLanguageXmlLoaded },
  ];

  // A failed replacement does not erase the editor's previous settings,
  // but must not make an export look ready with stale files.
  const settingsFiles = rawSettingsFiles.map((file) => ({
    ...file,
    loaded: file.loaded && !isBlockingXmlStatus(statuses[file.name]),
  }));

  const responseCount = Array.isArray(data) ? data.length : 0;
  const hasData = responseCount > 0;
  const isReadyToExport = hasData && !isUploading && settingsFiles.every((file) => file.loaded);
  const projectName = extractProjectNameFromResults(data);

  // Computation is pure: never write to the store during rendering.
  // Failure to extract identifiers is reported by validation, not thrown into React.
  const extractedNames = useMemo((): unknown => {
    if (!isReadyToExport) return undefined;
    try {
      return extractPartNames(data);
    } catch {
      return undefined;
    }
  }, [data, isReadyToExport]);

  const validation = useMemo(
    () => getParticipantNames(extractedNames, participantIdentifier, responseCount),
    [extractedNames, participantIdentifier, responseCount]
  );
  const importErrorCount = countImportErrors(extractedNames);

  return (
    <div className="min-h-[100%] bg-gradient-to-br from-slate-50 to-blue-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ResultsHeader />
        <div className="bg-white rounded-2xl shadow-xl p-1 mb-8 border border-gray-100">
          <div className="flex flex-col justify-center items-center mt-2 mb-1 text-center">
            <div className="text-gray-600 w-[90%] mb-2">{t("beginExportProcess")}</div>
            <ResultsUploadButton />
          </div>
        </div>

        <SettingsXmlUploadPanel
          settingsFiles={settingsFiles}
          statuses={statuses}
          unknownNames={unknownNames}
          isUploading={isUploading}
          onUpload={uploadFiles}
        />

        {hasData ? (
          <>
            <ResultsSummary
              projectName={projectName}
              responseCount={responseCount}
              settingsFiles={settingsFiles}
              isReadyToExport={isReadyToExport}
              isUploading={isUploading}
            />
            {isReadyToExport && (
              <>
                <ExportOptions
                  participantIdentifier={participantIdentifier}
                  onParticipantChange={setParticipantIdentifier}
                  outputFormat={outputFormat}
                  onOutputChange={setOutputFormat}
                />
                <ExportActions
                  data={data}
                  participantIdentifier={participantIdentifier}
                  outputFormat={outputFormat}
                  validation={validation}
                  importErrorCount={importErrorCount}
                />
              </>
            )}
          </>
        ) : (
          <BaserowExportGuide />
        )}
      </div>
    </div>
  );
};

export { Results };
