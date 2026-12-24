import React, { useId, useState } from "react";
import {
  NoSurveyOptions,
  parseSurveyHtml,
  SurveyQuestionContainer,
  useSurveyResponse,
} from "./SurveyQuestionContainer";
import { isEnabled, questionKey, splitOptions } from "./surveyUtils";

function LikertInput({ opts, check, preview, scale }) {
  const idPrefix = useId();
  const [selected, setSelected] = useState(null);
  const { save, storageError, retrySave } = useSurveyResponse(opts, preview);

  function handleChange(code) {
    setSelected(code);
    save(code); // Preserve the one-based numeric result type.
  }

  return (
    <SurveyQuestionContainer
      opts={opts}
      check={check}
      complete={selected !== null}
      storageError={storageError}
      retrySave={retrySave}
      idPrefix={idPrefix}
    >
      <div className="overflow-x-auto rounded border-2 border-gray-300 bg-white p-3">
        {scale.length ? (
          <div
            role="radiogroup"
            aria-labelledby={`${idPrefix}-label`}
            aria-required={isEnabled(opts.required)}
            className="grid gap-2"
            style={{ gridTemplateColumns: `repeat(${scale.length}, minmax(65px, 1fr))` }}
          >
            {scale.map((label, index) => {
              const code = index + 1;
              return (
                <label key={code} className="flex cursor-pointer flex-col items-center justify-between gap-2 text-center">
                  <span className="break-words">{parseSurveyHtml(label)}</span>
                  <input
                    type="radio"
                    name={`${idPrefix}-likert`}
                    className="h-6 w-6"
                    value={code}
                    checked={selected === code}
                    onChange={() => handleChange(code)}
                  />
                </label>
              );
            })}
          </div>
        ) : (
          <NoSurveyOptions />
        )}
      </div>
    </SurveyQuestionContainer>
  );
}

export default function SurveyLikertElement({ opts = {}, ...props }) {
  const scale = splitOptions(opts.scale);
  return <LikertInput key={questionKey(opts, scale)} opts={opts} scale={scale} {...props} />;
}
