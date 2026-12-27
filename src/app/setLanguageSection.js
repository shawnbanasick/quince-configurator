import { useStore } from "../GlobalState/useStore.js";
import { normalizeLanguage, resolveSupportedLanguage } from "./languageRegistry.js";
import showSectionDefaults_DE from "../sections/language/textAreaDefaultObject_DE";
import showSectionDefaults_EN from "../sections/language/textareaDefaultObject";
import showSectionDefaults_ES from "../sections/language/textAreaDefaultObject_ES";
import showSectionDefaults_FR from "../sections/language/textAreaDefaultObject_FR";
import showSectionDefaults_IT from "../sections/language/textAreaDefaultObject_IT";
import showSectionDefaults_JA from "../sections/language/textAreaDefaultObject_JA";
import showSectionDefaults_KO from "../sections/language/textAreaDefaultObject_KO";
import showSectionDefaults_NL from "../sections/language/textAreaDefaultObject_NL";
import showSectionDefaults_PT from "../sections/language/textAreaDefaultObject_PT";
import showSectionDefaults_zhHans from "../sections/language/textAreaDefaultObject_zhHans";
import showSectionDefaults_zhHant from "../sections/language/textAreaDefaultObject_zhHant";
const LANGUAGE_LOADERS = {
  "de": showSectionDefaults_DE,
  "en": showSectionDefaults_EN,
  "es": showSectionDefaults_ES,
  "fr": showSectionDefaults_FR,
  "it": showSectionDefaults_IT,
  "ja": showSectionDefaults_JA,
  "ko": showSectionDefaults_KO,
  "nl": showSectionDefaults_NL,
  "pt": showSectionDefaults_PT,
  "zh-Hans": showSectionDefaults_zhHans,
  "zh-Hant": showSectionDefaults_zhHant,
};

// Preserve the factory return value: both synchronous objects and promises
// are supported (the original French loader allowed asynchronous defaults).
export const readSectionDefaults = (language) =>
  LANGUAGE_LOADERS[normalizeLanguage(language)]();

const apply = (defaults) => {
  if (!defaults || typeof defaults !== "object" || Array.isArray(defaults)) {
    throw new TypeError("Invalid language default object");
  }
  useStore.setState(defaults);
};

// Legacy explicit-reset API. MainPage uses the combined automatic updater.
export const setLanguageSection = (language) => {
  const locale = resolveSupportedLanguage(language);
  if (!locale) return;
  const defaults = readSectionDefaults(locale);
  if (defaults && typeof defaults.then === "function") {
    return Promise.resolve(defaults).then(apply);
  }
  apply(defaults);
};
