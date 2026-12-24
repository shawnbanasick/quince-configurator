import { decodeHtmlPlaceholders } from "../utils/decodeHTML";

export type LanguageXmlErrorCode =
  | "invalidXml"
  | "invalidRoot"
  | "noItems"
  | "missingId"
  | "duplicateId"
  | "invalidItem";

export class LanguageXmlError extends Error {
  constructor(public readonly code: LanguageXmlErrorCode, public readonly itemId?: string) {
    super(itemId ? code + ": " + itemId : code);
    this.name = "LanguageXmlError";
  }
}

/**
 * Parse the complete document before touching the store.
 * DOMParser decodes standard XML entities; only KADE's HTML placeholders
 * need further decoding. Empty translations are intentional and preserved.
 */
export const parseLanguageXml = (data: string): Record<string, string> => {
  const xml = new DOMParser().parseFromString(data, "application/xml");

  if (xml.doctype || xml.getElementsByTagNameNS("*", "parsererror").length > 0) {
    throw new LanguageXmlError("invalidXml");
  }

  const root = xml.documentElement;
  if (!root || root.tagName !== "language" || root.namespaceURI !== null) {
    throw new LanguageXmlError("invalidRoot");
  }

  // The schema uses direct <item> children and optional <info> metadata.
  const items = Array.from(root.children).filter(
    (element) => element.tagName === "item" && element.namespaceURI === null,
  );
  if (root.getElementsByTagName("item").length !== items.length) {
    throw new LanguageXmlError("invalidItem");
  }
  if (items.length === 0) throw new LanguageXmlError("noItems");

  const entries: Record<string, string> = Object.create(null);

  for (const item of items) {
    const id = item.getAttribute("id")?.trim();
    if (!id) throw new LanguageXmlError("missingId");

    if (Object.prototype.hasOwnProperty.call(entries, id)) {
      throw new LanguageXmlError("duplicateId", id);
    }

    // Rich text must use XML-escaped text, CDATA or KADE's {{{ }}} notation.
    if (item.children.length > 0) {
      throw new LanguageXmlError("invalidItem", id);
    }

    entries[id] = decodeHtmlPlaceholders(item.textContent ?? "");
  }

  return entries;
};
