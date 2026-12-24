import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";
import submit1 from "../../assets/images/submit-1.png";
import submit2 from "../../assets/images/submit-2.png";
import submit3 from "../../assets/images/submit-3.png";

const referenceImages = [
  { src: submit1, height: 600 },
  { src: submit2, height: 600 },
  { src: submit3, height: 600 },
];

const fields = [
  { name: "transferHead", labelKey: "transferHead" },
  { name: "transferTextAbove", labelKey: "transferTextAbove", height: 150 },
  { name: "btnTransfer", labelKey: "btnTransfer" },
  { name: "transferTextBelow", labelKey: "transferTextBelow", height: 150 },
  { name: "goodbyeMessage", labelKey: "goodbyeMessage", height: 150 },
  { name: "fallbackMessage1", labelKey: "fallbackMessage1", labelFallback: "Device Offline Message", height: 100 },
  { name: "fallbackMessage2", labelKey: "fallbackMessage2", labelFallback: "Still Offline / Alternative Submission Message", height: 100 },
] satisfies readonly LanguageField[];

const SubmitTextInput = () => (
  <LanguageTextSection
    sectionNumber={17}
    titleKey="submitResultsScreen"
    defaultsId="submitDef"
    clearId="submitClear"
    fields={fields}
    alternateBackground
    referenceImages={referenceImages}
  />
);

export { SubmitTextInput };
