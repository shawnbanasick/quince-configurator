import React, { createContext, useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import ReactHtmlParser from "html-react-parser";
import { decodeHTML } from "../utils/decodeHTML";
import { isEnabled, writeSurveyResponse } from "./surveyUtils";

const SurveyPreviewContext = createContext(false);

export function SurveyPreviewProvider({ children }) {
  return (
    <SurveyPreviewContext.Provider value={true}>
      {children}
    </SurveyPreviewContext.Provider>
  );
}

// Preserve HTML from trusted survey configuration. This is not a sanitizer.
export function parseSurveyHtml(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  const decoded = decodeHTML(value);
  return typeof decoded === "string" ? ReactHtmlParser(decoded) : null;
}

// Radio, checkbox and MultiSelect labels need plain text (including entities).
export function surveyOptionText(value) {
  const decoded = typeof value === "string" ? decodeHTML(value, true) : "";
  if (typeof decoded !== "string") return "";
  const readText = (node) => {
    if (Array.isArray(node)) return node.map(readText).join("");
    if (typeof node === "string" || typeof node === "number") return String(node);
    return React.isValidElement(node) ? readText(node.props.children) : "";
  };
  return readText(ReactHtmlParser(decoded));
}

export function useSurveyResponse(opts, preview = false) {
  const inPreview = useContext(SurveyPreviewContext);
  const [failedResponse, setFailedResponse] = useState(null);

  const save = (response) => {
    if (inPreview || preview) return true;
    try {
      writeSurveyResponse(window.localStorage, opts.itemNum, response);
      setFailedResponse(null);
      return true;
    } catch {
      // Never log or overwrite existing response data on a storage failure.
      setFailedResponse(response);
      return false;
    }
  };

  return {
    save,
    storageError: failedResponse !== null,
    retrySave: () => failedResponse !== null && save(failedResponse),
  };
}

export function NoSurveyOptions() {
  const { t } = useTranslation();
  return (
    <p className="text-sm text-slate-600">
      {t("surveyNoOptionsConfigured", { defaultValue: "No options configured." })}
    </p>
  );
}

export function SurveyQuestionContainer({
  opts,
  check,
  complete,
  storageError,
  retrySave,
  idPrefix,
  children,
  showNote = true,
}) {
  const { t } = useTranslation();
  const showWarning = isEnabled(opts.required) && isEnabled(check) && !complete;
  const note = showNote ? parseSurveyHtml(opts.note) : null;
  const label = parseSurveyHtml(opts.label);

  return (
    <section
      aria-labelledby={`${idPrefix}-label`}
      aria-describedby={note ? `${idPrefix}-note` : undefined}
      className={`mt-1 w-full max-w-[1300px] p-3 sm:w-10/12 sm:p-5 ${
        showWarning
          ? "bg-yellow-200 outline outline-2 outline-dashed outline-black"
          : "bg-[whitesmoke]"
      }`}
    >
      <div
        id={`${idPrefix}-label`}
        className="flex min-h-[20px] w-full items-center justify-center rounded-[3px] bg-gray-300 p-[5px] text-center text-[18px] break-words"
      >
        {label}
      </div>
      {note && (
        <div id={`${idPrefix}-note`} className="min-h-[35px] content-center break-words">
          {note}
        </div>
      )}
      <div className="mt-2 min-w-0">{children}</div>
      {showWarning && (
        <p role="status" className="mt-2 text-sm text-slate-800">
          {t("surveyRequiredResponseMissing", { defaultValue: "Required answer missing." })}
        </p>
      )}
      {storageError && (
        <div role="alert" className="mt-2 text-sm font-semibold text-red-700">
          <p>
            {t("surveyResponseSaveError", {
              defaultValue: "Your answer could not be saved. Please check storage availability and try again.",
            })}
          </p>
          {retrySave && (
            <button
              type="button"
              onClick={retrySave}
              className="mt-2 rounded border border-red-700 px-3 py-1"
            >
              {t("surveyRetrySave", { defaultValue: "Retry saving answer" })}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
