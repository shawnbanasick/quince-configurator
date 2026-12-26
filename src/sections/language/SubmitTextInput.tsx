import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";
import submit1 from "../../assets/images/desktopSubmit.png";
import submit2 from "../../assets/images/desktopWarning.png";
// import submit3 from "../../assets/images/submit-3.png";

const referenceImages = [
  { src: submit1, height: 600 },
  { src: submit2, height: 600 },
  // { src: submit3, height: 600 },
];

const fields = [
  { name: "transferHead", fieldNumber: "17-1", labelKey: "transferHead" },
  {
    name: "transferTextAbove",
    fieldNumber: "17-2",
    labelKey: "transferTextAbove",
    height: 100,
  },
  { name: "btnTransfer", fieldNumber: "17-3", labelKey: "btnTransfer" },
  {
    name: "transferTextBelow",
    fieldNumber: "17-4",
    labelKey: "transferTextBelow",
    height: 100,
  },
  {
    name: "fallbackMessage1",
    fieldNumber: "17-5",
    labelKey: "fallbackMessage1",
    labelFallback: "Device Offline Message",
    height: 100,
  },
  // {
  //   name: "transferOkModalHeader",
  //   fieldNumber: "17-6",
  //   labelKey: "transferOkModalHeader",
  //   labelFallback: "Submission Success Title",
  // },
  // {
  //   name: "transferOkModalText",
  //   fieldNumber: "17-7",
  //   labelKey: "transferOkModalText",
  //   labelFallback: "Submission Success Message",
  //   height: 120,
  // },
  // {
  //   name: "transferFailModalHeader",
  //   fieldNumber: "17-8",
  //   labelKey: "transferFailModalHeader",
  //   labelFallback: "Submission Failure Title",
  // },
  // {
  //   name: "transferFailModalText",
  //   fieldNumber: "17-9",
  //   labelKey: "transferFailModalText",
  //   labelFallback: "Submission Failure Message",
  //   height: 120,
  // },
  // {
  //   name: "fallbackMessage",
  //   fieldNumber: "17-10",
  //   labelKey: "fallbackMessage",
  //   labelFallback: "Alternative Submission Instructions",
  //   height: 120,
  // },
  {
    name: "btnDownload",
    fieldNumber: "17-6",
    labelKey: "btnDownload",
    labelFallback: "Download Button",
  },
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
