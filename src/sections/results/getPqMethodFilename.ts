export type PqMethodExtension = "STA" | "DAT";
export const PQMETHOD_MAX_BASENAME_LENGTH = 8;

const RESERVED_BASENAMES = /^(?:CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])$/i;

// Deterministic fallback for titles without usable ASCII letters or digits.
// The same project title yields the same base for STA and DAT exports.
function fallbackBase(title: string): string {
  let hash = 2166136261;
  for (const character of title) {
    hash ^= character.codePointAt(0) ?? 0;
    hash = Math.imul(hash, 16777619);
  }
  return "Q" + (hash >>> 0).toString(36).toUpperCase().padStart(7, "0");
}

/**
 * Generate a DOS-style ASCII basename of at most eight characters.
 * Preserve the case of ordinary ASCII titles and never truncate the extension.
 */
export function getPqMethodFileBase(projectName: string): string {
  if (typeof projectName !== "string" || !projectName.trim()) {
    throw new Error("A project name is required");
  }

  const title = projectName.trim();
  const normalized = title.normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
  const sanitized = normalized
    .replace(/[^A-Za-z0-9_-]+/g, "_")
    .replace(/^[_-]+|[_-]+$/g, "");

  let base = (sanitized || fallbackBase(title))
    .slice(0, PQMETHOD_MAX_BASENAME_LENGTH)
    .replace(/[_-]+$/g, "");

  if (RESERVED_BASENAMES.test(base)) {
    base = ("Q_" + base).slice(0, PQMETHOD_MAX_BASENAME_LENGTH);
  }

  return base || fallbackBase(title);
}

export function getPqMethodFilename(
  projectName: string,
  extension: PqMethodExtension,
): string {
  if (extension !== "STA" && extension !== "DAT") {
    throw new Error("Unsupported PQMethod extension");
  }
  return `${getPqMethodFileBase(projectName)}.${extension}`;
}
