import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";
import mobileSubmit1 from "../../assets/images/mobileSubmit.png";
import mobileSubmit2 from "../../assets/images/mobileSubmitWarning.png";

const referenceImages = [
  { src: mobileSubmit1, height: 600 },
  { src: mobileSubmit2, height: 600 },
];

const fields = [
  {
    name: "mobileSortTitleBar",
    fieldNumber: "18-1",
    labelKey: "mobileSortTitleBar",
  },
  {
    name: "checkInternetMessage",
    fieldNumber: "18-2",
    labelKey: "checkInternetMessage",
    labelFallback: "Internet Connection Error",
    height: 100,
  },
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
