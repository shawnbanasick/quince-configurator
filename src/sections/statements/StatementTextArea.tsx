import { useId, type ChangeEvent } from "react";
import { useStore } from "../../globalState/useStore.js";
import { useTranslation } from "react-i18next";
import { getStatementLines, type SetStatementsData } from "./statementUtils";

const getDisplayMode = (state: { displayMode: string }) => state.displayMode;
const getCurrentStatements = (state: { currentStatements: string }) => state.currentStatements;
const getSetStatementsData = (state: { setStatementsData: SetStatementsData }) =>
  state.setStatementsData;

const StatementTextArea = () => {
  const { t } = useTranslation();
  const inputId = useId();
  const helpId = useId();
  const isBeginnerMode = useStore(getDisplayMode) === "beginner";
  const currentStatements = useStore(getCurrentStatements) ?? "";
  const setStatementsData = useStore(getSetStatementsData);
  const statementCount = getStatementLines(currentStatements).length;

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>): void => {
    const statementInput = event.currentTarget.value;
    setStatementsData(statementInput, getStatementLines(statementInput).length);
  };

  return (
    <div className="flex w-full min-w-0 flex-col items-center justify-center">
      {isBeginnerMode && (
        <div className="mb-8 w-full max-w-[1200px] text-base sm:text-[20px] p-3 bg-[whitesmoke] rounded-[5px] border-[1.5px] border-black">
          <b>{t("htmlFormatting")}</b>
          <br />
          {t("htmlFormattingSubTitle")}
          <ul className="indent-6">
            <li>
              &lt;b&gt;bold&lt;/b&gt; = <b>bold </b>
            </li>
            <li>
              &lt;u&gt;underlined&lt;/u&gt; = <u>underlined </u>
            </li>
            <li>
              &lt;i&gt;italicized&lt;/i&gt; = <i>italicized </i>
            </li>
            <li>
              &lt;b&gt;&lt;u&gt;&lt;i&gt;all three nested tags&lt;/i&gt;&lt;/u&gt;&lt;/b&gt; ={" "}
              <b>
                <u>
                  <i>all three nested tags</i>
                </u>
              </b>
            </li>
          </ul>
        </div>
      )}
      <label htmlFor={inputId}>{t("enterOrPasteStatements")}: </label>
      <textarea
        className="w-full max-w-[1200px] min-h-[400px] mt-[10px] resize-y border-2 border-slate-300 rounded-md p-3 sm:p-6"
        id={inputId}
        name="textValue"
        aria-describedby={helpId}
        value={currentStatements}
        onChange={handleChange}
      />
      <div id={helpId} className="mt-2 flex w-full flex-wrap justify-between gap-2 text-sm text-gray-600">
        <span>{t("oneStatementPerLine", { defaultValue: "One statement per line" })}</span>
        <span className="font-medium">
          {t("statementCountLabel", { count: statementCount, defaultValue: "{{count}} statements" })}
        </span>
      </div>
    </div>
  );
};

export { StatementTextArea };
