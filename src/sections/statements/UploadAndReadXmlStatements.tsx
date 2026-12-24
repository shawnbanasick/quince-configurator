import React, { useEffect, useId, useRef, useState } from "react";
import { useStore } from "../../globalState/useStore.js";
import { useTranslation } from "react-i18next";
import { parseStatementsXml } from "./parseStatementsXml";
import type { SetStatementsData } from "./statementUtils";

const getSetStatementsData = (state: { setStatementsData: SetStatementsData }) =>
  state.setStatementsData;

const UploadAndReadXmlStatements: React.FC = () => {
  const { t } = useTranslation();
  const setStatementsData = useStore(getSetStatementsData);
  const inputId = useId();
  const errorId = useId();
  const requestId = useRef(0);
  const [isReading, setIsReading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => () => { requestId.current += 1; }, []);

  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ): Promise<void> => {
    const file = event.currentTarget.files?.[0];
    // Reset immediately to allow selecting the same file again.
    event.currentTarget.value = "";
    if (!file) return;

    const id = ++requestId.current;
    setErrorMessage("");
    setIsReading(true);

    try {
      const statements = parseStatementsXml(await file.text());
      if (id !== requestId.current) return;
      const statementText = statements.join("\n");
      const existing = useStore.getState().currentStatements ?? "";
      if (existing.trim() && existing !== statementText &&
        !window.confirm(t("confirmReplaceStatements", {
          defaultValue: "Replace the statements currently in the editor?",
        }))) {
        return;
      }
      setStatementsData(statementText, statements.length, true);
    } catch (error) {
      if (id !== requestId.current) return;
      console.error("Error importing statements:", error);
      setErrorMessage(t("statementXmlImportError", {
        defaultValue: "Unable to import this statements XML file. Please check the file and try again.",
      }));
    } finally {
      if (id === requestId.current) setIsReading(false);
    }
  };

  return (
    <div className="flex w-full min-w-0 flex-col items-center gap-2">
      <input
        className="peer sr-only"
        id={inputId}
        type="file"
        name="xmlFile"
        accept=".xml,application/xml,text/xml"
        onChange={handleFileUpload}
        disabled={isReading}
        aria-describedby={errorMessage ? errorId : undefined}
      />
      <label
        className={`flex w-full max-w-[400px] items-center justify-center gap-3 rounded-md border border-gray-600 bg-orange-300 p-2 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 ${isReading ? "cursor-wait opacity-60" : "cursor-pointer hover:bg-orange-400"}`}
        htmlFor={inputId}
      >
        <svg className="h-[30px] w-[30px] shrink-0" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
        {isReading ? t("readingStatements", { defaultValue: "Reading statements…" }) : t("loadStatements")}
      </label>
      {errorMessage && <p id={errorId} role="alert" className="text-sm text-red-700">{errorMessage}</p>}
    </div>
  );
};

export { UploadAndReadXmlStatements };
