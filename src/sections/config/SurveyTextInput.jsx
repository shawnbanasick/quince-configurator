import React, { useId, useState } from "react";
import { SurveyQuestionContainer, useSurveyResponse } from "./SurveyQuestionContainer";
import {
  configuredMaxLength,
  hasText,
  isEnabled,
  normalizeTextInput,
  questionKey,
  textResponse,
} from "./surveyUtils";

const INPUT_CLASSES =
  "w-full rounded-md border border-gray-300 p-[5px] focus:outline-blue-500";

function TextInput({ opts, check, preview, multiline = false }) {
  const idPrefix = useId();
  const [value, setValue] = useState("");
  const { save, storageError, retrySave } = useSurveyResponse(opts, preview);
  const complete = hasText(value);
  const maxLength = configuredMaxLength(opts);

  const handleChange = (event) => {
    const next = normalizeTextInput(event.target.value, opts, multiline);
    setValue(next);
    save(textResponse(next, opts.required));
  };

  const inputProps = {
    className: INPUT_CLASSES,
    name: `question${opts.itemNum}`,
    value,
    onChange: handleChange,
    maxLength: !multiline && isEnabled(opts.restricted) ? undefined : maxLength,
    "aria-labelledby": `${idPrefix}-label`,
    "aria-required": isEnabled(opts.required),
    "aria-invalid": isEnabled(check) && isEnabled(opts.required) && !complete,
  };

  return (
    <SurveyQuestionContainer
      opts={opts}
      check={check}
      complete={complete}
      storageError={storageError}
      retrySave={retrySave}
      idPrefix={idPrefix}
    >
      {multiline ? (
        <textarea {...inputProps} rows={5} />
      ) : (
        <input
          {...inputProps}
          type="text"
          inputMode={isEnabled(opts.restricted) ? "numeric" : undefined}
        />
      )}
    </SurveyQuestionContainer>
  );
}

export default function SurveyTextInput({ opts = {}, multiline = false, ...props }) {
  // Remount when the identity or meaningful input restrictions change.
  return (
    <TextInput
      key={questionKey(opts, multiline, isEnabled(opts.restricted), configuredMaxLength(opts))}
      opts={opts}
      multiline={multiline}
      {...props}
    />
  );
}
