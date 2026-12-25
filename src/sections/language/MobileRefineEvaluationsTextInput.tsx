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
  { name: "mobileThinHelpModalHead", fieldNumber: "10-1", labelKey: "mobileThinHelpModalHead" },
  { name: "mobileThinHelpModalText", fieldNumber: "10-2", labelKey: "mobileThinHelpModalText", height: 200 },
  { name: "mobileThinConditionsOfInstruction", fieldNumber: "10-3", labelKey: "mobileThinConditionsOfInstruction" },
  { name: "mobileThinSelectedText", fieldNumber: "10-4", labelKey: "mobileThinSelectedText" },
  { name: "mobileThinSubmitButtonText", fieldNumber: "10-5", labelKey: "mobileThinSubmitButtonText" },
  { name: "mobileGuidanceModalRight1Header", fieldNumber: "10-6", labelKey: "mobileGuidanceModalRight1Header", height: 150 },
  { name: "mobileGuidanceModalRight1Text", fieldNumber: "10-7", labelKey: "mobileGuidanceModalRight1Text", height: 130 },
  { name: "mobileGuidanceModalLeft1Header", fieldNumber: "10-8", labelKey: "mobileGuidanceModalLeft1Header" },
  { name: "mobileGuidanceModalLeft1Text", fieldNumber: "10-9", labelKey: "mobileGuidanceModalLeft1Text", height: 150 },
  { name: "mobileGuidanceModalRight2Header", fieldNumber: "10-10", labelKey: "mobileGuidanceModalRight2Header" },
  { name: "mobileGuidanceModalRight2Text", fieldNumber: "10-11", labelKey: "mobileGuidanceModalRight2Text", height: 150 },
  { name: "mobileGuidanceModalLeft2Header", fieldNumber: "10-12", labelKey: "mobileGuidanceModalLeft2Header" },
  { name: "mobileGuidanceModalLeft2Text", fieldNumber: "10-13", labelKey: "mobileGuidanceModalLeft2Text", height: 90 },
  { name: "mobileThinScrollBottomModalHead", fieldNumber: "10-14", labelKey: "mobileThinScrollBottomModalHead" },
  { name: "mobileThinScrollBottomModalText", fieldNumber: "10-15", labelKey: "mobileThinScrollBottomModalText", height: 80 },
  { name: "moveTopMobileHead", fieldNumber: "10-16", labelKey: "moveTopMobileHead" },
  { name: "moveAllTopMobileText", fieldNumber: "10-17", labelKey: "moveAllTopMobileText", height: 150 },
  { name: "moveTopMobileButtonOK", fieldNumber: "10-18", labelKey: "moveTopMobileButtonOK" },
  { name: "mobileThinPreventNavModalHead", fieldNumber: "10-19", labelKey: "mobileThinPreventNavModalHead" },
  { name: "mobileThinPreventNavModalText", fieldNumber: "10-20", labelKey: "mobileThinPreventNavModalText", height: 60 },
  { name: "mobileThinProcessCompleteMessage", fieldNumber: "10-21", labelKey: "mobileThinProcessCompleteMessage", height: 150 },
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
