import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";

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
  />
);

export { GoodbyeTextInput };
