import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";
import mobileSort1 from "../../assets/images/mobile-sort-1.png";
import mobileSort2 from "../../assets/images/mobile-sort-2.png";
import mobileSort3 from "../../assets/images/mobile-sort-3.png";
import mobileSort4 from "../../assets/images/mobile-sort-4.png";

const referenceImages = [
  { src: mobileSort1, height: 600 },
  { src: mobileSort2, height: 600 },
  { src: mobileSort3, height: 600 },
  { src: mobileSort4, height: 600 },
];

const fields = [
  { name: "mobileSortHelpModalHead", labelKey: "mobileSortHelpModalHead" },
  { name: "mobileSortHelpModalText", labelKey: "mobileSortHelpModalText", height: 150 },
  { name: "mobileSortConditionsOfInstruction", labelKey: "mobileSortConditionsOfInstruction", height: 60, highlight: true },
  { name: "mobileSortScrollBottomModalHead", labelKey: "mobileSortScrollBottomModalHead" },
  { name: "mobileSortScrollBottomModalText", labelKey: "mobileSortScrollBottomModalText", height: 80 },
  { name: "mobileSortSwapModalHead", labelKey: "mobileSortSwapModalHead" },
  { name: "mobileSortSwapModalConfirmButton", labelKey: "mobileSortSwapModalConfirmButton" },
  { name: "mobileSortSwapModalSuccessMessage", labelKey: "mobileSortSwapModalSuccessMessage" },
  { name: "mobileSortSwapModalText", labelKey: "mobileSortSwapModalText", labelFallback: "Swap Confirmation Message", height: 80 },
] satisfies readonly LanguageField[];

const MobileSortTextInput = () => (
  <LanguageTextSection
    sectionNumber={12}
    titleKey="mobileSortScreen"
    defaultsId="mobileSortDef"
    clearId="mobileSortClear"
    fields={fields}
    referenceImages={referenceImages}
  />
);

export { MobileSortTextInput };
