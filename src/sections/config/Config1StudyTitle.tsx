import React from "react";
import { useTranslation } from "react-i18next";
import { useStore } from "../../globalState/useStore";
import { UserTextInput } from "../utils/UserTextInput";
import { ConfigSection } from "./ConfigSection";
import type { ConfigState } from "./configState";

const getStudyTitle = (state: ConfigState) => state.studyTitle;
const getSetStudyTitle = (state: ConfigState) => state.setStudyTitle;

const Config1StudyTitle: React.FC = () => {
  const studyTitle = useStore(getStudyTitle);
  const setStudyTitle = useStore(getSetStudyTitle);
  const { t } = useTranslation();

  return (
    <ConfigSection title={`1. ${t("studyTitle")}`}>
      <UserTextInput
        classNameText="mt-4 block w-[420px] px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        classNameLabel="min-w-[150px] content-center pt-1 mr-1"
        highlight
        label={`1a. ${t("studyTitle")}:`}
        placeholder={t("enterStudyTitle")}
        name="studyNameInput"
        value={studyTitle}
        onChange={(event) => setStudyTitle(event.target.value)}
      />
    </ConfigSection>
  );
};

export { Config1StudyTitle };
