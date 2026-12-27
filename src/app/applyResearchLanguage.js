import { useStore } from "../GlobalState/useStore.js";
import { normalizeLanguage } from "./languageRegistry.js";
import { getColumnDefaults } from "./columnScales.js";
import { readSectionDefaults } from "./setLanguageSection.js";

let requestVersion = 0;

async function readDefaults(language) {
  const defaults = await readSectionDefaults(language);
  if (!defaults || typeof defaults !== "object" || Array.isArray(defaults)) {
    throw new TypeError(`Invalid language defaults: ${language}`);
  }
  return defaults;
}

/**
 * Automatically replace all research-language text and column labels with
 * the selected language's defaults, including previously customized values.
 * English supplies fallback values for missing localized keys.
 * One Zustand update preserves unrelated store fields. The request guard
 * prevents a stale or unmounted asynchronous load from overwriting the latest selection.
 */
export async function applyResearchLanguage(
  language,
  { isCurrent = () => true } = {},
) {
  const request = ++requestVersion;
  const locale = normalizeLanguage(language);
  const english = await readDefaults("en");
  const section = locale === "en" ? english : await readDefaults(locale);
  if (request !== requestVersion || !isCurrent()) return false;

  useStore.setState({
    ...english,
    ...section,
    ...getColumnDefaults(locale),
  });
  return true;
}
