import React from "react";
import { useTranslation } from "react-i18next";
import { useStore } from "../../globalState/useStore";
import { DEFAULT_COLORS } from "../utils/defaultColors";
import type { ConfigState } from "../../globalState/storeTypes";
import { ColorPicker } from "./ColorPicker";

const getHeaderBarColor = (state: ConfigState) => state.headerBarColor;
const getSetHeaderBarColor = (state: ConfigState) => state.setHeaderBarColor;
const getDefaultFontColor = (state: ConfigState) => state.defaultFontColor;
const getSetDefaultFontColor = (state: ConfigState) =>
  state.setDefaultFontColor;

interface ColorRowProps {
  label: string;
  color: string;
  onChange: (color: string) => void;
}

const ColorRow: React.FC<ColorRowProps> = ({ label, color, onChange }) => (
  <div className="flex flex-row h-[40px] items-center gap-5 mt-1">
    <span>{label}</span>
    <div
      className="w-10 h-5 rounded-md outline outline-1 outline-zinc-600"
      style={{ backgroundColor: color }}
    >
      <ColorPicker baseColor={color} onChange={onChange} />
    </div>
    <span>{color}</span>
  </div>
);

const Config8ColorSelection: React.FC = () => {
  const { t } = useTranslation();
  const headerBarColor = useStore(getHeaderBarColor);
  const setHeaderBarColor = useStore(getSetHeaderBarColor);
  const defaultFontColor = useStore(getDefaultFontColor);
  const setDefaultFontColor = useStore(getSetDefaultFontColor);

  const restoreDefaultColors = () => {
    setHeaderBarColor(DEFAULT_COLORS.headerBar);
    setDefaultFontColor(DEFAULT_COLORS.font);
  };

  return (
    <div className="flex flex-col pt-6 pb-2 p-2 hover:bg-gray-100 hover:outline outline-2 outline-zinc-600 hover:rounded-md">
      <div className="flex flex-row gap-5 mt-3">
        <span className="text-lg font-title font-semibold">
          8. {t("colorSettings")}
        </span>
      </div>

      <button
        type="button"
        className="bg-slate-400 w-[200px] h-6 hover:bg-opacity-50 text-white px-2 pb-1 mt-1 rounded-md select-none"
        onClick={restoreDefaultColors}
      >
        {t("restoreDefaultColors")}
      </button>

      <ColorRow
        label={`8a. ${t("headerBarColor")}:`}
        color={headerBarColor}
        onChange={setHeaderBarColor}
      />
      <ColorRow
        label={`8b. ${t("defaultFontColor")}:`}
        color={defaultFontColor}
        onChange={setDefaultFontColor}
      />
    </div>
  );
};

export { Config8ColorSelection };
