import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";
import mobileThin1 from "../../assets/images/mobile-thin-1.png";
import mobileThin2 from "../../assets/images/mobile-thin-2.png";
import mobileThin3 from "../../assets/images/mobile-thin-3.png";
import mobileThin4 from "../../assets/images/mobile-thin-4.png";
import mobileThin5 from "../../assets/images/mobile-thin-5.png";
import mobileThin6 from "../../assets/images/mobile-thin-6.png";
import mobileThin7 from "../../assets/images/mobile-thin-7.png";
import mobileThin8 from "../../assets/images/mobile-thin-8.png";
import mobileThin9 from "../../assets/images/mobile-thin-9.png";

const referenceImages = [
  { src: mobileThin1, height: 600 },
  { src: mobileThin2, height: 600 },
  { src: mobileThin3, height: 600 },
  { src: mobileThin4, height: 600 },
  { src: mobileThin5, height: 600 },
  { src: mobileThin6, height: 600 },
  { src: mobileThin7, height: 600 },
  { src: mobileThin8, height: 600 },
  { src: mobileThin9, height: 600 },
];

const fields = [
  { name: "mobileThinHelpModalHead", labelKey: "mobileThinHelpModalHead" },
  { name: "mobileThinHelpModalText", labelKey: "mobileThinHelpModalText", height: 200 },
  { name: "mobileThinConditionsOfInstruction", labelKey: "mobileThinConditionsOfInstruction" },
  { name: "mobileThinSelectedText", labelKey: "mobileThinSelectedText" },
  { name: "mobileThinSubmitButtonText", labelKey: "mobileThinSubmitButtonText" },
  { name: "mobileGuidanceModalRight1Header", labelKey: "mobileGuidanceModalRight1Header", height: 150 },
  { name: "mobileGuidanceModalRight1Text", labelKey: "mobileGuidanceModalRight1Text", height: 130 },
  { name: "mobileGuidanceModalLeft1Header", labelKey: "mobileGuidanceModalLeft1Header" },
  { name: "mobileGuidanceModalLeft1Text", labelKey: "mobileGuidanceModalLeft1Text", height: 150 },
  { name: "mobileGuidanceModalRight2Header", labelKey: "mobileGuidanceModalRight2Header" },
  { name: "mobileGuidanceModalRight2Text", labelKey: "mobileGuidanceModalRight2Text", height: 150 },
  { name: "mobileGuidanceModalLeft2Header", labelKey: "mobileGuidanceModalLeft2Header" },
  { name: "mobileGuidanceModalLeft2Text", labelKey: "mobileGuidanceModalLeft2Text", height: 90 },
  { name: "mobileThinScrollBottomModalHead", labelKey: "mobileThinScrollBottomModalHead" },
  { name: "mobileThinScrollBottomModalText", labelKey: "mobileThinScrollBottomModalText", height: 80 },
  { name: "moveTopMobileHead", labelKey: "moveTopMobileHead" },
  { name: "moveAllTopMobileText", labelKey: "moveAllTopMobileText", height: 150 },
  { name: "moveTopMobileButtonOK", labelKey: "moveTopMobileButtonOK" },
  { name: "mobileThinPreventNavModalHead", labelKey: "mobileThinPreventNavModalHead" },
  { name: "mobileThinPreventNavModalText", labelKey: "mobileThinPreventNavModalText", height: 60 },
  { name: "mobileThinProcessCompleteMessage", labelKey: "mobileThinProcessCompleteMessage", height: 150 },
  { name: "moveTopMobileText", labelKey: "moveTopMobileText", labelFallback: "Move Single Statement Confirmation", height: 80 },
] satisfies readonly LanguageField[];

const MobileRefineEvaluationsTextInput = () => (
  <LanguageTextSection
    sectionNumber={10}
    titleKey="mobileRefineEvaluationsScreen"
    defaultsId="mobileRefineDef"
    clearId="mobileRefineClear"
    fields={fields}
    referenceImages={referenceImages}
  />
);

export { MobileRefineEvaluationsTextInput };
