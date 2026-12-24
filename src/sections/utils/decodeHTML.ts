// The legacy helper handles raw encoded XML text for existing callers.
// Keep XML entity decoding separate from placeholder decoding: DOMParser
// has already decoded standard XML entities in parsed text nodes.
export const decodeHtmlPlaceholders = (value: string): string =>
  value.replace(/{{{/g, "<").replace(/}}}/g, ">");

export const decodeHTML = (
  value: unknown,
  placeholderFlag = false,
): string => {
  const decoded = decodeHtmlPlaceholders(String(value))
    .replace(/&apos;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&amp;/gi, "&");

  return placeholderFlag ? decoded : `<div>${decoded}</div>`;
};
