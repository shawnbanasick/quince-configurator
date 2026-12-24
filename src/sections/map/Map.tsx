import React, { useEffect, useMemo } from "react";
import { useStore } from "../../globalState/useStore.js";
import { useTranslation } from "react-i18next";
import { Radio } from "../utils/RadioButtons";
import { MapInputElement } from "./MapInputElement";
import { setTint6Colors } from "./setTint6Colors.js";
import { setTint5Colors } from "./setTint5Colors.js";
import { setTint4Colors } from "./setTint4Colors.js";
import { setTint3Colors } from "./setTint3Colors.js";
import { setTint2Colors } from "./setTint2Colors.js";
import { setStep6Colors } from "./setStep6Colors.js";
import { setStep5Colors } from "./setStep5Colors.js";
import { setStep4Colors } from "./setStep4Colors.js";
import { setStep3Colors } from "./setStep3Colors.js";
import { setStep2Colors } from "./setStep2Colors.js";
import { setClearAllColors } from "./setClearAllColors.js";
import { UploadAndReadXmlMap } from "./UploadAndReadXmlMap.js";
import { generateMapXml } from "./generateMapXml.js";
import { UserTextAreaInput } from "../utils/UserTextAreaInput.js";
import { EmojiN5 } from "./emoji/EmojiN5.js";
import { EmojiN4 } from "./emoji/EmojiN4.js";
import { EmojiN3 } from "./emoji/EmojiN3.js";
import { EmojiN2 } from "./emoji/EmojiN2.js";
import { EmojiN1 } from "./emoji/EmojiN1.js";
import { Emoji0 } from "./emoji/Emoji0";
import { Emoji1 } from "./emoji/Emoji1";
import { Emoji2 } from "./emoji/Emoji2";
import { Emoji3 } from "./emoji/Emoji3";
import { Emoji4 } from "./emoji/Emoji4";
import { Emoji5 } from "./emoji/Emoji5";
import { ToggleSwitch } from "./ToggleSwitch";
import ReactHTMLParser from "html-react-parser";
import EmojiSelectorPresort from "./EmojiSelectorPresort";

import { applyMapPatch } from "./mapStoreActions";
import { LABEL_PRESETS, labelCount, hasValidTextLabels, type LabelPreset } from "./mapModel";

const colorPaletteActions: Record<string, () => void> = {
  steps2: setStep2Colors, steps3: setStep3Colors, steps4: setStep4Colors,
  steps5: setStep5Colors, steps6: setStep6Colors,
  tints2: setTint2Colors, tints3: setTint3Colors, tints4: setTint4Colors,
  tints5: setTint5Colors, tints6: setTint6Colors, clear: setClearAllColors,
};
const emojiComponents = {
  emoji2Array: [EmojiN2, EmojiN1, Emoji0, Emoji1, Emoji2],
  emoji3Array: [EmojiN3, EmojiN2, EmojiN1, Emoji0, Emoji1, Emoji2, Emoji3],
  emoji4Array: [EmojiN5, EmojiN3, EmojiN2, EmojiN1, Emoji0, Emoji1, Emoji2, Emoji3, Emoji5],
  emoji5Array: [EmojiN5, EmojiN4, EmojiN3, EmojiN2, EmojiN1, Emoji0, Emoji1, Emoji2, Emoji3, Emoji4, Emoji5],
};
function getEmojiArray(type: string, size: number): React.ReactNode[] {
  const components = emojiComponents[type as keyof typeof emojiComponents] ?? [];
  return components.map((Emoji, i) => <Emoji key={i} size={size}/>);
}
const ActionButton: React.FC<{
  children: React.ReactNode;
  description: React.ReactNode;
  onClick?: () => void;
  component?: React.ReactNode;
  variant?: "primary" | "secondary";
}> = ({ children, description, onClick, component }) => (
  <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-all duration-300">
    <div className="flex flex-col justify-center items-center text-center space-y-4">
      <div>
        {/* <h3 className="text-lg font-semibold text-gray-900 mb-2">{children}</h3> */}
        <div className="text-sm text-gray-600 mb-4 min-h-[60px]">
          {description}
        </div>
      </div>
      <div className="flex justify-center items-center w-full">
        {component || (
          <button
            type="button" onClick={onClick}
            className={`flex flex-row gap-3 w-full max-w-[400px] items-center font-semibold justify-center cursor-pointer bg-orange-300 hover:opacity-50 border border-gray-600 rounded-md p-2`}
          >
            {children}
          </button>
        )}
      </div>
    </div>
  </div>
);

const RadioGroup: React.FC<{
  title: string;
  options: Array<{ value: string; label: string }>;
  selectedValue: string;
  onChange: (value: string) => void;
  name: string;
}> = ({ title, options, selectedValue, onChange, name }) => (
  <div className="mb-8">
    <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
    <div className="flex flex-row gap-3 flex-wrap">
      {options.map((option) => (
        <div key={option.value} className="flex items-center">
          <Radio
            name={name}
            value={option.value}
            label={option.label}
            align="left"
            isChecked={selectedValue === option.value}
            handleChange={onChange}
          />
        </div>
      ))}
    </div>
  </div>
);

const StatusBadge: React.FC<{
  status: "success" | "warning" | "error";
  children: React.ReactNode;
}> = ({ status, children }) => {
  const statusStyles = {
    success: "bg-green-100 text-green-800 border-green-200",
    warning: "bg-yellow-100 text-yellow-800 border-yellow-200",
    error: "bg-red-100 text-red-800 border-red-200",
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${statusStyles[status]}`}
    >
      {children}
    </span>
  );
};

const Map: React.FC = () => {
  const { t } = useTranslation();
  const displayMode = useStore(state => state.displayMode);
  const mapColorPalette = useStore(state => state.mapColorPalette);
  const mapColColorsStyle = useStore(state => state.mapColColorsStyle);
  const colTextLabelsArray = useStore(state => state.colTextLabelsArray);
  const numMapTotalColumns = useStore(state => state.numMapTotalColumns);
  const mobileHeadersDefaultLabels = useStore(state => state.mobileHeadersDefaultLabels);
  const numStatements = useStore(state => state.numStatements);
  const allStatementsAllocated = useStore(state => state.allStatementsAllocated);
  const emojiArrayType = useStore(state => state.emojiArrayType);
  const useColLabelEmojiPresort = useStore(state => state.useColLabelEmojiPresort);
  const useColLabelNums = useStore(state => state.useColLabelNums);
  const useColLabelText = useStore(state => state.useColLabelText);
  const useColLabelEmoji = useStore(state => state.useColLabelEmoji);
  const useColLabelNumsPostsort = useStore(state => state.useColLabelNumsPostsort);
  const useColLabelTextPostsort = useStore(state => state.useColLabelTextPostsort);
  const useColLabelEmojiPostsort = useStore(state => state.useColLabelEmojiPostsort);
  const presortEmojiPositiveIndex = useStore(state => state.presortEmojiPositiveIndex);
  const presortEmojiNegativeIndex = useStore(state => state.presortEmojiNegativeIndex);
  const presortEmojiNeutralIndex = useStore(state => state.presortEmojiNeutralIndex);
  const isBeginnerMode = displayMode === "beginner";
  const emojiArray = useMemo(() => getEmojiArray(emojiArrayType, 35), [emojiArrayType]);
  const presortEmojiSelectorArray = useMemo(() => getEmojiArray("emoji5Array", 20), []);
  const isSortEmojiSwitchDisabled = emojiArray.length === 0;
  const sortEmojiSwitchDisabled = isSortEmojiSwitchDisabled || emojiArray.length !== numMapTotalColumns;

  // Only synchronize derived JSX; never reset imported or previously chosen settings on mount.
  useEffect(() => {
    useStore.getState().setEmojiArray(emojiArray);
  }, [emojiArray]);

  const handleMapColorPaletteChange = (value: string) => {
    if (Object.prototype.hasOwnProperty.call(colorPaletteActions, value)) colorPaletteActions[value]();
    else if (value === "custom") applyMapPatch({ mapColorPalette: value });
  };
  const handleMapColColorsChange = (value: string) => applyMapPatch({ mapColColorsStyle: value });
  const handleMobileLabelsChange = (value: string) => {
    if (!Object.prototype.hasOwnProperty.call(LABEL_PRESETS, value)) return;
    const preset = LABEL_PRESETS[value as LabelPreset];
    const current = useStore.getState();
    const newComponents = emojiComponents[preset.type as keyof typeof emojiComponents] ?? [];
    const n = newComponents.length;
    const patch: Record<string, unknown> = {
      mobileHeadersDefaultLabels: value, emojiArrayType: preset.type,
      colTextLabelsArray: value === "otherDesigns" ? "" : current[`mobileHeadersDefault${preset.count}`] ?? "",
    };
    if (!n || n !== numMapTotalColumns) {
      patch.useColLabelEmoji = false;
      patch.useColLabelEmojiPostsort = false;
    }
    applyMapPatch(patch);
  };
  const setFlag = (key: string) => (checked: boolean) => applyMapPatch({ [key]: checked });
  const numHeaderLabels = labelCount(colTextLabelsArray);
  const numMissingHeaders = numMapTotalColumns - numHeaderLabels;
  const handleDownloadMap = () => {
    let url: string | undefined;
    try {
      if (numStatements === 0) { alert(t("loadStatementsError")); return; }
      if (!allStatementsAllocated) { alert(t("allStatementsAssignedError")); return; }
      if ((useColLabelText || useColLabelTextPostsort) &&
          !hasValidTextLabels(colTextLabelsArray, numMapTotalColumns)) {
        alert(t("missingMobileColumnLabels")); return;
      }
      const data = generateMapXml();
      url = URL.createObjectURL(new Blob([data], { type: "application/xml;charset=utf-8" }));
      const a = document.createElement("a");
      a.href = url; a.download = "map.xml";
      document.body.appendChild(a);
      try { a.click(); } finally { a.remove(); }
    } catch (error) {
      console.error("Error downloading map:", error);
      alert(error instanceof Error ? error.message : t("mapExportError", { defaultValue: "Unable to export map." }));
    } finally {
      if (url) { const objectUrl = url; window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000); }
    }
  };
  const getHeaderStatus = (): {
    status: "success" | "warning" | "error";
    message: string;
  } => {
    if (numStatements === 0) {
      return { status: "warning", message: t("noStatementsLoaded") };
    }

    if (!(useColLabelText || useColLabelTextPostsort)) return { status: "success", message: t("mapTextLabelsDisabled", { defaultValue: "Text labels disabled" }) };
    if (numMissingHeaders > 0)
      return {
        status: "error",
        message: `${t("missingLabels")}: ${numMissingHeaders}`,
      };
    if (numMissingHeaders === 0 && !hasValidTextLabels(colTextLabelsArray, numMapTotalColumns)) return { status: "error", message: t("missingMobileColumnLabels") };
    if (numMissingHeaders === 0)
      return { status: "success", message: t("labelsMatch") };
    return {
      status: "error",
      message: `${t("excessLabels")}: ${Math.abs(numMissingHeaders)}`,
    };
  };

  const headerStatus = getHeaderStatus();

  const colorPaletteOptions = [
    { value: "steps2", label: t("steps2") },
    { value: "steps3", label: t("steps3") },
    { value: "steps4", label: t("steps4") },
    { value: "steps5", label: t("steps5") },
    { value: "steps6", label: t("steps6") },
    { value: "tints2", label: t("tints2") },
    { value: "tints3", label: t("tints3") },
    { value: "tints4", label: t("tints4") },
    { value: "tints5", label: t("tints5") },
    { value: "tints6", label: t("tints6") },
    { value: "custom", label: t("custom") },
    { value: "clear", label: t("clearAll") },
  ];

  const colorStyleOptions = [
    { value: "headers", label: t("headers") },
    { value: "headersAndColumns", label: t("headersAndColumns") },
    { value: "noColoring", label: t("noColoring") },
  ];

  const defaultLabelOptions = [
    { value: "labels5", label: t("steps3MobileHeaders") },
    { value: "labels7", label: t("steps4MobileHeaders") },
    { value: "labels9", label: t("steps5MobileHeaders") },
    { value: "labels11", label: t("steps6MobileHeaders") },
    { value: "labels13", label: t("steps7MobileHeaders") },
    { value: "otherDesigns", label: t("otherQsortDesigns") },
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f5] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
              <svg
                className="w-10 h-10 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v8M8 4v12M12 4v16M16 4v12M20 4v8"
                />
              </svg>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {t("mapPageTitle")}
          </h1>
          <div className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t("mapPageTitleDescription")}
          </div>
        </div>

        {/* Introduction Section - Beginner Mode */}
        <div className="flex flex-col gap-5">
          {isBeginnerMode && (
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-8 ">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 text-blue-600">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div className="text-blue-800 space-y-4 leading-relaxed">
                  <p>{ReactHTMLParser(t("mapIntroText1"))}</p>
                </div>
              </div>
            </div>
          )}
          {isBeginnerMode && (
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-8 mb-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 text-blue-600">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div className="text-blue-800 space-y-4 leading-relaxed">
                  <p>{ReactHTMLParser(t("mapIntroText2"))}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <ActionButton
            description={t("uploadMapDescription")}
            component={<UploadAndReadXmlMap />}
          >
            Upload Map File
          </ActionButton>

          <ActionButton
            description={ReactHTMLParser(t("downloadMapDescription"))}
            onClick={handleDownloadMap}
            variant="secondary"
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
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            {ReactHTMLParser(t("saveMap"))}
          </ActionButton>
        </div>

        {/* Map Input Section */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 mb-8">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-8">
            <div className="text-2xl font-semibold mb-2">
              {t("columnsLayout")}
            </div>
            <div className="text-purple-100">{t("columnsLayoutSubTitle")}</div>
          </div>
          <div className="pl-11 mt-4">{t("mapInputElementTitle")}</div>
          <div className="">
            <MapInputElement numStatements={numStatements} />
          </div>

          {/* Configuration Options */}
          <div className="p-8 pt-2 mt-4">
            {/* <h2 className="text-3xl font-semibold text-gray-900 mb-4">{t("colorSettings")}</h2> */}
            {/* Color Palette Options */}
            <RadioGroup
              title={`${t("mapColorPalette")}`}
              options={colorPaletteOptions}
              selectedValue={mapColorPalette}
              onChange={handleMapColorPaletteChange}
              name="colorPalette"
            />
            {/* Column Color Style */}
            <RadioGroup
              title={`${t("mapColColors")}`}
              options={colorStyleOptions}
              selectedValue={mapColColorsStyle}
              onChange={handleMapColColorsChange}
              name="colorStyle"
            />
          </div>
        </div>

        {/* Column Labels Configuration */}
        <div className="bg-white rounded-2xl shadow-xl">
          <div className="rounded-tr-2xl rounded-tl-2xl bg-gradient-to-r min-h-[130px] from-blue-500 to-blue-600 text-white p-8">
            <div className="flex flex-wrap gap-2 items-center justify-between ">
              <div className="text-2xl font-semibold">
                {t("columnLabelsBoxTitle")}
              </div>
              <StatusBadge status={headerStatus.status}>
                {headerStatus.message}
              </StatusBadge>
            </div>
            <div className="mb-8">{t("columnLabelsboxSubTitle")}</div>
          </div>

          <div className="p-8">
            {/* NUMBERS - Column Headers - Numbers */}
            <div className="text-lg mt-2 font-semibold text-gray-900 mb-1">
              {t("mapColsPresetLevels")}
            </div>
            {/* PRESET LEVELS */}
            <div className="mb-4 mt-2">
              <div className="flex flex-row gap-3 ml-6 flex-wrap">
                {defaultLabelOptions.map((option) => (
                  <div key={option.value} className="flex items-center">
                    <Radio
                      name="defaultLabels"
                      value={option.value}
                      label={option.label}
                      align="left"
                      isChecked={mobileHeadersDefaultLabels === option.value}
                      handleChange={handleMobileLabelsChange}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-row flex-wrap mt-2 mb-8 ml-8 gap-2  min-h-[60px]">
              {isSortEmojiSwitchDisabled ? (
                <div>{t("emojiNotAvailable")}</div>
              ) : (
                emojiArray.map((element, index) => <div key={index}>{element}</div>)
              )}
            </div>

            {/* TEXT DESCRIPTIONS - Custom Text Label Input */}
            <div>
              <div className="text-lg font-semibold text-gray-900 mt-4 mb-1">
                {t("presortColumnLabels")}
              </div>
              <div className="space-y-3 mb-1 ml-4">
                <ToggleSwitch
                  label={t("usePresortEmoji")}
                  labelPosition="left"
                  checked={useColLabelEmojiPresort}
                  onChange={setFlag("useColLabelEmojiPresort")}
                  variant="green"
                />
              </div>
              <EmojiSelectorPresort
                emojiArray={presortEmojiSelectorArray}
                disabled={!useColLabelEmojiPresort}
                presortEmojiPositiveIndex={presortEmojiPositiveIndex}
                presortEmojiNegativeIndex={presortEmojiNegativeIndex}
                presortEmojiNeutralIndex={presortEmojiNeutralIndex}
              />
              <div className="text-lg font-semibold text-gray-900 mb-1">
                {t("sortColumnLabels")}
              </div>
              <div className="ml-4 flex flex-col gap-3 mt-4">
                <div className="space-y-3">
                  <ToggleSwitch
                    label={t("useSortNumbers")}
                    labelPosition="left"
                    checked={useColLabelNums}
                    onChange={setFlag("useColLabelNums")}
                    // disabled={isSwitchDisabled}
                    variant="green"
                  />
                </div>
                <div className="space-y-3">
                  <ToggleSwitch
                    label={t("useSortText")}
                    labelPosition="left"
                    checked={useColLabelText}
                    onChange={setFlag("useColLabelText")}
                    // disabled={isSwitchDisabled}
                    variant="green"
                  />
                </div>
                <UserTextAreaInput
                  classNameText="w-full ml-6 px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  classNameLabel=""
                  label=""
                  name="colTextLabelsArray"
                  height={120}
                  value={colTextLabelsArray}
                  highlight={false}
                  placeholder={t("columnTextInputPlaceholder")}
                  disabled={false}
                  tabIndex="0"
                />
                <div className="text-sm ml-6 text-gray-500 ">
                  {t("sortTextInputSubTitle")} {t("totalNeeded")}:{" "}
                  {numMapTotalColumns}
                </div>

                <div>
                  <div className="space-y-3 mt-2 mb-8">
                    <ToggleSwitch
                      label={t("useSortEmoji")}
                      labelPosition="left"
                      disabled={sortEmojiSwitchDisabled && !useColLabelEmoji}
                      checked={useColLabelEmoji}
                      onChange={setFlag("useColLabelEmoji")}
                      variant="green"
                    />
                  </div>
                </div>
              </div>

              <div className=" w-[300px] text-lg font-semibold text-gray-900 mr-2">
                {t("postsortColumnLabels")}
              </div>
              <div className="space-y-3 ml-4 mb-4 mt-4">
                <ToggleSwitch
                  label={t("usePostsortNumbers")}
                  labelPosition="left"
                  checked={useColLabelNumsPostsort}
                  onChange={setFlag("useColLabelNumsPostsort")}
                  // disabled={isSwitchDisabled}
                  variant="green"
                />
              </div>
              <div className="space-y-3 ml-4">
                <ToggleSwitch
                  label={t("usePostsortText")}
                  labelPosition="left"
                  checked={useColLabelTextPostsort}
                  onChange={setFlag("useColLabelTextPostsort")}
                  // disabled={isSwitchDisabled}
                  variant="green"
                />
              </div>
              <div className="flex flex-col gap-3 ml-4 mt-4">
                <div className="space-y-3 ">
                  <ToggleSwitch
                    label={t("usePostsortEmoji")}
                    labelPosition="left"
                    disabled={sortEmojiSwitchDisabled && !useColLabelEmojiPostsort}
                    checked={useColLabelEmojiPostsort}
                    onChange={setFlag("useColLabelEmojiPostsort")}
                    variant="green"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export { Map };
