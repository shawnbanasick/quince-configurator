import { useEffect, useId, useRef, useState, type ChangeEvent } from "react";
import { useStore } from "../../globalState/useStore";
import { useTranslation } from "react-i18next";
import ReactHTMLParser from "html-react-parser";
import { parseMapXml } from "./mapXmlUtils";
import { applyMapPatch } from "./mapStoreActions";

const UploadAndReadXmlMap = () => {
  const { t } = useTranslation();
  const inputId = useId();
  const input = useRef<HTMLInputElement>(null);
  const requestId = useRef(0);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  useEffect(() => () => { requestId.current += 1; }, []);
  const handleFileUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = ""; // Allow choosing the same file again.
    if (!file) return;
    const request = ++requestId.current;
    setLoading(true); setError("");
    try {
      const text = await file.text();
      if (request !== requestId.current) return;
      const patch = parseMapXml(text, useStore.getState().numStatements);
      applyMapPatch(patch);
    } catch (reason) {
      if (request === requestId.current) {
        setError(reason instanceof Error ? reason.message : String(reason));
      }
    } finally {
      if (request === requestId.current) setLoading(false);
    }
  };
  return <div className="flex flex-col items-center justify-center w-full">
    <button type="button" disabled={loading} onClick={() => input.current?.click()}
      className="flex flex-row gap-3 w-full max-w-[400px] items-center font-semibold justify-center cursor-pointer bg-orange-300 hover:opacity-50 border border-gray-600 rounded-md p-2 mt-5 disabled:opacity-50">
      <svg className="max-w-[30px] w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
      </svg>
      {loading ? t("loadingMap", { defaultValue: "Loading map…" }) : ReactHTMLParser(t("loadMap"))}
    </button>
    <input ref={input} className="hidden" id={inputId} type="file" name="xmlFile" accept=".xml,application/xml,text/xml" onChange={handleFileUpload}/>
    {error && <div role="alert" className="mt-3 text-sm text-red-700">{t("mapImportError", { defaultValue: "Unable to import map" })}: {error}</div>}
  </div>;
};
export { UploadAndReadXmlMap };
