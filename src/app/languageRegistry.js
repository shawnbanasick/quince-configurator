// One registry for GUI language names, i18next and research defaults.
export const LANGUAGES = Object.freeze({
  de: "Deutsch",
  en: "English",
  es: "Español",
  fr: "Français",
  it: "Italiano",
  ja: "日本語",
  ko: "한국어",
  nl: "Nederlands",
  pt: "Português",
  "zh-Hans": "简体中文",
  "zh-Hant": "繁體中文",
});

export const SUPPORTED_LANGUAGES = Object.freeze(Object.keys(LANGUAGES));
export const DEFAULT_LANGUAGE = "en";

/** Normalize browser, i18next and legacy Quince locale codes. */
export function resolveSupportedLanguage(language) {
  if (typeof language !== "string") return undefined;
  const code = language.trim().replace(/_/g, "-").toLowerCase();
  if (["zhhant", "zhcht", "zh-cht"].includes(code)) return "zh-Hant";
  if (["zhhans", "zhchs", "zh-chs"].includes(code)) return "zh-Hans";
  const parts = code.split("-");
  if (parts[0] === "zh") {
    // Explicit script takes precedence over region.
    if (parts.includes("hant")) return "zh-Hant";
    if (parts.includes("hans")) return "zh-Hans";
    return parts.some((p) => ["tw", "hk", "mo"].includes(p))
      ? "zh-Hant"
      : "zh-Hans";
  }
  return SUPPORTED_LANGUAGES.includes(parts[0]) ? parts[0] : undefined;
}

export function normalizeLanguage(language) {
  return resolveSupportedLanguage(language) ?? DEFAULT_LANGUAGE;
}

// Keep an unsupported detected value for i18next to reject; this lets the
// detector consider the user's next preferred browser language.
export function normalizeDetectedLanguage(language) {
  return resolveSupportedLanguage(language) ?? language;
}

export default LANGUAGES;
