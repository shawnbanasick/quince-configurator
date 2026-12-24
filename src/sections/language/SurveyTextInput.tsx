import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";
import survey1 from "../../assets/images/survey-1.png";
import survey2 from "../../assets/images/survey-2.png";
import survey3 from "../../assets/images/survey-3.png";

const referenceImages = [
  { src: survey1, height: 600 },
  { src: survey2, height: 600 },
  { src: survey3, height: 600 },
];

const fields = [
  { name: "surveyModalHead", labelKey: "surveyModalHead" },
  { name: "surveyModalText", labelKey: "surveyModalText", height: 150 },
  { name: "surveyHeader", labelKey: "surveyHeader" },
  { name: "surveyPreventNavModalHead", labelKey: "surveyPreventNavModalHead" },
  { name: "surveyPreventNavModalText", labelKey: "surveyPreventNavModalText", height: 150 },
] satisfies readonly LanguageField[];

const SurveyTextInput = () => (
  <LanguageTextSection
    sectionNumber={15}
    titleKey="questionnaireScreen"
    defaultsId="surveyDef"
    clearId="surveyClear"
    fields={fields}
    alternateBackground
    referenceImages={referenceImages}
  />
);

export { SurveyTextInput };
