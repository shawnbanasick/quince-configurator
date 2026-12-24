// Preserve the legacy Q-sort XML placeholder protocol.
const encodeHTML = (value: unknown): string =>
  String(value ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
    .replace(/</g, "{{{")
    .replace(/>/g, "}}}");

export default encodeHTML;
