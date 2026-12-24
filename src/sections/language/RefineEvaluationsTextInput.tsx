import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";
import thin1 from "../../assets/images/thin-help-modal-1.png";
import thin2 from "../../assets/images/thin-main-2.png";
import thin3 from "../../assets/images/thin-agreement-3.png";
import thin4 from "../../assets/images/thin-disagreement-4.png";
import thin5 from "../../assets/images/thin-disagreement-5.png";
import thin6 from "../../assets/images/thin-finished-6.png";
import thin7 from "../../assets/images/thin-nav-disabled-7.png";

const referenceImages = [
  { src: thin1, height: 600 },
  { src: thin2, height: 600 },
  { src: thin3, height: 600 },
  { src: thin4, height: 600 },
  { src: thin5, height: 600 },
  { src: thin6, height: 600 },
  { src: thin7, height: 600 },
];

const fields = [
  { name: "thinningHelpModalHead", labelKey: "thinningHelpModalHead" },
  { name: "thinningHelpModalText", labelKey: "thinningHelpModalText", height: 80 },
  { name: "thinPageTitle", labelKey: "thinPageTitle" },
  { name: "thinPageSubmitButton", labelKey: "thinPageSubmitButton" },
  { name: "numStatementsToSelect", labelKey: "numStatementsToSelect" },
  { name: "currentlySelectedNumber", labelKey: "currentlySelectedNumber" },
  { name: "initialInstructionPart1", labelKey: "initialInstructionPart1", height: 80 },
  { name: "initialInstructionPart2", labelKey: "initialInstructionPart2", height: 80 },
  { name: "initialInstructionPart3", labelKey: "initialInstructionPart3", height: 60 },
  { name: "initialInstructionPartNeg1", labelKey: "initialInstructionPartNeg1", height: 80 },
  { name: "initialInstructionPartNeg2", labelKey: "initialInstructionPartNeg2", height: 80 },
  { name: "finalInstructions", labelKey: "finalInstructions", height: 80 },
  { name: "thinningPreventNavModalHead", labelKey: "thinningPreventNavModalHead" },
  { name: "thinningPreventNavModalText", labelKey: "thinningPreventNavModalText", height: 150 },
] satisfies readonly LanguageField[];

const RefineEvaluationsTextInput = () => (
  <LanguageTextSection
    sectionNumber={9}
    titleKey="refineEvaluationsScreen"
    defaultsId="refineDef"
    clearId="refineClear"
    fields={fields}
    alternateBackground
    referenceImages={referenceImages}
  />
);

export { RefineEvaluationsTextInput };
