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
  { name: "mobileSortHelpModalHead", fieldNumber: "12-1", labelKey: "mobileSortHelpModalHead" },
  { name: "mobileSortHelpModalText", fieldNumber: "12-2", labelKey: "mobileSortHelpModalText", height: 150 },
  { name: "mobileSortConditionsOfInstruction", fieldNumber: "12-3", labelKey: "mobileSortConditionsOfInstruction", height: 60, highlight: true },
  { name: "mobileSortScrollBottomModalHead", fieldNumber: "12-4", labelKey: "mobileSortScrollBottomModalHead" },
  { name: "mobileSortScrollBottomModalText", fieldNumber: "12-5", labelKey: "mobileSortScrollBottomModalText", height: 80 },
  { name: "mobileSortSwapModalHead", fieldNumber: "12-6", labelKey: "mobileSortSwapModalHead" },
  { name: "mobileSortSwapModalConfirmButton", fieldNumber: "12-7", labelKey: "mobileSortSwapModalConfirmButton" },
  { name: "mobileSortSwapModalSuccessMessage", fieldNumber: "12-8", labelKey: "mobileSortSwapModalSuccessMessage" },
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
