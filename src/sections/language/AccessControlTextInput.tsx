import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";
import access1 from "../../assets/images/access-1.png";

const referenceImages = [
  { src: access1, height: 600 },
];

const fields = [
  { name: "loginWelcomeText", labelKey: "loginWelcomeText", height: 150 },
  { name: "loginHeaderText", labelKey: "loginHeaderText" },
  { name: "loginPartIdText", labelKey: "loginPartIdText" },
  { name: "accessCodeText", labelKey: "accessCodeText" },
  { name: "accessInputText", labelKey: "accessInputText" },
  { name: "partIdWarning", labelKey: "partIdWarning" },
  { name: "accessCodeWarning", labelKey: "accessCodeWarning" },
  { name: "loginSubmitButtonText", labelKey: "loginSubmitButtonText" },
] satisfies readonly LanguageField[];

const AccessControlTextInput = () => (
  <LanguageTextSection
    sectionNumber={4}
    titleKey="accessControlScreen"
    defaultsId="accessDef"
    clearId="accessClear"
    fields={fields}
    referenceImages={referenceImages}
  />
);

export { AccessControlTextInput };
