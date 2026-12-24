import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";
import presort1 from "../../assets/images/presort-main-1.png";
import presort2 from "../../assets/images/presort-welcome-modal-1.png";
import presort3 from "../../assets/images/presort-nav-disabled.png";
import presort4 from "../../assets/images/presort-complete-1.png";

const referenceImages = [
  { src: presort1, height: 600 },
  { src: presort2, height: 600 },
  { src: presort3, height: 600 },
  { src: presort4, height: 600 },
];

const fields = [
  { name: "logInFirst", labelKey: "logInFirst", fieldNumber: "7-1", height: 40 },
  { name: "titleBarText", labelKey: "titleBarText", fieldNumber: "7-2" },
  { name: "presortAgreement", labelKey: "presortAgreement", fieldNumber: "7-3" },
  { name: "press3", labelKey: "press3", fieldNumber: "7-3b" },
  { name: "presortNeutral", labelKey: "presortNeutral", fieldNumber: "7-4" },
  { name: "press2", labelKey: "press2", fieldNumber: "7-4b" },
  { name: "presortDisagreement", labelKey: "presortDisagreement", fieldNumber: "7-5" },
  { name: "press1", labelKey: "press1", fieldNumber: "7-5b" },
  { name: "presortStatements", labelKey: "presortStatements", fieldNumber: "7-6" },
  { name: "presortOnPageInstructions", labelKey: "presortOnPageInstructions", fieldNumber: "7-7", height: 90 },
  { name: "presortModalHead", labelKey: "presortModalHead", fieldNumber: "7-8" },
  { name: "presortModalText", labelKey: "presortModalText", fieldNumber: "7-9", height: 180 },
  { name: "presortPreventNavModalHead", labelKey: "presortPreventNavModalHead", fieldNumber: "7-10" },
  { name: "presortPreventNavModalText", labelKey: "presortPreventNavModalText", fieldNumber: "7-11", height: 60 },
  { name: "presortFinishedModalHead", labelKey: "presortFinishedModalHead", fieldNumber: "7-12" },
  { name: "presortFinishedModalText", labelKey: "presortFinishedModalText", fieldNumber: "7-13", height: 80 },
  { name: "presortImageSortInstructions", labelKey: "presortImageSortInstructions", labelFallback: "Presort Instructions (for image sorts)", fieldNumber: "7-14", height: 100 },
] satisfies readonly LanguageField[];

const PresortTextInput = () => (
  <LanguageTextSection
    sectionNumber={7}
    titleKey="presortScreen"
    defaultsId="presortDef"
    clearId="presortClear"
    fields={fields}
    alternateBackground
    referenceImages={referenceImages}
  />
);

export { PresortTextInput };
