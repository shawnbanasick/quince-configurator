import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";
import failure1 from "../../assets/images/desktopNoConnection.png";

const referenceImages = [{ src: failure1, height: 600 }];

const fields = [
  {
    name: "fallbackMessage2",
    fieldNumber: "20-1",
    labelKey: "fallbackMessage2",
    labelFallback: "Still Offline / Alternative Submission Message",
    height: 100,
  },
  { name: "unableToConnect", fieldNumber: "20-2", labelKey: "unableToConnect" },
  {
    name: "submitFailMessage2",
    fieldNumber: "20-3",
    labelKey: "submitFailMessage2",
  },
  {
    name: "clipboardResults",
    fieldNumber: "20-4",
    labelKey: "clipboardResults",
  },
  { name: "copiedText", fieldNumber: "20-5", labelKey: "copiedText" },
  {
    name: "submitFailMessage",
    fieldNumber: "20-6",
    labelKey: "submitFailMessage",
  },
  {
    name: "btnTransferEmail",
    fieldNumber: "20-7",
    labelKey: "btnTransferEmail",
  },
  {
    name: "submitFailMessage3",
    fieldNumber: "20-8",
    labelKey: "submitFailMessage3",
  },
  {
    name: "downloadResultsButtonText",
    fieldNumber: "20-9",
    labelKey: "downloadResultsButtonText",
  },
  {
    name: "emailSubjectText",
    fieldNumber: "20-10",
    labelKey: "emailSubjectText",
  },
] satisfies readonly LanguageField[];

const EmailTextInput = () => (
  <LanguageTextSection
    sectionNumber={20}
    titleKey="fallbackAndEmailScreen"
    titleFallback="Fallback and Email"
    defaultsId="emailDef"
    clearId="emailClear"
    fields={fields}
    alternateBackground
    referenceImages={referenceImages}
  />
);

export { EmailTextInput };
export { EmailTextInput as FailureTextInput }; // Existing imports remain valid.
