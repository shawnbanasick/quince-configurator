import { makeUniqueDisplayNames } from "./participantDisplayNames";
interface ParticipantData {
  randomId?: string | null;
  partId?: string | null;
  urlUsercode?: string | null;
  r2?: string;
  r3?: string;
  r4?: string;
  [key: string]: unknown;
}

type IdentifierField = "randomId" | "partId" | "urlUsercode";

// Legacy format used fixed-width labeled prefixes on flat strings, e.g.
// item.r2 = "Random ID: dade5b1d-293". These lengths strip that prefix.
const LEGACY_PREFIX_LENGTHS: Record<IdentifierField, number> = {
  randomId: 11, // "Random ID: "
  partId: 9, // "Part ID: "
  urlUsercode: 14, // "URL Usercode: "
};

const LEGACY_KEY_MAP: Record<IdentifierField, "r2" | "r3" | "r4"> = {
  randomId: "r2",
  partId: "r3",
  urlUsercode: "r4",
};

const FALLBACK_LABEL = "n/a";

/**
 * Resolves one identifier field for a participant.
 *
 * New format: item.randomId / item.partId / item.urlUsercode are already
 * clean values - but may genuinely be `null` (e.g. a participant who never
 * got a partId or urlUsercode assigned).
 *
 * Legacy format: item.r2 / item.r3 / item.r4 are fixed-prefix strings like
 * "Random ID: dade5b1d-293" that need the label stripped off.
 *
 * Returns null if there's no usable value in either shape, rather than
 * throwing - callers decide how to handle that (fallback label, error log).
 */
const resolveFieldValue = (
  item: ParticipantData,
  field: IdentifierField,
): string | null => {
  if (Object.prototype.hasOwnProperty.call(item, field)) {
    const value = item[field];
    return typeof value === "string" && value.trim() ? value.trim() : null;
  }

  const legacyKey = LEGACY_KEY_MAP[field];
  const legacyValue = item[legacyKey];
  if (typeof legacyValue !== "string") {
    return null;
  }

  const expected = { randomId: "Random ID: ", partId: "Part ID: ", urlUsercode: "URL Usercode: " }[field];
  const labeled = legacyValue.startsWith(expected) ? legacyValue.slice(LEGACY_PREFIX_LENGTHS[field]) :
    legacyValue.startsWith(`(${field}):`) ? legacyValue.slice(field.length+3) : "";
  const sliced = labeled.trim();
  return sliced || null;
};

const extractPartNames = (data: ParticipantData[]): [string[],string[],string[],number[]] => {
  const missing: number[] = [];
  const random = data.map((item,index) => {
    const value = resolveFieldValue(item, "randomId");
    if (value === null) missing.push(index+1);
    return value;
  });
  return [
    makeUniqueDisplayNames(random, () => FALLBACK_LABEL),
    makeUniqueDisplayNames(data.map(item=>resolveFieldValue(item,"partId")), () => FALLBACK_LABEL),
    makeUniqueDisplayNames(data.map(item=>resolveFieldValue(item,"urlUsercode")), () => FALLBACK_LABEL),
    missing,
  ];
};
export { extractPartNames };
