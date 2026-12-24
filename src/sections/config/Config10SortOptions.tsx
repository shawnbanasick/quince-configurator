import React from "react";
import { useTranslation } from "react-i18next";
import { useStore } from "../../globalState/useStore";
import { BooleanToggle } from "../utils/BooleanToggle";
import type { ConfigState } from "../../globalState/storeTypes";
import { UserNumInput } from "../utils/UserNumInput";

const getAllowUnforcedSorts = (state: ConfigState) => state.allowUnforcedSorts;
const getSetAllowUnforcedSorts = (state: ConfigState) =>
  state.setAllowUnforcedSorts;
const getWarnOverloadedColumn = (state: ConfigState) =>
  state.warnOverloadedColumn;
const getSetWarnOverloadedColumn = (state: ConfigState) =>
  state.setWarnOverloadedColumn;
const getCondOfInstFontSize = (state: ConfigState) => state.condOfInstFontSize;
const getSetCondOfInstFontSize = (state: ConfigState) =>
  state.setCondOfInstFontSize;
const getDefaultFontSizeSort = (state: ConfigState) =>
  state.defaultFontSizeSort;
const getSetDefaultFontSizeSort = (state: ConfigState) =>
  state.setDefaultFontSizeSort;
const getMinCardHeightSort = (state: ConfigState) => state.minCardHeightSort;
const getSetMinCardHeightSort = (state: ConfigState) =>
  state.setMinCardHeightSort;

const INPUT_CLASS =
  "block min-w-[80px] px-3 py-2 rounded-md shadow-sm focus:outline-blue-500 focus:outline-2 select-none sm:text-sm disabled:opacity-50 outline outline-1 outline-zinc-600 ml-4";
const LABEL_CLASS = "flex flex-row min-w-[170px] pt-1 mr-1 select-none";

const Config10SortOptions: React.FC = () => {
  const { t } = useTranslation();
  const allowUnforcedSorts = useStore(getAllowUnforcedSorts);
  const setAllowUnforcedSorts = useStore(getSetAllowUnforcedSorts);
  const warnOverloadedColumn = useStore(getWarnOverloadedColumn);
  const setWarnOverloadedColumn = useStore(getSetWarnOverloadedColumn);
  const condOfInstFontSize = useStore(getCondOfInstFontSize);
  const setCondOfInstFontSize = useStore(getSetCondOfInstFontSize);
  const defaultFontSizeSort = useStore(getDefaultFontSizeSort);
  const setDefaultFontSizeSort = useStore(getSetDefaultFontSizeSort);
  const minCardHeightSort = useStore(getMinCardHeightSort);
  const setMinCardHeightSort = useStore(getSetMinCardHeightSort);

  return (
    <div className="flex flex-col pt-6 pb-2 p-2 hover:bg-gray-100 hover:outline outline-2 outline-zinc-600 hover:rounded-md">
      <div className="flex flex-row gap-5 mt-3">
        <span className="text-lg font-title font-semibold">
          10. {t("sortPageOptions")}
        </span>
      </div>

      <UserNumInput
        classNameNum={`mt-2 ${INPUT_CLASS}`}
        classNameLabel={LABEL_CLASS}
        label={`10a. ${t("condOfInstFontSize")}:`}
        lowerLimit={6}
        upperLimit={199}
        step={1}
        name="condOfInstFontSize"
        value={condOfInstFontSize}
        onChange={setCondOfInstFontSize}
      />

      <BooleanToggle
        className="mt-2"
        label={`10b. ${t("allowUnforcedSorts")}:`}
        name="allowUnforcedSorts"
        value={allowUnforcedSorts}
        onChange={setAllowUnforcedSorts}
      />

      <BooleanToggle
        label={`10c. ${t("warnOverloadedColumns")}:`}
        name="warnOverloadedColumn"
        value={warnOverloadedColumn}
        onChange={setWarnOverloadedColumn}
      />

      <UserNumInput
        classNameNum={`mt-4 ${INPUT_CLASS}`}
        classNameLabel={LABEL_CLASS}
        label={`10d. ${t("defaultFontSizeSort")}:`}
        lowerLimit={6}
        upperLimit={199}
        step={1}
        name="defaultFontSizeSort"
        value={defaultFontSizeSort}
        onChange={setDefaultFontSizeSort}
      />

      <UserNumInput
        classNameNum={`mt-6 mb-2 ${INPUT_CLASS}`}
        classNameLabel={LABEL_CLASS}
        label={`10e. ${t("minCardHeightSort")}:`}
        lowerLimit={6}
        upperLimit={199}
        step={1}
        name="minCardHeightSort"
        value={minCardHeightSort}
        onChange={setMinCardHeightSort}
      />
    </div>
  );
};

export { Config10SortOptions };
