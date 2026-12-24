import { decodeHtmlPlaceholders } from "../utils/decodeHTML";
import { stripHtmlDivs } from "./stripHtmlDivs";

export const parseStatementsXml = (xmlText: string): string[] => {
  const document = new DOMParser().parseFromString(xmlText, "application/xml");
  const root = document.documentElement;
  if (
    !root ||
    document.getElementsByTagNameNS("*", "parsererror").length > 0 ||
    document.doctype ||
    root.localName !== "statements" ||
    root.namespaceURI
  ) {
    throw new Error("Invalid statements XML file.");
  }

  const elements = Array.from(root.children).filter(
    (element) => element.tagName === "statement" && !element.namespaceURI,
  );
  if (!elements.length) throw new Error("No statements found.");

  const statements = elements.map((element) => {
    // Existing exports use text placeholders, not nested XML elements.
    // Reject unexpected nested XML rather than silently dropping formatting.
    if (element.children.length) {
      throw new Error("Unsupported nested XML inside a statement.");
    }
    const value = element.textContent ?? "";
    // Remove historical doubled wrappers before decoding; a standard XML
    // parser already decoded entities, so do not call decodeHTML again.
    const withoutLegacyWrappers = value.replace(/{{{div}}}{{{div}}}|{{{\/div}}}{{{\/div}}}/gi, "");
    const decoded = stripHtmlDivs(decodeHtmlPlaceholders(withoutLegacyWrappers));
    const normalized = decoded.replace(/\r\n|\r|\n/g, " ");
    if (!normalized.trim()) throw new Error("The XML contains an empty statement.");
    return normalized;
  });
  return statements;
};
