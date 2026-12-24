// Preserve the response encodings used by the existing survey/export pipeline.
export const REQUIRED_MISSING = "no-*?*-response";
export const OPTIONAL_MISSING = "no response";
export const RESULTS_KEY = "resultsSurvey";

export const isEnabled = (value) => value === true || value === "true";

export const missingResponse = (required) =>
  isEnabled(required) ? REQUIRED_MISSING : OPTIONAL_MISSING;

export function splitOptions(value, { keepEmpty = false } = {}) {
  if (typeof value !== "string") return [];
  const entries = value.split(";;;").map((item) => item.trim());
  return keepEmpty ? entries : entries.filter((item) => item.length > 0);
}

// Include question identity and only the configuration that changes the
// meaning of a response. Changing a title or note should not clear answers.
export function questionKey(opts, ...configuration) {
  return JSON.stringify([opts.id, opts.itemNum, ...configuration]);
}

export function configuredMaxLength(opts) {
  if (!isEnabled(opts.limited)) return undefined;
  const raw = opts.limitLength;
  if (
    (typeof raw !== "number" && typeof raw !== "string") ||
    String(raw).trim() === ""
  ) return undefined;
  const length = Number(raw);
  return Number.isSafeInteger(length) && length >= 0 ? length : undefined;
}

export function normalizeTextInput(value, opts, multiline = false) {
  let text = String(value ?? "");
  // Match the existing single-line numeric-only behavior.
  if (!multiline && isEnabled(opts.restricted)) text = text.replace(/\D/g, "");
  const maxLength = configuredMaxLength(opts);
  if (maxLength !== undefined) text = text.slice(0, maxLength);
  return text;
}

export const hasText = (value) => typeof value === "string" && value.trim().length > 0;

export const textResponse = (value, required) =>
  hasText(value) ? value : missingResponse(required);

// Checkbox codes retain document order, regardless of click order.
export function updateChoiceSelection(selected, code, checked, multiple) {
  if (!multiple) return checked ? [code] : selected;
  return checked
    ? [...new Set([...selected, code])].sort((a, b) => a - b)
    : selected.filter((value) => value !== code);
}

// Keep 1-based comma-separated codes and the existing "-Other text" suffix.
// Other remains an ordinary valid selection even when its text is empty.
export function choiceResponse(codes, required, otherCode, otherText = "") {
  if (codes.length === 0) return missingResponse(required);
  const selected = codes.join(",");
  if (otherCode != null && codes.includes(otherCode)) {
    return `${selected}-${otherText.trim() || "no input"}`;
  }
  return selected;
}

export const isRatingComplete = (ratings, ratingCount) =>
  ratings.length > 0 &&
  ratings.every((value) =>
    Number.isInteger(value) && value >= 1 && value <= ratingCount
  );

export function ratingResponse(ratings, required, ratingCount) {
  // Deliberately retain the existing all-rows-or-missing export format.
  return isRatingComplete(ratings, ratingCount)
    ? ratings.join(",")
    : missingResponse(required);
}

export function writeSurveyResponse(storage, itemNum, response) {
  if (
    (typeof itemNum !== "string" && typeof itemNum !== "number") ||
    String(itemNum).trim() === "" ||
    (typeof itemNum === "number" && !Number.isFinite(itemNum))
  ) {
    throw new Error("Missing survey item number.");
  }
  const raw = storage.getItem(RESULTS_KEY);
  const results = raw === null ? {} : JSON.parse(raw);
  if (results === null || typeof results !== "object" || Array.isArray(results)) {
    throw new Error("Invalid stored survey results.");
  }
  // Do not silently replace malformed storage. The caller reports the error.
  results[`itemNum${itemNum}`] = response;
  storage.setItem(RESULTS_KEY, JSON.stringify(results));
}
