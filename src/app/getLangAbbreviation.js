import { LANGUAGES, normalizeLanguage } from "./languageRegistry.js";

const getLangAbbreviation = (language) => LANGUAGES[normalizeLanguage(language)];

export default getLangAbbreviation;
