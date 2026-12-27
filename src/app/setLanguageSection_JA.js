import { setLanguageSection } from "./setLanguageSection.js";
import { resolveSupportedLanguage } from "./languageRegistry.js";

// Compatibility wrapper for existing imports.
export const setLanguageSection_JA = (language = "ja") => {
  if (typeof language !== "string" || !language.trim() ||
      resolveSupportedLanguage(language) !== "ja") return;
  return setLanguageSection("ja");
};
