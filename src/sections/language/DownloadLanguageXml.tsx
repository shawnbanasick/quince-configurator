import { useState } from "react";
import { useTranslation } from "react-i18next";
import { generateLanguageXml, LanguageExportError } from "./generateLanguageXml";

type ExportFailure = { fieldId?: string };

const DownloadLanguageXml = () => {
  const { t } = useTranslation();
  const [failure, setFailure] = useState<ExportFailure | null>(null);

  const handleFileDownload = () => {
    setFailure(null);
    let url: string | undefined;
    let link: HTMLAnchorElement | undefined;

    try {
      const xmlContent = generateLanguageXml();
      const blob = new Blob([xmlContent], { type: "application/xml;charset=utf-8" });
      url = URL.createObjectURL(blob);
      link = document.createElement("a");
      link.href = url;
      link.download = "language.xml";
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
    } catch (error) {
      console.error("Unable to export language XML", error);
      setFailure(error instanceof LanguageExportError ? { fieldId: error.fieldId } : {});
    } finally {
      link?.remove();
      // Give the browser time to start the download before releasing its URL.
      if (url !== undefined) {
        const objectUrl = url;
        window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full">
      <button
        type="button"
        className="flex items-center justify-center gap-2 w-full max-w-[400px] min-h-[44px] cursor-pointer font-semibold bg-orange-300 hover:bg-orange-500 border border-gray-600 rounded-md p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
        id="downloadXml"
        onClick={handleFileDownload}
      >
        <svg className="w-[30px] shrink-0" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
        {t("downloadXmlLanguageFile")}
      </button>
      {failure && (
        <p role="alert" className="mt-2 max-w-[400px] text-sm text-center text-red-700 break-words">
          {failure.fieldId
            ? t("languageXmlExportFieldError", {
                defaultValue: "Cannot export the language field {{id}}. Check for unsupported characters or ambiguous HTML placeholder braces.",
                id: failure.fieldId,
              })
            : t("languageXmlExportError", { defaultValue: "Unable to download the language XML file. Please try again." })}
        </p>
      )}
    </div>
  );
};

export { DownloadLanguageXml };
