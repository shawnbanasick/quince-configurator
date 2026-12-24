import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";
import failure1 from "../../assets/images/failure-1.png";
import failure5 from "../../assets/images/failure-5.png";

const referenceImages = [
  { src: failure1, height: 600 },
  { src: failure5, height: 600 },
];

const fields = [
  { name: "checkInternetMessage", labelKey: "checkInternetMessage", height: 80 },
  { name: "unableToConnect", labelKey: "unableToConnect" },
  { name: "submitFailMessage2", labelKey: "submitFailMessage2" },
  { name: "clipboardResults", labelKey: "clipboardResults" },
  { name: "copiedText", labelKey: "copiedText" },
  { name: "submitFailMessage", labelKey: "submitFailMessage" },
  { name: "btnTransferEmail", labelKey: "btnTransferEmail" },
  { name: "submitFailMessage3", labelKey: "submitFailMessage3" },
  { name: "downloadResultsButtonText", labelKey: "downloadResultsButtonText" },
  { name: "emailSubjectText", labelKey: "emailSubjectText" },
  { name: "defaultEmailClientFail", labelKey: "defaultEmailClientFail", labelFallback: "Email Client Instructions", height: 150 },
  { name: "clipboardEmail", labelKey: "clipboardEmail", labelFallback: "Copy Email Address Button" },
  { name: "emailBodyMessage", labelKey: "emailBodyMessage", labelFallback: "Email Body Message", height: 80 },
] satisfies readonly LanguageField[];

const EmailTextInput = () => (
  <LanguageTextSection
    sectionNumber={19}
    titleKey="emailScreen"
    defaultsId="emailDef"
    clearId="emailClear"
    fields={fields}
    alternateBackground
    referenceImages={referenceImages}
  />
);

export { EmailTextInput };
export { EmailTextInput as FailureTextInput }; // Existing imports remain valid.
