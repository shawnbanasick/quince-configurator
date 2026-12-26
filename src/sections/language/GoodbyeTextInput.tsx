import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";
import submit3 from "../../assets/images/goodbyeMessage.png";

const referenceImages = [{ src: submit3, height: 600 }];
const fields = [
  {
    name: "goodbyeMessage",
    fieldNumber: "19-1",
    labelKey: "goodbyeMessage",
    labelFallback: "Goodbye Message",
    height: 100,
  },
] satisfies readonly LanguageField[];

const GoodbyeTextInput = () => (
  <LanguageTextSection
    sectionNumber={19}
    titleKey="goodbyeScreen"
    titleFallback="Goodbye"
    defaultsId="goodbyeDef"
    clearId="goodbyeClear"
    fields={fields}
    referenceImages={referenceImages}
  />
);

export { GoodbyeTextInput };
