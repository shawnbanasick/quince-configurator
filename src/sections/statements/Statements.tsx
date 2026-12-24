import React from "react";
import { useStore } from "../../globalState/useStore.js";
import { useTranslation } from "react-i18next";
import { StatementTextArea } from "./StatementTextArea";
import { UploadAndReadXmlStatements } from "./UploadAndReadXmlStatements";
import { generateStatementsXml } from "./generateStatementsXml";
import { downloadFile } from "./downloadFile";
import { getStatementLines } from "./statementUtils";
import ReactHtmlParser from "html-react-parser";

interface State {
  currentStatements: string;
  version: string;
  displayMode: string;
}

const getCurrentStatements = (state: State) => state.currentStatements;
const getVersion = (state: State) => state.version;
const getDisplayMode = (state: State) => state.displayMode;

interface ActionCardProps {
  children: React.ReactNode;
  description: React.ReactNode;
}

const ActionCard = ({ children, description }: ActionCardProps) => (
  <div className="flex min-w-0 flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white p-4 shadow-lg transition-shadow hover:shadow-xl">
    <div className="mb-4 w-full max-w-[400px] text-center text-sm text-gray-600 md:min-h-[60px]">
      {description}
    </div>
    <div className="flex w-full items-center justify-center">
      {children}
    </div>
  </div>
);

const InfoCard = ({ children }: { children: React.ReactNode }) => (
  <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 sm:p-6">
    <div className="flex items-start gap-4">
      <svg className="h-6 w-6 shrink-0 text-blue-600" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <div className="min-w-0 text-blue-800">{children}</div>
    </div>
  </div>
);

const Statements: React.FC = () => {
  const { t } = useTranslation();
  const currentStatements = useStore(getCurrentStatements) ?? "";
  const version = useStore(getVersion);
  const isBeginnerMode = useStore(getDisplayMode) === "beginner";
  const hasStatements = getStatementLines(currentStatements).length > 0;
  const [downloadError, setDownloadError] = React.useState("");

  const handleDownloadStatements = (): void => {
    setDownloadError("");
    try {
      const { studyTitle, xmlFileVersion, xmlIterationDate } = useStore.getState();
      const xmlContent = generateStatementsXml(currentStatements, {
        studyTitle, xmlFileVersion, xmlIterationDate,
      });
      downloadFile(new Blob([xmlContent], { type: "application/xml;charset=utf-8" }), "statements.xml");
    } catch (error) {
      console.error("Error downloading statements:", error);
      setDownloadError(t("statementXmlExportError", {
        defaultValue: "Unable to export the statements. Check for invalid or reserved characters and try again.",
      }));
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
              <svg
                className="w-10 h-10 text-white"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            {t("statementPageTitle")}
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t("statementPageTitleDescription")}
          </p>
        </div>

        {isBeginnerMode && (
          <div id="infoCardContainer" className="mb-8 flex flex-col gap-3">
            <InfoCard>{ReactHtmlParser(t("statementInfoCard1"))}</InfoCard>
            <InfoCard>{ReactHtmlParser(t("statementInfoCard2"))}</InfoCard>
            <InfoCard>{ReactHtmlParser(t("statementInfoCard3"))}</InfoCard>
          </div>
        )}

        <div className="mb-12 grid gap-8 md:grid-cols-2">
          <ActionCard description={ReactHtmlParser(t("uploadStatementsXmlDescriptionText"))}>
            <UploadAndReadXmlStatements />
          </ActionCard>
          <ActionCard description={ReactHtmlParser(t("downloadStatementsXmlDescriptionText"))}>
            <div className="flex w-full min-w-0 flex-col items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadStatements}
                disabled={!hasStatements}
                className="flex w-full max-w-[400px] items-center justify-center gap-3 rounded-md border border-gray-600 bg-orange-300 p-2 hover:bg-orange-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <svg className="h-[30px] w-[30px] shrink-0" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                {t("saveStatements")}
              </button>
              {downloadError && <p role="alert" className="text-sm text-red-700">{downloadError}</p>}
            </div>
          </ActionCard>
        </div>

        {/* Statement Editor Section */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white p-4 sm:p-8">
            <h2 className="text-2xl font-semibold mb-2">
              {t("statementEditor")}
            </h2>
            <div className="text-green-100">
              {t("createOrEditYourQsortStatements")}
            </div>
          </div>
          <div className="p-4 sm:p-8">
            <div className="max-w-5xl mx-auto">
              <StatementTextArea />
            </div>
          </div>
        </div>

        {/* Version Information */}
        {version && (
          <div className="mt-4 text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-gray-100 text-gray-700">
              <div className="w-2 h-2 rounded-full mr-2 bg-gray-400"></div>
              {t("versionLabel", { defaultValue: "Version" })}: {version}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export { Statements };
