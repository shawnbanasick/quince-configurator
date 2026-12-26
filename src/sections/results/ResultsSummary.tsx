import React from "react";
import { useTranslation } from "react-i18next";
import type { SettingsFile } from "./results.types";

interface ResultsSummaryProps {
  projectName: string;
  responseCount: number;
  settingsFiles: SettingsFile[];
  isReadyToExport: boolean;
  isUploading: boolean;
}

export const ResultsSummary = ({
  projectName,
  responseCount,
  settingsFiles,
  isReadyToExport,
  isUploading,
}: ResultsSummaryProps): React.ReactElement => {
  const { t } = useTranslation();
  const loadedCount = settingsFiles.filter((file) => file.loaded).length;

  return (
    <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-8 border border-gray-100 mt-8 mb-8">
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">
        {t("fileStatus")}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="min-w-0 text-center p-4 lg:p-6 bg-blue-50 rounded-xl">
          <div className="text-2xl font-bold text-blue-600 mb-2 break-words">
            {projectName}
          </div>
          <div className="text-xl text-gray-900">
            {responseCount} {t("participants")}
          </div>
        </div>
        <div className="min-w-0 text-center p-4 lg:p-6 bg-green-50 rounded-xl">
          <div className="text-2xl font-bold text-green-600 mb-2">
            {loadedCount} / {settingsFiles.length} {t("settingsFilesLoaded")}
          </div>
        </div>
        <div
          className={`min-w-0 text-center p-4 lg:p-6 rounded-xl ${isReadyToExport ? "bg-green-50" : "bg-purple-50"}`}
        >
          <div
            className={`text-2xl font-bold mb-2 break-words ${isReadyToExport ? "text-green-600" : "text-purple-600"}`}
            role="status"
          >
            {isUploading
              ? t("resultsXmlUploadLoading", {
                  defaultValue: "Loading settings files…",
                })
              : isReadyToExport
                ? t("ready")
                : t("loadSettingsFiles")}
          </div>
          <div className="text-sm text-gray-600">{t("status")}</div>
        </div>
      </div>
    </div>
  );
};
