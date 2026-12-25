import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";
import mobileSurvey1 from "../../assets/images/mobile-survey-1.png";

const referenceImages = [{ src: mobileSurvey1, height: 600 }];

const fields = [
  { name: "mobileSurveyHelpModalHead", labelKey: "mobileSurveyHelpModalHead" },
  {
    name: "mobileSurveyHelpModalText",
    labelKey: "mobileSurveyHelpModalText",
    height: 100,
  },
] satisfies readonly LanguageField[];

const MobileSurveyTextInput = () => (
  <LanguageTextSection
    sectionNumber={16}
    titleKey="mobileQuestionnaireScreen"
    defaultsId="mobileSurveyDef"
    clearId="mobileSurveyClear"
    fields={fields}
    referenceImages={referenceImages}
  />
);

export { MobileSurveyTextInput };
