// Keep the legacy KADE Q-sort XML HTML placeholder protocol.
// XML 1.0 allows tab/LF/CR, BMP characters except surrogate/noncharacters,
// and supplementary Unicode code points.
const invalidXmlCharacters = /[^\u0009\u000A\u000D\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu;

export function assertXmlText(value: string): string {
  // Avoid stateful global RegExp.test behavior by using search().
  if (value.search(invalidXmlCharacters) !== -1) {
    throw new TypeError("Text contains invalid XML 1.0 characters.");
  }
  return value;
}

// For metadata: normal XML entities, not KADE's language-item placeholders.
// Character references preserve CR, tabs and linefeeds even in attributes.
export function escapeXmlText(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\r/g, "&#13;")
    .replace(/\n/g, "&#10;")
    .replace(/\t/g, "&#9;");
}

// Keep the old generic helper's forgiving null/invalid-character behavior
// for other callers. The language exporter validates first, avoiding loss.
const encodeHTML = (value: unknown): string =>
  String(value ?? "")
    .replace(invalidXmlCharacters, "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
    .replace(/</g, "{{{")
    .replace(/>/g, "}}}");

export default encodeHTML;
