import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";
import mobileAccessScreenshot from "../../assets/images/mobileAccessScreen.jpg";

const fields = [
  { name: "preventMobileTitle", labelKey: "preventMobileTitle", highlight: true },
  { name: "preventMobileMessage", labelKey: "preventMobileMessage", height: 120, highlight: true },
] satisfies readonly LanguageField[];

const referenceImages = [{ src: mobileAccessScreenshot, height: 600 }];

const PreventMobileAccess = () => (
  <LanguageTextSection
    sectionNumber={2}
    titleKey="preventMobileAccess"
    defaultsId="mobilePreventDef"
    clearId="mobilePreventClear"
    fields={fields}
    referenceImages={referenceImages}
    alternateBackground
  />
);

export { PreventMobileAccess };
