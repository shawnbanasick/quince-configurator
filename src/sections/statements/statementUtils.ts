export const getStatementLines = (text: string): string[] =>
  text.split(/\r\n|\r|\n/).filter((line) => line.trim() !== "");

export type SetStatementsData = (
  statements: string,
  count: number,
  imported?: boolean,
) => void;

// Reject characters that XML 1.0 cannot represent, rather than silently
// dropping them during export.
export const assertValidXmlCharacters = (value: string): void => {
  for (const character of value) {
    const code = character.codePointAt(0)!;
    if (
      code !== 0x9 && code !== 0xa && code !== 0xd &&
      !(code >= 0x20 && code <= 0xd7ff) &&
      !(code >= 0xe000 && code <= 0xfffd) &&
      !(code >= 0x10000 && code <= 0x10ffff)
    ) {
      throw new Error("The statements contain an invalid XML character.");
    }
  }
};

export const escapeXml = (value: string): string => {
  assertValidXmlCharacters(value);
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
};
