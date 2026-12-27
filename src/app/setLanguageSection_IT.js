import { setLanguageSection } from "./setLanguageSection.js";
import { resolveSupportedLanguage } from "./languageRegistry.js";

// Compatibility wrapper for existing imports.
export const setLanguageSection_IT = (language = "it") => {
  if (typeof language !== "string" || !language.trim() ||
      resolveSupportedLanguage(language) !== "it") return;
  return setLanguageSection("it");
};
