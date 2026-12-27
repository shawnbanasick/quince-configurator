import { setLanguageSection } from "./setLanguageSection.js";
import { resolveSupportedLanguage } from "./languageRegistry.js";

// Compatibility wrapper for existing imports.
export const setLanguageSection_zhHans = (language = "zh-Hans") => {
  if (typeof language !== "string" || !language.trim() ||
      resolveSupportedLanguage(language) !== "zh-Hans") return;
  return setLanguageSection("zh-Hans");
};
