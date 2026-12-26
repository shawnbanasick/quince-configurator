import React from "react";
import { decodeHTML } from "../utils/decodeHTML.ts";
import { safeExportHref } from "./safeExportHref";

const FORMATTING_TAGS = new Set([
  "a", "b", "strong", "i", "em", "u", "s", "del", "small", "sub", "sup",
  "br", "p", "div", "span", "ul", "ol", "li", "code", "pre", "blockquote",
]);
const DROP_CONTENT = new Set([
  "script", "style", "iframe", "object", "embed", "template", "noscript", "form",
]);

function renderNode(node: Node, key: number): React.ReactNode {
  if (node.nodeType === 3) return node.textContent;
  if (node.nodeType !== 1) return null;
  const element = node as Element;
  if (element.namespaceURI !== "http://www.w3.org/1999/xhtml") return null;

  const tag = element.localName.toLowerCase();
  if (DROP_CONTENT.has(tag)) return null;
  if (tag === "br") return <br key={key} />;

  const children = Array.from(element.childNodes, renderNode);
  if (!FORMATTING_TAGS.has(tag)) {
    return <React.Fragment key={key}>{children}</React.Fragment>;
  }

  // Construct new React elements instead of reusing attributes or raw HTML.
  // Only a validated href is retained; all event handlers, styles, and URLs
  // on other elements are discarded.
  const href = tag === "a" ? safeExportHref(element.getAttribute("href")) : undefined;
  const openInNewTab = href && element.getAttribute("target") === "_blank";
  const props = tag === "a"
    ? { key, href, ...(openInNewTab ? { target: "_blank", rel: "noopener noreferrer" } : {}) }
    : { key };
  return React.createElement(tag, props, children);
}

export const SafeExportSubtitle = ({ text }: { text: string }): React.ReactElement => {
  if (typeof document === "undefined") return <>{text}</>;
  const decoded = decodeHTML(text);

  // Template content is inert and is never inserted into the live DOM.
  const template = document.createElement("template");
  template.innerHTML = decoded;
  return <>{Array.from(template.content.childNodes, renderNode)}</>;
};
