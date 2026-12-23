import React from "react";
import { useStore } from "../../globalState/useStore";
import { shouldDisplayObject } from "./shouldDisplayObject";
import { decodeHTML } from "../utils/decodeHTML";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

const getSurveyQuestionType = (state) => state.surveyQuestionType;
const getSurveyAnswerRequired = (state) => state.surveyAnswerRequired;
const getSurveyQuestionLabel = (state) => state.surveyQuestionLabel;
const getSurveyQuestionNote = (state) => state.surveyQuestionNote;
const getSurveyAnswerLenIsLimited = (state) => state.surveyAnswerLenIsLimited;
const getSurveyAnswerLenMax = (state) => state.surveyAnswerLenMax;
const getSurveyAnswerRestricted = (state) => state.surveyAnswerRestricted;
const getSurveyQuestionScale = (state) => state.surveyQuestionScale;
const getSurveyQuestionOptions = (state) => state.surveyQuestionOptions;
const getSurveyQuestionPlaceholder = (state) => state.surveyQuestionPlaceholder;
const getConfigSurveyInfoBarColor = (state) => state.configSurveyInfoBarColor;
const getSetTriggerOptionsWarningModal = (state) =>
  state.setTriggerOptionsWarningModal;
const getSurveyQuestionsArray = (state) => state.surveyQuestionsArray;
const getSetSurveyQuestionsArray = (state) => state.setSurveyQuestionsArray;
const getIsEditingSurveyQuestion = (state) => state.isEditingSurveyQuestion;
const getIsEditingSurveyQuestionIndex = (state) =>
  state.isEditingSurveyQuestionIndex;
const getSetIsEditingSurveyQuestionIndex = (state) =>
  state.setIsEditingSurveyQuestionIndex;
const getSetIsEditingSurveyQuestion = (state) =>
  state.setIsEditingSurveyQuestion;
const getSurveyShowOther = (state) => state.surveyShowOther;

type DisplayMap = ReturnType<typeof shouldDisplayObject>;
type QuestionType = keyof DisplayMap;

interface SurveyQuestion {
  surveyQuestionType: QuestionType;
  required: boolean;
  label: string;
  note: string;
  other: boolean;
  limited: boolean;
  limitLength?: number;
  restricted: boolean;
  scale: string;
  options: string;
  placeholder: string;
  bg: string;
  id: string;
  content: string[];
}

interface QuestionForm {
  type: QuestionType;
  required: boolean;
  label: string;
  note: string;
  other: boolean;
  limited: boolean | string;
  lenMax: number | string;
  restricted: boolean;
  scale: string;
  options: string;
  placeholder: string;
  bg: string;
}

// true when there are at least two non-blank ";;;" separated entries
const hasTwoEntries = (value: string) =>
  // `true` stops decodeHTML adding a <div> wrapper, which would count as text
  (decodeHTML(value, true) ?? "")
    .split(";;;")
    .map((entry) => entry.trim())
    .filter(Boolean).length >= 2;

const createId = () =>
  `item-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

// Returns null if the options or scale are badly formatted.
// Throws if the question type is unknown or the length limit is invalid.
const buildQuestionItem = (
  form: QuestionForm,
  id: string,
): SurveyQuestion | null => {
  const show = shouldDisplayObject()[form.type];
  const content = [`<b>item type:</b> ${form.type}`];
  const item: SurveyQuestion = {
    surveyQuestionType: form.type,
    required: false,
    label: "",
    note: "",
    limited: false,
    other: false,
    restricted: false,
    scale: "",
    options: "",
    placeholder: "",
    bg: "",
    id,
    content,
  };

  if (show.required) {
    item.required = form.required;
    content.push(`<b>answer required (true/false):</b> ${form.required}`);
  }
  if (show.other) {
    item.other = form.other;
    content.push(`<b>show 'other' (true/false):</b> ${form.other}`);
  }
  if (show.label) {
    item.label = form.label;
    content.push(`<b>label text:</b> ${decodeHTML(form.label)}`);
  }
  if (show.note) {
    item.note = form.note;
    content.push(`<b>note:</b> ${decodeHTML(form.note)}`);
  }
  if (show.limited) {
    const limited = String(form.limited) === "true";
    const maxLength = Number(form.lenMax);
    if (limited && !(Number.isInteger(maxLength) && maxLength > 0)) {
      throw new Error(`Invalid maximum length: "${form.lenMax}"`);
    }
    item.limited = limited;
    item.limitLength = maxLength || 0;
    content.push(`<b>length limit:</b> ${limited}`);
    if (limited) {
      content.push(`<b>max length:</b> ${maxLength}`);
    }
  }
  if (show.placeholder) {
    item.placeholder = form.placeholder;
    content.push(`<b>placeholder:</b> ${form.placeholder}`);
  }
  if (show.restricted) {
    item.restricted = form.restricted;
    content.push(
      `<b>answer restricted to numbers "0-9" (true/false):</b> ${form.restricted}`,
    );
  }
  if (show.scale) {
    if (!hasTwoEntries(form.scale)) return null;
    item.scale = form.scale;
    content.push(`scale: ${decodeHTML(form.scale)}`);
  }
  if (show.options) {
    if (!hasTwoEntries(form.options)) return null;
    item.options = form.options;
    content.push(`options: ${decodeHTML(form.options)}`);
  }
  if (show.bg) {
    item.bg = form.bg;
    content.push(`background: ${form.bg}`);
  }

  return item;
};

const AddQuestionButton: React.FC = () => {
  const surveyQuestionType = useStore(getSurveyQuestionType);
  const surveyAnswerRequired = useStore(getSurveyAnswerRequired);
  const surveyQuestionLabel = useStore(getSurveyQuestionLabel);
  const surveyQuestionNote = useStore(getSurveyQuestionNote);
  const surveyAnswerLenIsLimited = useStore(getSurveyAnswerLenIsLimited);
  const surveyAnswerLenMax = useStore(getSurveyAnswerLenMax);
  const surveyAnswerRestricted = useStore(getSurveyAnswerRestricted);
  const surveyQuestionScale = useStore(getSurveyQuestionScale);
  const surveyQuestionOptions = useStore(getSurveyQuestionOptions);
  const surveyQuestionPlaceholder = useStore(getSurveyQuestionPlaceholder);
  const configSurveyInfoBarColor = useStore(getConfigSurveyInfoBarColor);
  const setTriggerOptionsWarningModal = useStore(
    getSetTriggerOptionsWarningModal,
  );
  const surveyQuestionsArray = useStore(getSurveyQuestionsArray);
  const setSurveyQuestionsArray = useStore(getSetSurveyQuestionsArray);
  const isEditingSurveyQuestion = useStore(getIsEditingSurveyQuestion);
  const isEditingSurveyQuestionIndex = useStore(
    getIsEditingSurveyQuestionIndex,
  );
  const setIsEditingSurveyQuestionIndex = useStore(
    getSetIsEditingSurveyQuestionIndex,
  );
  const setIsEditingSurveyQuestion = useStore(getSetIsEditingSurveyQuestion);
  const surveyShowOther = useStore(getSurveyShowOther);
  const { t } = useTranslation();

  const notifySuccess = () => {
    toast(t("itemAdded"), {
      className: "p-4 min-w-[150px] bg-green-500 text-white",
    });
  };

  const notifyError = () => {
    toast(t("errorItemNotAdded"), {
      className: "p-4 min-w-[150px] bg-red-300 text-white",
    });
  };

  const notifySuccessEdit = () => {
    toast(t("itemEdited"), {
      className: "p-4 min-w-[150px] bg-green-500 text-white",
    });
  };
  const notifyInvalidOptions = () => {
    toast(
      t(
        "errorNeedTwoOptions",
        "Please enter at least two entries, separated by ;;;",
      ),
      { className: "p-4 min-w-[150px] bg-red-500 text-white" },
    );
  };

  const addSurveyQuestionItem = () => {
    try {
      const updatedQuestions = [...surveyQuestionsArray];
      const index = isEditingSurveyQuestion
        ? isEditingSurveyQuestionIndex
        : updatedQuestions.length;

      if (isEditingSurveyQuestion && !updatedQuestions[index]) {
        throw new Error(`No question to edit at index ${index}`);
      }

      const newItem = buildQuestionItem(
        {
          type: surveyQuestionType,
          required: surveyAnswerRequired,
          label: surveyQuestionLabel,
          note: surveyQuestionNote,
          other: surveyShowOther,
          limited: surveyAnswerLenIsLimited,
          lenMax: surveyAnswerLenMax,
          restricted: surveyAnswerRestricted,
          scale: surveyQuestionScale,
          options: surveyQuestionOptions,
          placeholder: surveyQuestionPlaceholder,
          bg: configSurveyInfoBarColor,
        },
        // an edited question keeps its ID
        updatedQuestions[index]?.id ?? createId(),
      );

      if (newItem === null) {
        notifyInvalidOptions();
        setTriggerOptionsWarningModal(true);
        return;
      }

      updatedQuestions[index] = newItem;

      // save first: if storage fails, state is unchanged and only the error shows
      localStorage.setItem(
        "surveyQuestionsArray",
        JSON.stringify(updatedQuestions),
      );
      setSurveyQuestionsArray(updatedQuestions);

      if (isEditingSurveyQuestion) {
        setIsEditingSurveyQuestionIndex(null);
        setIsEditingSurveyQuestion(false);
        notifySuccessEdit();
      } else {
        notifySuccess();
      }
    } catch (error) {
      notifyError();
      console.error(error);
    }
  };

  const displayText = isEditingSurveyQuestion
    ? t("saveEditsToQuestion")
    : t("addQuestionToSurvey");

  return (
    <div>
      <button
        type="button"
        className="block w-full text-left h-10 p-2 bg-orange-300 hover:bg-orange-500 select-none border border-1 border-slate-500 rounded-md"
        onClick={addSurveyQuestionItem}
      >
        {displayText}
      </button>
    </div>
  );
};

export { AddQuestionButton };
