import { setLanguageSection } from "./setLanguageSection.js";
import { resolveSupportedLanguage } from "./languageRegistry.js";

// Compatibility wrapper for existing imports.
export const setLanguageSection_KO = (language = "ko") => {
  if (typeof language !== "string" || !language.trim() ||
      resolveSupportedLanguage(language) !== "ko") return;
  return setLanguageSection("ko");
};
