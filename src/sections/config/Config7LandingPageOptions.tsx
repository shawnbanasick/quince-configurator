import React, { useId } from "react";
import { useTranslation } from "react-i18next";
import { useStore } from "../../globalState/useStore";
import { Radio } from "../utils/RadioButtons";
import { UserTextInput } from "../utils/UserTextInput";

interface State {
  initialScreen: string;
  setInitialScreen: (value: string) => void;
  accessCode: string;
  setAccessCode: (value: string) => void;
}

const getInitialScreen = (state: State) => state.initialScreen;
const getSetInitialScreen = (state: State) => state.setInitialScreen;
const getAccessCode = (state: State) => state.accessCode;
const getSetAccessCode = (state: State) => state.setAccessCode;

const Config7LandingPageOptions: React.FC = () => {
  const initialScreen = useStore(getInitialScreen);
  const setInitialScreen = useStore(getSetInitialScreen);
  const accessCode = useStore(getAccessCode);
  const setAccessCode = useStore(getSetAccessCode);
  const { t } = useTranslation();
  const groupLabelId = useId();

  const needsAccessCode = initialScreen === "access" || initialScreen === "partId-access";
  const showCodeError = needsAccessCode && accessCode.trim() === "";

  const options = [
    { value: "anonymous", label: t("anonymous") },
    { value: "partId", label: t("partId") },
    { value: "access", label: t("accessCode") },
    { value: "partId-access", label: `${t("partId")} + ${t("accessCode")}` },
  ];

  return (
    <div className="flex flex-col pt-6 pb-2 p-2 outline-2 outline-zinc-600 hover:bg-gray-100 hover:outline hover:rounded-md">
      <span className="mt-3 text-lg font-title font-semibold">7. {t("projectAccessOptions")}</span>

      <div role="radiogroup" aria-labelledby={groupLabelId} className="flex flex-row h-[70px] items-center gap-5 mt-1">
        <span id={groupLabelId}>
          <mark>{`7a. ${t("accessMode")}:`}</mark>
        </span>
        {options.map((option) => (
          <Radio
            key={option.value}
            name="accessMode"
            value={option.value}
            label={option.label}
            isChecked={initialScreen === option.value}
            handleChange={setInitialScreen}
          />
        ))}
      </div>

      <UserTextInput
        classNameText="mt-1 block min-w-[400px] px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-blue-500 focus:outline-2 sm:text-sm disabled:opacity-50"
        classNameLabel={`min-w-[170px] content-center pt-1 mr-1 select-none ${
          needsAccessCode ? "" : "text-slate-400"
        }`}
        highlight
        label={`7b. ${t("accessCode")}:`}
        placeholder={t("inputAccessCode")}
        disabled={!needsAccessCode}
        name="accessCodeInput"
        value={accessCode}
        onChange={(event) => setAccessCode(event.target.value)}
      />
      {showCodeError && (
        <p role="alert" className="mt-1 text-sm text-red-600">
          {t("accessCodeRequired", "Enter an access code")}
        </p>
      )}
    </div>
  );
};

export { Config7LandingPageOptions };
