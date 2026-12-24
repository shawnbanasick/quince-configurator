import React from "react";
import { parseSurveyHtml } from "./SurveyQuestionContainer";

export default function SurveyInformationElement({ opts = {} }) {
  return (
    <div className="w-full max-w-[1300px] bg-[whitesmoke] p-3 sm:w-10/12 sm:p-5">
      <div
        className="mt-2 flex min-h-[30px] w-full items-center justify-center rounded-md border border-gray-300 p-2 break-words"
        style={{ backgroundColor: opts.bg }}
      >
        {parseSurveyHtml(opts.note)}
      </div>
    </div>
  );
}
