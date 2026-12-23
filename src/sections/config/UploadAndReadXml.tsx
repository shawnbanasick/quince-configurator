import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useStore } from "../../globalState/useStore";
import { parseConfig } from "./parseConfig";

const UploadAndParseXML: React.FC = () => {
  const { t } = useTranslation();
  const [error, setError] = useState("");

  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ): Promise<void> => {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) return;
    setError("");

    try {
      const { settings, surveyQuestions } = parseConfig(await file.text());
      const store: any = useStore.getState();
      settings.forEach(([setter, value]) => store[setter](value));
      store.setSurveyQuestionsArray(surveyQuestions);
      store.setIsConfigXmlLoaded(true);
    } catch (err) {
      console.error("Error loading config file", err);
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      input.value = ""; // lets the same file be chosen again
    }
  };

  return (
    <div className="flex flex-col items-center justify-center mt-2">
      <input
        className="sr-only peer"
        id="uploadXml"
        type="file"
        name="xmlFile"
        accept=".xml"
        onChange={handleFileUpload}
      />
      <label
        className="flex flex-row gap-3 w-[400px] items-center justify-center cursor-pointer bg-orange-300 hover:opacity-50 peer-focus-visible:ring-2 border border-gray-600 rounded-md p-2 pt-2 mt-5"
        htmlFor="uploadXml"
      >
        <svg
          className="max-w-[30px]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
          />
        </svg>
        {t("uploadXmlConfigFile")}
      </label>
      {error && (
        <p role="alert" className="text-red-700">
          {error}
        </p>
      )}
    </div>
  );
};

export default UploadAndParseXML;
