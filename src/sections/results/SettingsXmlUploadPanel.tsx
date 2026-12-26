import React, { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import type { SettingsFile } from "./results.types";
import type { XmlFileStatuses, XmlImportErrorCode } from "./settingsXmlImport";

const errorMessages: Record<XmlImportErrorCode, string> = {
  duplicate: "More than one copy was selected. Select only one file with this name.",
  read: "Unable to read the file. Select it again to retry.",
  parse: "The XML could not be parsed or does not contain the expected data.",
  apply: "Unable to apply this file to the study settings.",
  noSupportedItems: "The file contains no supported language IDs. No changes were made.",
  statementsRequired: "Load valid statements.xml before importing this map.",
  mapNeedsReload: "The statement count changed. Reload map.xml to validate it against the new statements.",
  notMarkedLoaded: "The import finished but the store did not mark this file as loaded.",
};

interface SettingsXmlUploadPanelProps {
  settingsFiles: SettingsFile[];
  statuses: XmlFileStatuses;
  unknownNames: string[];
  isUploading: boolean;
  onUpload: (files: File[]) => Promise<void>;
}

export const SettingsXmlUploadPanel = ({
  settingsFiles, statuses, unknownNames, isUploading, onUpload,
}: SettingsXmlUploadPanelProps): React.ReactElement => {
  const { t } = useTranslation();
  const inputRef = useRef<HTMLInputElement>(null);
  const dragDepth = useRef(0);
  const [dragging, setDragging] = useState(false);
  const loadedCount = settingsFiles.filter((file) => file.loaded).length;

  const upload = (files: FileList | null) => {
    if (files?.length && !isUploading) void onUpload(Array.from(files));
  };

  return (
    <section className="bg-white rounded-2xl shadow-xl p-4 sm:p-8 border border-gray-100 mb-8" aria-busy={isUploading}>
      <div
        className={`flex flex-col items-center text-center rounded-2xl border-2 border-dashed px-4 py-8 sm:py-10 transition-colors
          ${dragging && !isUploading ? "border-blue-500 bg-blue-100" : "border-blue-300 bg-blue-50"}
          ${isUploading ? "opacity-80" : ""}`}
        onDragEnter={(event) => {
          event.preventDefault();
          if (isUploading) return;
          dragDepth.current++;
          setDragging(true);
        }}
        onDragOver={(event) => {
          event.preventDefault();
          event.dataTransfer.dropEffect = isUploading ? "none" : "copy";
        }}
        onDragLeave={(event) => {
          event.preventDefault();
          dragDepth.current = Math.max(0, dragDepth.current - 1);
          if (!dragDepth.current) setDragging(false);
        }}
        onDrop={(event) => {
          event.preventDefault();
          dragDepth.current = 0;
          setDragging(false);
          upload(event.dataTransfer.files);
        }}
      >
        <svg className="w-14 h-14 text-blue-600 mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
        <h2 className="text-xl sm:text-2xl font-semibold text-blue-900 mb-2">
          {t("resultsXmlUploadTitle", { defaultValue: "Upload settings files" })}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 max-w-xl mb-5">
          {t("resultsXmlUploadHint", { defaultValue: "Drag and drop XML files here, or select multiple files from your computer. You can upload all four at once or add individual files." })}
        </p>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".xml,application/xml,text/xml"
          className="hidden"
          disabled={isUploading}
          onChange={(event) => {
            const files = event.currentTarget.files;
            upload(files);
            event.currentTarget.value = "";
          }}
        />
        <button
          type="button"
          disabled={isUploading}
          onClick={() => inputRef.current?.click()}
          className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 disabled:cursor-wait disabled:opacity-70"
        >
          {isUploading
            ? t("resultsXmlUploadLoading", { defaultValue: "Loading settings files…" })
            : t("resultsXmlUploadSelect", { defaultValue: "Select XML files" })}
        </button>
      </div>

      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-semibold text-gray-900">{t("fileStatus")}</h3>
        <p role="status" className="text-sm text-slate-600">
          {t("resultsXmlUploadCount", {
            defaultValue: "{{loaded}} of {{total}} settings files loaded",
            loaded: loadedCount, total: settingsFiles.length,
          })}
        </p>
      </div>
      <div className="mt-3 h-2 bg-slate-100 rounded-full overflow-hidden" aria-hidden="true">
        <div className="h-full rounded-full bg-blue-600 transition-all motion-reduce:transition-none" style={{ width: `${loadedCount / Math.max(1, settingsFiles.length) * 100}%` }} />
      </div>
      <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {settingsFiles.map(({ name, loaded }) => {
          const status = statuses[name];
          const pending = status?.kind === "pending";
          const failed = status?.kind === "error" || status?.kind === "cancelled";
          const ignoredCount = status?.kind === "loaded" ? status.ignoredCount ?? 0 : 0;
          const message = status?.kind === "error"
            ? t("resultsXmlError_" + status.code, { defaultValue: errorMessages[status.code] })
            : status?.kind === "cancelled"
              ? t("resultsXmlUploadCancelled", { defaultValue: "Replacement cancelled. Select statements.xml again to retry." })
              : ignoredCount > 0
                ? t("languageXmlIgnoredItems", { defaultValue: "Language file loaded. Unsupported language IDs skipped: {{count}}.", count: ignoredCount })
                : status?.kind === "loaded" && status.importedCount !== undefined
                  ? t("languageXmlLoaded", { defaultValue: "Language file loaded. {{count}} entries imported.", count: status.importedCount })
                  : undefined;
          const label = pending
            ? t("resultsXmlUploadLoadingFile", { defaultValue: "Loading…" })
            : failed
              ? status?.kind === "cancelled"
                ? t("resultsXmlUploadCancelledLabel", { defaultValue: "Cancelled" })
                : t("resultsXmlUploadErrorLabel", { defaultValue: "Failed" })
              : loaded
                ? t("resultsFileLoaded", { defaultValue: "Loaded" })
                : t("resultsFileNotLoaded", { defaultValue: "Not loaded" });
          return (
            <li key={name} className={`min-w-0 rounded-xl border p-3 ${failed ? "border-red-200 bg-red-50" : "border-slate-200 bg-slate-50"}`}>
              <div className="flex items-center gap-2 flex-wrap">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-5 h-5 text-slate-500 shrink-0" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zm0 0v6h6M9 12l-2 2 2 2m6-4 2 2-2 2m-2-5-2 6" />
                </svg>
                <span className="font-medium text-slate-800 text-sm break-all">{name}</span>
                <span className={`ml-auto rounded-full px-2 py-1 text-xs font-semibold
                  ${failed ? "bg-red-100 text-red-800" : pending ? "bg-blue-100 text-blue-800" : loaded ? "bg-green-100 text-green-800" : "bg-slate-200 text-slate-700"}`}>
                  {loaded ? "✓ " : ""}{label}
                </span>
              </div>
              {message && <p className={`mt-2 text-sm break-words ${failed ? "text-red-800" : ignoredCount > 0 ? "text-amber-800" : "text-green-800"}`}>{message}</p>}
              {status?.kind === "error" && status.detail && (
                <p className="mt-1 text-xs text-red-800 break-words">{status.detail}</p>
              )}
            </li>
          );
        })}
      </ul>
      {unknownNames.length > 0 && (
        <div role="status" className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
          <p>{t("resultsXmlUploadUnknownFiles", { defaultValue: "The following files were skipped. Use the four expected filenames shown above." })}</p>
          <ul className="list-disc pl-5 mt-1 break-all">
            {unknownNames.map((name, index) => <li key={index}>{name}</li>)}
          </ul>
        </div>
      )}
    </section>
  );
};
