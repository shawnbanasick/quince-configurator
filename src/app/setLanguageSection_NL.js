import { setLanguageSection } from "./setLanguageSection.js";
import { resolveSupportedLanguage } from "./languageRegistry.js";

// Compatibility wrapper for existing imports.
export const setLanguageSection_NL = (language = "nl") => {
  if (typeof language !== "string" || !language.trim() ||
      resolveSupportedLanguage(language) !== "nl") return;
  return setLanguageSection("nl");
};
