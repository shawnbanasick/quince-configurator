import React from "react";
import { useTranslation } from "react-i18next";
import { useStore } from "../../globalState/useStore";
import { BooleanToggle } from "../utils/BooleanToggle";
import type { ConfigState } from "../../globalState/storeTypes";

import { UserNumInput } from "../utils/UserNumInput";

const getShuffleCards = (state: ConfigState) => state.shuffleCards;
const getSetShuffleCards = (state: ConfigState) => state.setShuffleCards;
const getDefaultFontSizePresort = (state: ConfigState) =>
  state.defaultFontSizePresort;
const getSetDefaultFontSizePresort = (state: ConfigState) =>
  state.setDefaultFontSizePresort;

const Config9PresortOptions: React.FC = () => {
  const { t } = useTranslation();
  const shuffleCards = useStore(getShuffleCards);
  const setShuffleCards = useStore(getSetShuffleCards);
  const defaultFontSizePresort = useStore(getDefaultFontSizePresort);
  const setDefaultFontSizePresort = useStore(getSetDefaultFontSizePresort);

  return (
    <div className="flex flex-col pt-6 pb-2 p-2 hover:bg-gray-100 hover:outline outline-2 outline-zinc-600 hover:rounded-md">
      <div className="flex flex-row gap-5 mt-3">
        <span className="text-lg font-title font-semibold">
          9. {t("presortPageOptions")}
        </span>
      </div>

      <BooleanToggle
        className="mt-3"
        label={`9a. ${t("shuffleCards")}:`}
        name="shuffleCards"
        value={shuffleCards}
        onChange={setShuffleCards}
      />

      <UserNumInput
        classNameNum="mt-2 block min-w-[80px] px-3 py-2 rounded-md shadow-sm focus:outline-blue-500 focus:outline-2 select-none sm:text-sm disabled:opacity-50 outline outline-1 outline-zinc-600 ml-4"
        classNameLabel="flex flex-row min-w-[170px] pt-1 mr-1 select-none"
        label={`9b. ${t("defaultFontSizePresort")}:`}
        placeholder={t("defaultFontSizePresortPlaceholder")}
        lowerLimit={6}
        upperLimit={199}
        step={1}
        name="defaultFontSizePresort"
        value={defaultFontSizePresort}
        onChange={setDefaultFontSizePresort}
      />
    </div>
  );
};

export { Config9PresortOptions };
