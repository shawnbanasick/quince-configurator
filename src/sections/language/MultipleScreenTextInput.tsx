import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";

const fields = [
  { name: "btnHelp", labelKey: "help" },
  { name: "fontSizeText", labelKey: "textSize" },
  { name: "cardHeightText", labelKey: "cardHeight" },
  { name: "btnNext", labelKey: "continueButtonText" },
  { name: "stepCompletedMessage", labelKey: "stepCompletedMessage", height: 150 },
  { name: "screenOrientationText", labelKey: "mobileScreenOrientationText" },
  { name: "mobileTextSize", labelKey: "mobileTextSizeAdjustmentButtonText" },
  { name: "mobileViewSize", labelKey: "mobileViewAreaSizeButtonText" },
  { name: "mobileModalButtonCancel", labelKey: "mobileModalButtonCancel" },
  { name: "expandViewMessage", labelKey: "expandViewMessage" },
] satisfies readonly LanguageField[];

const MultipleScreenTextInput = () => (
  <LanguageTextSection
    sectionNumber={1}
    titleKey="multipleScreens"
    defaultsId="multipleScreens"
    clearId="multipleClear"
    fields={fields}
  />
);

export { MultipleScreenTextInput };
