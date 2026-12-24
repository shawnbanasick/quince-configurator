import { useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { useTranslation } from "react-i18next";
import { useStore } from "../../globalState/useStore";
import type { LoadLanguageXml } from "../../globalState/createLanguageXmlSlice";
import { LanguageXmlError, parseLanguageXml } from "./parseLanguageXml";
import type { LanguageXmlErrorCode } from "./parseLanguageXml";

const xmlErrorMessages: Record<LanguageXmlErrorCode, string> = {
  invalidXml: "The selected file contains invalid or unsupported XML.",
  invalidRoot: "Please select a valid KADE language XML file.",
  noItems: "The language file contains no language entries.",
  missingId: "A language entry is missing its ID.",
  duplicateId: "The language file contains a duplicate ID: {{id}}.",
  invalidItem: "Language entries must contain encoded text, not nested XML elements.",
};

type UploadStatus =
  | { kind: "xmlError"; code: LanguageXmlErrorCode; id?: string }
  | { kind: "readError" }
  | { kind: "importError" }
  | { kind: "noSupportedItems" }
  | { kind: "ignoredItems"; count: number }
  | { kind: "success"; count: number };

const UploadAndReadLanguageXml = () => {
  const { t } = useTranslation();
  const loadLanguageXml = useStore(
    (state: { loadLanguageXml: LoadLanguageXml }) => state.loadLanguageXml,
  );

  const fileInputRef = useRef<HTMLInputElement>(null);
  const inProgress = useRef(false);
  const requestId = useRef(0);
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<UploadStatus | null>(null);

  useEffect(() => () => {
    // Invalidate a pending read if this component is unmounted.
    requestId.current += 1;
    inProgress.current = false;
  }, []);

  const handleFileSelection = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file || inProgress.current) return;

    const currentRequest = ++requestId.current;
    const isCurrent = () => requestId.current === currentRequest;
    inProgress.current = true;
    setIsLoading(true);
    setStatus(null);

    try {
      let data: string;
      try {
        data = await file.text();
      } catch {
        if (isCurrent()) setStatus({ kind: "readError" });
        return;
      }

      if (!isCurrent()) return;

      const entries = parseLanguageXml(data);
      const result = loadLanguageXml(entries);

      if (result.importedCount === 0) {
        setStatus({ kind: "noSupportedItems" });
      } else if (result.ignoredIds.length > 0) {
        setStatus({ kind: "ignoredItems", count: result.ignoredIds.length });
        console.warn("Unsupported language IDs skipped:", result.ignoredIds);
      } else {
        setStatus({ kind: "success", count: result.importedCount });
      }
    } catch (error) {
      if (!isCurrent()) return;
      if (error instanceof LanguageXmlError) {
        setStatus({ kind: "xmlError", code: error.code, id: error.itemId });
      } else {
        console.error("Error importing language XML", error);
        setStatus({ kind: "importError" });
      }
    } finally {
      if (isCurrent()) {
        inProgress.current = false;
        setIsLoading(false);
      }
    }
  };

  const getStatusMessage = () => {
    if (!status) return "";
    switch (status.kind) {
      case "xmlError":
        return t("languageXmlError_" + status.code, {
          defaultValue: xmlErrorMessages[status.code],
          id: status.id ?? "",
        });
      case "readError":
        return t("languageXmlReadError", { defaultValue: "Unable to read the selected file." });
      case "importError":
        return t("languageXmlImportError", { defaultValue: "Unable to import the language file." });
      case "noSupportedItems":
        return t("languageXmlNoSupportedItems", {
          defaultValue: "The file contains no supported language IDs. No changes were made.",
        });
      case "success":
        return t("languageXmlLoaded", {
          defaultValue: "Language file loaded. {{count}} entries imported.",
          count: status.count,
        });
      case "ignoredItems":
        return t("languageXmlIgnoredItems", {
          defaultValue: "Language file loaded. Unsupported language IDs skipped: {{count}}.",
          count: status.count,
        });
    }
  };

  const isWarning = status?.kind === "ignoredItems";
  const isSuccess = status?.kind === "success";

  return (
    <div className="flex flex-col items-center justify-center w-full" aria-busy={isLoading}>
      <input
        className="hidden"
        id="uploadXmlLanguage"
        type="file"
        name="xmlFile"
        accept=".xml,application/xml,text/xml"
        onChange={handleFileSelection}
        ref={fileInputRef}
        disabled={isLoading}
      />
      <button
        type="button"
        disabled={isLoading}
        className="flex flex-row gap-3 w-full max-w-[400px] items-center font-semibold justify-center cursor-pointer bg-orange-300 enabled:hover:opacity-50 disabled:opacity-60 disabled:cursor-not-allowed border border-gray-600 rounded-md p-2 mt-0"
        onClick={() => {
          if (!inProgress.current) fileInputRef.current?.click();
        }}
      >
        <svg className="w-[30px] shrink-0" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
          />
        </svg>
        {isLoading
          ? t("languageXmlLoading", { defaultValue: "Loading language file…" })
          : t("loadLanguage")}
      </button>
      {status && (
        <p
          role={isWarning || isSuccess ? "status" : "alert"}
          className={`mt-2 max-w-[400px] w-full text-sm text-center ${isWarning ? "text-amber-800" : isSuccess ? "text-green-800" : "text-red-700"}`}
        >
          {getStatusMessage()}
        </p>
      )}
    </div>
  );
};

export { UploadAndReadLanguageXml };
