import React, { useId, useState } from "react";
import {
  NoSurveyOptions,
  parseSurveyHtml,
  SurveyQuestionContainer,
  useSurveyResponse,
} from "./SurveyQuestionContainer";
import { isEnabled, isRatingComplete, questionKey, ratingResponse, splitOptions } from "./surveyUtils";

function RatingInput({ opts, check, preview, rows, ratingCount }) {
  const idPrefix = useId();
  const [ratings, setRatings] = useState(() => Array(rows.length).fill(null));
  const { save, storageError, retrySave } = useSurveyResponse(opts, preview);
  const complete = isRatingComplete(ratings, ratingCount);
  const columns = Array.from({ length: ratingCount }, (_, index) => index + 1);
  // Preserve the special custom column labels of the two-point rating type.
  const scale = ratingCount === 2 ? splitOptions(opts.scale, { keepEmpty: true }) : [];
  const cellWidth = ratingCount === 2 ? 100 : ratingCount === 5 ? 50 : 36;
  const minWidth = 180 + ratingCount * cellWidth;

  function handleChange(row, code) {
    const next = ratings.map((value, index) => index === row ? code : value);
    setRatings(next);
    save(ratingResponse(next, opts.required, ratingCount));
  }

  return (
    <SurveyQuestionContainer
      opts={opts}
      check={check}
      complete={complete}
      storageError={storageError}
      retrySave={retrySave}
      idPrefix={idPrefix}
    >
      <div className="min-w-0 overflow-x-auto bg-white p-2 outline outline-1 outline-slate-300">
        {rows.length ? (
          <table className="w-full table-fixed border-collapse text-sm" style={{ minWidth }}>
            <colgroup>
              <col />
              {columns.map((code) => <col key={code} style={{ width: cellWidth }} />)}
            </colgroup>
            <thead>
              <tr>
                <td />
                {columns.map((code) => (
                  <th
                    scope="col"
                    id={`${idPrefix}-column-${code}`}
                    key={code}
                    className="p-1 text-center font-normal break-words"
                  >
                    {scale[code - 1] ? parseSurveyHtml(scale[code - 1]) : code}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => {
                const rowId = `${idPrefix}-row-${rowIndex}`;
                return (
                  <tr key={rowIndex} className="odd:bg-[#ececec] even:bg-white">
                    <th scope="row" id={rowId} className="min-h-[40px] p-2 text-left font-normal break-words">
                      {parseSurveyHtml(row)}
                    </th>
                    {columns.map((code) => (
                      <td key={code} className="p-2 text-center align-middle">
                        <input
                          type="radio"
                          name={rowId}
                          value={code}
                          aria-labelledby={`${idPrefix}-label ${rowId} ${idPrefix}-column-${code}`}
                          aria-required={isEnabled(opts.required)}
                          checked={ratings[rowIndex] === code}
                          onChange={() => handleChange(rowIndex, code)}
                          className="cursor-pointer"
                        />
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <NoSurveyOptions />
        )}
      </div>
    </SurveyQuestionContainer>
  );
}

export default function SurveyRatingElement({ opts = {}, ratingCount, ...props }) {
  const rows = splitOptions(opts.options);
  return (
    <RatingInput
      key={questionKey(opts, rows, ratingCount)}
      opts={opts}
      rows={rows}
      ratingCount={ratingCount}
      {...props}
    />
  );
}
