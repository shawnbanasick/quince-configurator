import { setLanguageSection } from "./setLanguageSection.js";
import { resolveSupportedLanguage } from "./languageRegistry.js";

// Compatibility wrapper for existing imports.
export const setLanguageSection_DE = (language = "de") => {
  if (typeof language !== "string" || !language.trim() ||
      resolveSupportedLanguage(language) !== "de") return;
  return setLanguageSection("de");
};
