import React, { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  NoSurveyOptions,
  SurveyQuestionContainer,
  surveyOptionText,
  useSurveyResponse,
} from "./SurveyQuestionContainer";
import { choiceResponse, isEnabled, questionKey, splitOptions, updateChoiceSelection } from "./surveyUtils";

function ChoiceInput({ opts, check, preview, options, multiple }) {
  const { t } = useTranslation();
  const idPrefix = useId();
  const [selected, setSelected] = useState([]);
  const [otherText, setOtherText] = useState("");
  const { save, storageError, retrySave } = useSurveyResponse(opts, preview);

  // Existing configuration puts Other in the final option, when enabled.
  const otherCode = isEnabled(opts.other) && options.length ? options.length : null;
  const otherSelected = otherCode !== null && selected.includes(otherCode);

  function changeSelection(code, checked) {
    const next = updateChoiceSelection(selected, code, checked, multiple);
    setSelected(next);
    save(choiceResponse(next, opts.required, otherCode, otherText));
  }

  function changeOther(event) {
    if (!otherSelected) return;
    const nextText = event.target.value;
    setOtherText(nextText);
    save(choiceResponse(selected, opts.required, otherCode, nextText));
  }

  return (
    <SurveyQuestionContainer
      opts={opts}
      check={check}
      complete={selected.length > 0}
      storageError={storageError}
      retrySave={retrySave}
      idPrefix={idPrefix}
    >
      <div
        role={multiple ? "group" : "radiogroup"}
        aria-labelledby={`${idPrefix}-label`}
        aria-required={multiple ? undefined : isEnabled(opts.required)}
        className="flex min-w-0 flex-col gap-3 bg-white p-2 outline outline-1 outline-slate-300"
      >
        {options.length === 0 && <NoSurveyOptions />}
        {options.map((item, index) => {
          const code = index + 1;
          return (
            <label key={code} className="flex cursor-pointer items-center gap-2 px-2">
              <input
                id={`${idPrefix}-option-${code}`}
                type={multiple ? "checkbox" : "radio"}
                name={`${idPrefix}-choices`}
                value={code}
                checked={selected.includes(code)}
                onChange={(event) => changeSelection(code, event.target.checked)}
                className="shrink-0"
              />
              <span className="min-w-0 break-words">{surveyOptionText(item)}</span>
            </label>
          );
        })}
        {otherCode !== null && (
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 p-[5px] disabled:opacity-50"
            aria-label={t("surveyOtherResponse", { defaultValue: "Other response" })}
            disabled={!otherSelected}
            value={otherText}
            onChange={changeOther}
          />
        )}
      </div>
    </SurveyQuestionContainer>
  );
}

export default function SurveyChoiceElement({ opts = {}, multiple = false, ...props }) {
  const options = splitOptions(opts.options);
  return (
    <ChoiceInput
      key={questionKey(opts, options, isEnabled(opts.other), multiple)}
      opts={opts}
      options={options}
      multiple={multiple}
      {...props}
    />
  );
}
