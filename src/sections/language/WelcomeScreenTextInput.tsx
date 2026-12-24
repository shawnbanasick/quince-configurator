import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";
import welcome1 from "../../assets/images/welcome-1.png";
import welcome2 from "../../assets/images/welcome-2.png";

const referenceImages = [
  { src: welcome1, height: 600 },
  { src: welcome2, height: 300 },
];

const fields = [
  { name: "landingHead", labelKey: "landingHead", highlight: true },
  { name: "welcomeText", labelKey: "welcomeText", height: 150, highlight: true },
  { name: "landingHelpModalHead", labelKey: "landingHelpModalHead" },
  { name: "landingHelpModalText", labelKey: "landingHelpModalText", height: 150, highlight: true },
  { name: "btnNextLanding", labelKey: "btnNextLanding" },
  { name: "btnHelpLanding", labelKey: "btnHelpLanding" },
] satisfies readonly LanguageField[];

const WelcomeScreenTextInput = () => (
  <LanguageTextSection
    sectionNumber={5}
    titleKey="welcomeScreen"
    defaultsId="welcomeDef"
    clearId="welcomeClear"
    fields={fields}
    alternateBackground
    referenceImages={referenceImages}
  />
);

export { WelcomeScreenTextInput };
