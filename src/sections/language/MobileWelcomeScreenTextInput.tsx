import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";
import mobileWelcome1 from "../../assets/images/mobile_welcome-1.png";

const referenceImages = [
  { src: mobileWelcome1, height: 600 },
];

const fields = [
  { name: "mobileWelcomeText", fieldNumber: "6-1", labelKey: "mobileWelcomeText", height: 150, highlight: true },
] satisfies readonly LanguageField[];

const MobileWelcomeScreenTextInput = () => (
  <LanguageTextSection
    sectionNumber={6}
    titleKey="mobileWelcomeScreen"
    defaultsId="mobileWelcomeDef"
    clearId="mobileWelcomeClear"
    fields={fields}
    referenceImages={referenceImages}
  />
);

export { MobileWelcomeScreenTextInput };
