import React from "react";
import { useStore } from "../../globalState/useStore";
import { useTranslation } from "react-i18next";
import { BooleanToggle } from "../utils/BooleanToggle";

const getShowSurvey = (state) => state.showSurvey;
const getSetShowSurvey = (state) => state.setShowSurvey;

const Config12SurveyOptions: React.FC = () => {
  const { t } = useTranslation();
  const showSurvey = useStore(getShowSurvey);
  const setShowSurvey = useStore(getSetShowSurvey);

  return (
    <div className="flex flex-col pt-6 pb-2 hover:bg-gray-100 hover:outline outline-2 outline-zinc-600 p-2 hover:rounded-md">
      <div className="flex flex-row content-center gap-5 mt-3">
        <span className="text-lg font-title font-semibold">12. {t("surveyOptions")}</span>
      </div>

      <BooleanToggle
        label={<mark>{`12a. ${t("includeSurvey")}:`}</mark>}
        name="showSurvey"
        value={showSurvey}
        onChange={setShowSurvey}
      />
    </div>
  );
};

export { Config12SurveyOptions };
