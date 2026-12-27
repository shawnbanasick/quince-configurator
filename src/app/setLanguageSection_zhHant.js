import { setLanguageSection } from "./setLanguageSection.js";
import { resolveSupportedLanguage } from "./languageRegistry.js";

// Compatibility wrapper for existing imports.
export const setLanguageSection_zhHant = (language = "zh-Hant") => {
  if (typeof language !== "string" || !language.trim() ||
      resolveSupportedLanguage(language) !== "zh-Hant") return;
  return setLanguageSection("zh-Hant");
};
