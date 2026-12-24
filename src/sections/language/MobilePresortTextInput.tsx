import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";
import mobilePresort1 from "../../assets/images/mobile_presort-welcome.png";
import mobilePresort2 from "../../assets/images/mobile_main.png";
import mobilePresort3 from "../../assets/images/mobile_presort-re-evaluate-modal.png";
import mobilePresort4 from "../../assets/images/mobile_presort-finished.png";
import mobilePresort5 from "../../assets/images/mobile_presort-complete-modal.png";
import mobilePresort6 from "../../assets/images/mobile_presort_prevent_nav.png";

const referenceImages = [
  { src: mobilePresort1, height: 600 },
  { src: mobilePresort2, height: 600 },
  { src: mobilePresort3, height: 600 },
  { src: mobilePresort4, height: 600 },
  { src: mobilePresort5, height: 600 },
  { src: mobilePresort6, height: 600 },
];

const fields = [
  { name: "mobilePresortHelpModalHead", labelKey: "mobilePresortHelpModalHead" },
  { name: "mobilePresortHelpModalText", labelKey: "mobilePresortHelpModalText", height: 150 },
  { name: "mobilePresortConditionsOfInstruction", labelKey: "mobilePresortConditionsOfInstruction", highlight: true },
  { name: "mobilePresortCompletedLabel", labelKey: "mobilePresortCompletedLabel" },
  { name: "mobilePresortAssignLeft", labelKey: "mobilePresortAssignLeft" },
  { name: "mobilePresortAssignRight", labelKey: "mobilePresortAssignRight" },
  { name: "mobilePresortRedoModalHead", labelKey: "mobilePresortRedoModalHead" },
  { name: "mobilePresortRedoModalConfirmButton", labelKey: "mobilePresortRedoModalConfirmButton" },
  { name: "mobilePresortEvaluationsComplete", labelKey: "mobilePresortEvaluationsComplete", height: 80 },
  { name: "mobilePresortFinishedModalHead", labelKey: "mobilePresortFinishedModalHead" },
  { name: "mobilePresortFinishedModalText", labelKey: "mobilePresortFinishedModalText", height: 120 },
  { name: "mobilePresortPreventNavModalHead", labelKey: "mobilePresortPreventNavModalHead" },
  { name: "mobilePresortPreventNavModalText", labelKey: "mobilePresortPreventNavModalText", height: 60 },
  { name: "mobilePresortProcessCompleteMessage", labelKey: "mobilePresortProcessCompleteMessage", height: 60 },
] satisfies readonly LanguageField[];

const MobilePresortTextInput = () => (
  <LanguageTextSection
    sectionNumber={8}
    titleKey="mobilePresortScreen"
    defaultsId="mobilePresortDef"
    clearId="mobilePresortClear"
    fields={fields}
    referenceImages={referenceImages}
  />
);

export { MobilePresortTextInput };
