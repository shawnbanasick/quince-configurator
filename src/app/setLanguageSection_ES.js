import { setLanguageSection } from "./setLanguageSection.js";
import { resolveSupportedLanguage } from "./languageRegistry.js";

// Compatibility wrapper for existing imports.
export const setLanguageSection_ES = (language = "es") => {
  if (typeof language !== "string" || !language.trim() ||
      resolveSupportedLanguage(language) !== "es") return;
  return setLanguageSection("es");
};
