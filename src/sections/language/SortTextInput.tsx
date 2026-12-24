import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";
import sort1 from "../../assets/images/sort-1.png";
import sort2 from "../../assets/images/sort-2.png";
import sort3 from "../../assets/images/sort-3.png";

const referenceImages = [
  { src: sort1, height: 600 },
  { src: sort2, height: 600 },
  { src: sort3, height: 600 },
];

const fields = [
  { name: "sortHelpModalHead", labelKey: "sortHelpModalHead" },
  { name: "sortHelpModalText", labelKey: "sortHelpModalText", height: 150 },
  { name: "sortAgreement", labelKey: "sortAgreement" },
  { name: "sortDisagreement", labelKey: "sortDisagreement" },
  { name: "condOfInst", labelKey: "condOfInst", height: 60, highlight: true },
  { name: "sortOverloadedColumnModalHead", labelKey: "sortOverloadedColumnModalHead" },
  { name: "sortOverloadedColumnModalText", labelKey: "sortOverloadedColumnModalText", height: 150 },
] satisfies readonly LanguageField[];

const SortTextInput = () => (
  <LanguageTextSection
    sectionNumber={11}
    titleKey="sortScreen"
    defaultsId="sortDef"
    clearId="sortClear"
    fields={fields}
    alternateBackground
    referenceImages={referenceImages}
  />
);

export { SortTextInput };
