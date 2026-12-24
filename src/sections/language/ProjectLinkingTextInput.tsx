import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";
import linking1 from "../../assets/images/linking-1.png";

const referenceImages = [
  { src: linking1, height: 600 },
];

const fields = [
  { name: "linkingFallbackMessage", labelKey: "linkingFallbackMessage" },
  { name: "linkingBtnText", labelKey: "linkingBtnText" },
] satisfies readonly LanguageField[];

const ProjectLinkingTextInput = () => (
  <LanguageTextSection
    sectionNumber={20}
    titleKey="projectLinkingScreen"
    defaultsId="linkingDef"
    clearId="linkingClear"
    fields={fields}
    referenceImages={referenceImages}
  />
);

export { ProjectLinkingTextInput };
