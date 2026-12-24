import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";

const fields = [
  { name: "btnHelp", labelKey: "btnHelp", labelFallback: "Help" },
  { name: "fontSizeText", labelKey: "fontSizeText", labelFallback: "Text Size" },
  { name: "cardHeightText", labelKey: "cardHeightText", labelFallback: "Card Height" },
  { name: "btnNext", labelKey: "btnNext", labelFallback: "Continue Button Text" },
  { name: "stepCompletedMessage", labelKey: "stepCompletedMessage", labelFallback: "Step Completed Message", height: 150 },
  { name: "screenOrientationText", labelKey: "screenOrientationText", labelFallback: "Mobile Screen Orientation Text" },
] satisfies readonly LanguageField[];

const MobileFooterTextInput = () => (
  <LanguageTextSection
    sectionNumber={1}
    titleKey="multipleScreens"
    titleFallback="Multiple Screens"
    defaultsId="multipleScreens"
    clearId="multipleClear"
    fields={fields}
  />
);

export { MobileFooterTextInput };
