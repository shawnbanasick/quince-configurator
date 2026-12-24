import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";
import consent1 from "../../assets/images/consent-1.png";
import consent2 from "../../assets/images/consent-2.png";

const referenceImages = [
  { src: consent1, height: 600 },
  { src: consent2, height: 300 },
];

const fields = [
  { name: "consentTitleBarText", labelKey: "consentPageTitleBar", highlight: true },
  { name: "consentText", labelKey: "consentMessage", height: 150, highlight: true },
  { name: "consentHelpModalHead", labelKey: "helpModalTitle", highlight: true },
  { name: "consentHelpModalText", labelKey: "helpModalText", height: 150, highlight: true },
  { name: "btnHelpConsent", labelKey: "helpButtonText", highlight: true },
  { name: "btnNextConsent", labelKey: "acceptButtonText" },
] satisfies readonly LanguageField[];

const ConsentPageTextInput = () => (
  <LanguageTextSection
    sectionNumber={3}
    titleKey="consentScreen"
    defaultsId="consentDef"
    clearId="consentClear"
    fields={fields}
    alternateBackground
    referenceImages={referenceImages}
  />
);

export { ConsentPageTextInput };
