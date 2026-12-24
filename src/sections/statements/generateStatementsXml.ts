import encodeHTML from "../utils/encodeHTML";
import { useStore } from "../../globalState/useStore.js";
import { assertValidXmlCharacters, escapeXml, getStatementLines } from "./statementUtils";

export interface StatementsXmlMetadata {
  studyTitle?: string | null;
  xmlFileVersion: string | number;
  xmlIterationDate?: string | null;
}

const getCurrentTimestamp = (now: Date): string =>
  `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}@${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;

export const buildStatementsXml = (
  statements: string,
  metadata: StatementsXmlMetadata,
  now = new Date(),
): string => {
  const lines = getStatementLines(statements);
  if (!lines.length) throw new Error("No statements to export.");
  if (metadata.xmlFileVersion == null || String(metadata.xmlFileVersion).trim() === "") {
    throw new Error("Missing XML file version.");
  }

  const version = escapeXml(String(metadata.xmlFileVersion));
  const iterationDate = escapeXml(metadata.xmlIterationDate ?? "");
  const studyTitle = escapeXml(metadata.studyTitle ?? "my Q study");
  const creationDate = escapeXml(getCurrentTimestamp(now));
  const entries = lines.map((line, index) => {
    assertValidXmlCharacters(line);
    // The legacy file format cannot distinguish literal triple braces from
    // encoded angle brackets; do not silently change such statements.
    if (line.includes("{{{") || line.includes("}}}")) {
      throw new Error("A statement contains reserved XML placeholder characters.");
    }
    return `    <statement id="${index + 1}">${encodeHTML(line)}</statement>`;
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '',
    `<statements version="${version}" htmlParse="false">`,
    '    <!-- 0. FILE INFORMATION -->',
    `    <info order="0-1" id="statementsFileVersion">${version}</info>`,
    `    <info order="0-2" id="iterationDate">${iterationDate}</info>`,
    `    <info order="0-3" id="studyTitle">${studyTitle}</info>`,
    `    <info order="0-4" id="creationDate">${creationDate}</info>`,
    '',
    '    <!-- 1. STATEMENTS -->',
    ...entries,
    '</statements>',
    '',
  ].join("\n");
};

// Keep the original one-argument API for other existing callers.
export const generateStatementsXml = (
  statements: string,
  metadata: StatementsXmlMetadata = useStore.getState(),
): string => buildStatementsXml(statements, metadata);
