import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";
import linking1 from "../../assets/images/linking-1.png";

const referenceImages = [
  { src: linking1, height: 600 },
];

const fields = [
  { name: "linkingFallbackMessage", fieldNumber: "22-1", labelKey: "linkingFallbackMessage" },
  { name: "linkingBtnText", fieldNumber: "22-2", labelKey: "linkingBtnText" },
] satisfies readonly LanguageField[];

const ProjectLinkingTextInput = () => (
  <LanguageTextSection
    sectionNumber={22}
    titleKey="projectLinkingScreen"
    defaultsId="linkingDef"
    clearId="linkingClear"
    fields={fields}
    referenceImages={referenceImages}
  />
);

export { ProjectLinkingTextInput };
