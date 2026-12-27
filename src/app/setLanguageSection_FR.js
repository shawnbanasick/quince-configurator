import { setLanguageSection } from "./setLanguageSection.js";
import { resolveSupportedLanguage } from "./languageRegistry.js";

// Compatibility wrapper for existing imports.
export const setLanguageSection_FR = (language = "fr") => {
  if (typeof language !== "string" || !language.trim() ||
      resolveSupportedLanguage(language) !== "fr") return;
  return setLanguageSection("fr");
};
