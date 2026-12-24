import React, { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { MultiSelect } from "react-multi-select-component";
import {
  NoSurveyOptions,
  SurveyQuestionContainer,
  surveyOptionText,
  useSurveyResponse,
} from "./SurveyQuestionContainer";
import { choiceResponse, questionKey, splitOptions } from "./surveyUtils";

function DropdownInput({ opts, check, preview, options }) {
  const { t } = useTranslation();
  const idPrefix = useId();
  const [selectedCodes, setSelectedCodes] = useState([]);
  const { save, storageError, retrySave } = useSurveyResponse(opts, preview);

  const choices = options.map((item, index) => ({
    label: surveyOptionText(item),
    value: String(index + 1),
  }));
  const byCode = new Map(choices.map((choice) => [choice.value, choice]));
  const selected = selectedCodes.map((code) => byCode.get(code)).filter(Boolean);
  const overrideStrings = {
    allItemsAreSelected: t("allItemsAreSelected"),
    clearSearch: t("clearSearch"),
    clearSelected: t("clearSelected"),
    noOptions: t("noOptions"),
    search: t("search"),
    selectAll: t("selectAll"),
    selectAllFiltered: t("selectAllFiltered"),
    selectSomeItems: t("selectSomeItems"),
    create: t("create"),
  };

  function handleChange(next) {
    const codes = next.map(({ value }) => String(value)).filter((code) => byCode.has(code));
    setSelectedCodes(codes);
    // Retain the ordering returned by MultiSelect.
    save(choiceResponse(codes, opts.required));
  }

  return (
    <SurveyQuestionContainer
      opts={opts}
      check={check}
      complete={selectedCodes.length > 0}
      storageError={storageError}
      retrySave={retrySave}
      idPrefix={idPrefix}
    >
      {choices.length ? (
        <MultiSelect
          className="multiselect"
          options={choices}
          labelledBy={`${idPrefix}-label`}
          value={selected}
          onChange={handleChange}
          overrideStrings={overrideStrings}
        />
      ) : (
        <NoSurveyOptions />
      )}
    </SurveyQuestionContainer>
  );
}

export default function SurveyDropdownElement({ opts = {}, ...props }) {
  const options = splitOptions(opts.options);
  return <DropdownInput key={questionKey(opts, options)} opts={opts} options={options} {...props} />;
}
