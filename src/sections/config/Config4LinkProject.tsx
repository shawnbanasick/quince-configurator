import React from "react";
import { useTranslation } from "react-i18next";
import { useStore } from "../../globalState/useStore";
import { BooleanToggle } from "../utils/BooleanToggle";
import { UserTextInput } from "../utils/UserTextInput";

interface State {
  linkToSecondProject: boolean;
  setLinkToSecondProject: (value: boolean) => void;
  secondProjectUrl: string;
  setSecondProjectUrl: (value: string) => void;
}

const getLinkToSecondProject = (state: State) => state.linkToSecondProject;
const getSetLinkToSecondProject = (state: State) => state.setLinkToSecondProject;
const getSecondProjectUrl = (state: State) => state.secondProjectUrl;
const getSetSecondProjectUrl = (state: State) => state.setSecondProjectUrl;

const isWebUrl = (text: string) => {
  try {
    return ["http:", "https:"].includes(new URL(text).protocol);
  } catch {
    return false;
  }
};

const Config4LinkProject: React.FC = () => {
  const linkToSecondProject = useStore(getLinkToSecondProject);
  const setLinkToSecondProject = useStore(getSetLinkToSecondProject);
  const secondProjectUrl = useStore(getSecondProjectUrl);
  const setSecondProjectUrl = useStore(getSetSecondProjectUrl);
  const { t } = useTranslation();

  const showUrlError =
    linkToSecondProject && secondProjectUrl !== "" && !isWebUrl(secondProjectUrl);

  return (
    <div className="flex flex-col pt-6 pb-2 p-2 outline-2 outline-zinc-600 hover:bg-gray-100 hover:outline hover:rounded-md">
      <span className="mt-3 text-lg font-title font-semibold">{`4. ${t("projectLinking")}`}</span>

      <BooleanToggle
        label={`4a. ${t("linkToSecondProject")}:`}
        name="linkToSecondProject"
        value={linkToSecondProject}
        onChange={setLinkToSecondProject}
      />

      <UserTextInput
        type="url"
        inputMode="url"
        classNameText="mt-1 block min-w-[400px] px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-blue-500 focus:outline-2 sm:text-sm disabled:opacity-50"
        classNameLabel={`min-w-[170px] content-center pt-1 mr-1 select-none ${
          linkToSecondProject ? "" : "text-slate-400"
        }`}
        label={`4b. ${t("secondProjectUrlAddress")}:`}
        placeholder={t("enterSecondProjectUrlAddress")}
        disabled={!linkToSecondProject}
        name="secondProjectUrl"
        value={secondProjectUrl}
        onChange={(event) => setSecondProjectUrl(event.target.value)}
      />
      {showUrlError && (
        <p role="alert" className="mt-1 text-sm text-red-600">
          {t("invalidUrl", "Enter a full address starting with http:// or https://")}
        </p>
      )}
    </div>
  );
};

export { Config4LinkProject };
