import { useStore } from "../GlobalState/useStore.js";
import { resolveSupportedLanguage } from "./languageRegistry.js";
import { getColumnDefaults } from "./columnScales.js";

// Legacy API: explicitly applying research column defaults remains a reset.
// MainPage uses applyResearchLanguage to replace section and column defaults together.
export const setLanguageDefaults = (language) => {
  const locale = resolveSupportedLanguage(language);
  if (!locale) return;
  useStore.setState(getColumnDefaults(locale));
};
