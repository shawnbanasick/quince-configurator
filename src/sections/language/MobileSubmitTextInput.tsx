import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";
import mobileSubmit1 from "../../assets/images/mobile-submit-1.png";

const referenceImages = [
  { src: mobileSubmit1, height: 600 },
];

const fields = [
  { name: "mobileSortTitleBar", labelKey: "mobileSortTitleBar" },
] satisfies readonly LanguageField[];

const MobileSubmitTextInput = () => (
  <LanguageTextSection
    sectionNumber={18}
    titleKey="mobileSubmitResultsScreen"
    defaultsId="mobileSubmitDef"
    clearId="mobileSubmitClear"
    fields={fields}
    referenceImages={referenceImages}
  />
);

export { MobileSubmitTextInput };
