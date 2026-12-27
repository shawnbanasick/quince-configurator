import { setLanguageSection } from "./setLanguageSection.js";
import { resolveSupportedLanguage } from "./languageRegistry.js";

// Compatibility wrapper for existing imports.
export const setLanguageSection_PT = (language = "pt") => {
  if (typeof language !== "string" || !language.trim() ||
      resolveSupportedLanguage(language) !== "pt") return;
  return setLanguageSection("pt");
};
