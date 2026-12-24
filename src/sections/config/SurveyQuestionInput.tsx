import React from "react";
import { useTranslation } from "react-i18next";
import clsx from "clsx";
import HtmlParser from "html-react-parser";

import { useStore } from "../../globalState/useStore";
import { UserTextInput } from "../utils/UserTextInput";
import { UserNumInput } from "../utils/UserNumInput";
import { UserDropdown } from "./UserDropdown";
import { AddQuestionButton } from "./AddQuestionButton";
import { BooleanToggle } from "../utils/BooleanToggle";
import { SurveyImageContainer } from "./SurveyImageContainer";
import { ColorPicker } from "./ColorPicker";
import { shouldDisplayObject } from "./shouldDisplayObject";
import DisplaySurvey from "./DisplaySurvey";
import { SurveyPreviewProvider } from "./SurveyQuestionContainer";

const INPUT_CLASSES =
  "mt-1 block px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-blue-500 focus:outline-2 select-none sm:text-sm disabled:opacity-50";

const TEXT_INPUT_CLASSES = clsx(INPUT_CLASSES, "w-full min-w-0 flex-1");
const NUMBER_INPUT_CLASSES = clsx(INPUT_CLASSES, "min-w-[30px]");

// Support both boolean and legacy string flags. Missing flags are disabled.
const isEnabled = (value: unknown): boolean =>
  value === true || value === "true";

const textLabelClasses = (enabled: boolean) =>
  clsx(
    "w-auto shrink-0 content-center pt-1 mr-3 select-none",
    !enabled && "text-slate-400",
  );

const SurveyQuestionInput: React.FC = () => {
  const { t } = useTranslation();

  const detailsArray = useStore((state) => state.detailsArray);
  const surveyQuestionType = useStore((state) => state.surveyQuestionType);
  const displayOptionsSemiWarn = useStore(
    (state) => state.displayOptionsSemiWarn,
  );

  const configSurveyInfoBarColor = useStore(
    (state) => state.configSurveyInfoBarColor,
  );
  const setConfigSurveyInfoBarColor = useStore(
    (state) => state.setConfigSurveyInfoBarColor,
  );

  const surveyAnswerRequired = useStore((state) => state.surveyAnswerRequired);
  const setSurveyAnswerRequired = useStore(
    (state) => state.setSurveyAnswerRequired,
  );

  const surveyQuestionLabel = useStore((state) => state.surveyQuestionLabel);
  const setSurveyQuestionLabel = useStore(
    (state) => state.setSurveyQuestionLabel,
  );

  const surveyQuestionNote = useStore((state) => state.surveyQuestionNote);
  const setSurveyQuestionNote = useStore(
    (state) => state.setSurveyQuestionNote,
  );

  const surveyQuestionOptions = useStore(
    (state) => state.surveyQuestionOptions,
  );
  const setSurveyQuestionOptions = useStore(
    (state) => state.setSurveyQuestionOptions,
  );

  const surveyQuestionScale = useStore((state) => state.surveyQuestionScale);
  const setSurveyQuestionScale = useStore(
    (state) => state.setSurveyQuestionScale,
  );

  const surveyShowOther = useStore((state) => state.surveyShowOther);
  const setSurveyShowOther = useStore((state) => state.setSurveyShowOther);

  const surveyAnswerLenIsLimited = useStore(
    (state) => state.surveyAnswerLenIsLimited,
  );
  const setSurveyAnswerLenIsLimited = useStore(
    (state) => state.setSurveyAnswerLenIsLimited,
  );

  const surveyAnswerLenMax = useStore((state) => state.surveyAnswerLenMax);
  const setSurveyAnswerLenMax = useStore(
    (state) => state.setSurveyAnswerLenMax,
  );

  const surveyAnswerRestricted = useStore(
    (state) => state.surveyAnswerRestricted,
  );
  const setSurveyAnswerRestricted = useStore(
    (state) => state.setSurveyAnswerRestricted,
  );

  const displayOptions = shouldDisplayObject();
  const displayBoolean =
    surveyQuestionType == null
      ? undefined
      : displayOptions?.[surveyQuestionType];

  const enabled = {
    required: isEnabled(displayBoolean?.required),
    label: isEnabled(displayBoolean?.label),
    note: isEnabled(displayBoolean?.note),
    options: isEnabled(displayBoolean?.options),
    scale: isEnabled(displayBoolean?.scale),
    other: isEnabled(displayBoolean?.other),
    limited: isEnabled(displayBoolean?.limited),
    maxLen: isEnabled(displayBoolean?.maxLen),
    restricted: isEnabled(displayBoolean?.restricted),
    bg: isEnabled(displayBoolean?.bg),
  };

  const maximumLengthEnabled =
    enabled.maxLen && (!enabled.limited || isEnabled(surveyAnswerLenIsLimited));

  return (
    <div className="mt-12">
      <span className="text-lg font-title font-semibold">
        {t("surveyQuestionGenerator")}
      </span>

      <div>
        <h3>{t("exampleItem")}:</h3>
        <SurveyImageContainer />

        <div className="mt-4 bg-slate-100">
          <div className="mt-4">
            <b>{t("exampleSettings")}:</b>
          </div>

          {Array.isArray(detailsArray) && (
            <ul>
              {detailsArray.map((item, index) => (
                <li key={`${index}-${item}`}>{typeof item === "string" ? HtmlParser(item) : item == null ? null : String(item)}</li>
              ))}
            </ul>
          )}

          {isEnabled(displayOptionsSemiWarn) && (
            <div>
              {t("surveyOptionSeparatorWarning", { defaultValue: "Separate scale or options with three semicolons" })} &nbsp;&nbsp;&nbsp;
              ;;;
            </div>
          )}
        </div>
      </div>

      <div>
        <div className="mt-4">
          <span className="text-lg font-title font-semibold">
            {t("newItemSettings")}:
          </span>
        </div>

        <div className="mt-3 flex w-full flex-wrap items-end justify-between gap-3">
          <UserDropdown />
          <AddQuestionButton />
        </div>

        <BooleanToggle
          label={`2. ${t("surveyAnswerRequired")}:`}
          name="surveyAnswerRequired"
          value={isEnabled(surveyAnswerRequired)}
          onChange={setSurveyAnswerRequired}
          disabled={!enabled.required}
          className="mt-3"
        />

        <UserTextInput
          label={`3. ${t("surveyQuestionLabel", { defaultValue: "Label" })}:`}
          classNameText={TEXT_INPUT_CLASSES}
          classNameLabel={textLabelClasses(enabled.label)}
          highlight={true}
          placeholder=""
          disabled={!enabled.label}
          name="surveyQuestionLabel"
          value={surveyQuestionLabel}
          onChange={(event) => setSurveyQuestionLabel(event.target.value)}
        />

        <UserTextInput
          label={`4. ${t("surveyQuestionNote", { defaultValue: "Note" })}:`}
          classNameText={TEXT_INPUT_CLASSES}
          classNameLabel={textLabelClasses(enabled.note)}
          highlight={true}
          placeholder=""
          disabled={!enabled.note}
          name="surveyQuestionNote"
          value={surveyQuestionNote}
          onChange={(event) => setSurveyQuestionNote(event.target.value)}
        />

        <UserTextInput
          label={`5. ${t("surveyQuestionOptions", { defaultValue: "Options" })}:`}
          classNameText={TEXT_INPUT_CLASSES}
          classNameLabel={textLabelClasses(enabled.options)}
          highlight={true}
          placeholder=""
          disabled={!enabled.options}
          name="surveyQuestionOptions"
          value={surveyQuestionOptions}
          onChange={(event) => setSurveyQuestionOptions(event.target.value)}
        />

        <UserTextInput
          label={`6. ${t("surveyQuestionScale", { defaultValue: "Scale" })}:`}
          classNameText={TEXT_INPUT_CLASSES}
          classNameLabel={textLabelClasses(enabled.scale)}
          highlight={true}
          placeholder=""
          disabled={!enabled.scale}
          name="surveyQuestionScale"
          value={surveyQuestionScale}
          onChange={(event) => setSurveyQuestionScale(event.target.value)}
        />

        <BooleanToggle
          label={`7. ${t("surveyShowOther")}:`}
          name="surveyShowOther"
          value={isEnabled(surveyShowOther)}
          onChange={setSurveyShowOther}
          disabled={!enabled.other}
          className="mt-3"
        />

        <BooleanToggle
          label={`8. ${t("surveyAnswerLenIsLimited")}:`}
          name="surveyAnswerLenIsLimited"
          value={isEnabled(surveyAnswerLenIsLimited)}
          onChange={setSurveyAnswerLenIsLimited}
          disabled={!enabled.limited}
        />

        <UserNumInput
          label={`9. ${t("surveyAnswerMaximumLength")}:`}
          classNameNum={NUMBER_INPUT_CLASSES}
          classNameLabel={clsx(
            "min-w-[130px] content-center pt-1 mr-1 select-none",
            !maximumLengthEnabled && "text-slate-400",
          )}
          upperLimit={999}
          lowerLimit={0}
          step={1}
          highlight={true}
          placeholder=""
          disabled={!maximumLengthEnabled}
          name="surveyQuestionMaxLen"
          value={surveyAnswerLenMax}
          onChange={(value) => setSurveyAnswerLenMax(value)}
        />

        <BooleanToggle
          label={`10. ${t("surveyAnswerRestricted")}:`}
          name="surveyAnswerRestricted"
          value={isEnabled(surveyAnswerRestricted)}
          onChange={setSurveyAnswerRestricted}
          disabled={!enabled.restricted}
          className="mt-3"
        />

        <div className="mt-1 flex min-h-[40px] flex-wrap items-center gap-5">
          <span
            className={clsx("content-center", !enabled.bg && "text-slate-400")}
          >
            {`11. ${t("surveyInfoBarColor")}:`}
          </span>
          <div
            className="w-10 h-5 rounded-md outline outline-1 outline-zinc-600"
            style={{ backgroundColor: configSurveyInfoBarColor }}
          >
            <ColorPicker
              baseColor={configSurveyInfoBarColor}
              onChange={setConfigSurveyInfoBarColor}
              disabled={!enabled.bg}
            />
          </div>
          <span className={clsx(!enabled.bg && "text-slate-400")}>
            {configSurveyInfoBarColor}
          </span>
        </div>
      </div>

      <SurveyPreviewProvider>
        <DisplaySurvey />
      </SurveyPreviewProvider>
    </div>
  );
};

export { SurveyQuestionInput };
