import { setLanguageSection } from "./setLanguageSection.js";
import { resolveSupportedLanguage } from "./languageRegistry.js";

// Compatibility wrapper for existing imports.
export const setLanguageSection_EN = (language = "en") => {
  if (typeof language !== "string" || !language.trim() ||
      resolveSupportedLanguage(language) !== "en") return;
  return setLanguageSection("en");
};
