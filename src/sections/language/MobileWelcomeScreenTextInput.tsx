import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";
import mobileWelcome1 from "../../assets/images/mobile_welcome-1.png";

const referenceImages = [
  { src: mobileWelcome1, height: 600 },
];

const fields = [
  { name: "mobileWelcomeText", labelKey: "mobileWelcomeText", height: 150, highlight: true },
  { name: "mobileWelcomeHelpModalHead", labelKey: "mobileWelcomeHelpModalHead", labelFallback: "Mobile Welcome Help Title" },
  { name: "mobileWelcomeHelpModalText", labelKey: "mobileWelcomeHelpModalText", labelFallback: "Mobile Welcome Help Text", height: 150 },
  { name: "btnNextMobileWelcome", labelKey: "btnNextMobileWelcome", labelFallback: "Mobile Welcome Continue Button" },
  { name: "btnHelpMobileWelcome", labelKey: "btnHelpMobileWelcome", labelFallback: "Mobile Welcome Help Button" },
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
