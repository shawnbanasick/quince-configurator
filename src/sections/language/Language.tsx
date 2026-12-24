import { LanguageHeader } from "./LanguageHeader";
import { LanguageConfigSections } from "./LanguageConfigSections";
import { LanguageConfigEssential } from "./LanguageConfigEssential";
import { useStore } from "../../globalState/useStore";

const Language = () => {
  const isDisplayAllMode = useStore(
    (state: { langDisplayAllMode: boolean }) => state.langDisplayAllMode,
  );

  return (
    <>
      <LanguageHeader />
      {isDisplayAllMode ? <LanguageConfigSections /> : <LanguageConfigEssential />}
    </>
  );
};

export { Language };
