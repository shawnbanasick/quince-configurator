import type { KadeParticipantAlias } from "./createSortsText";

export interface KadeMappingLabels {
  title: string;
  project: string;
  archive: string;
  total: string;
  participant: string;
  original: string;
  exported: string;
}

export function formatKadeIdentifierMapping(
  projectName: string,
  filename: string,
  aliases: readonly KadeParticipantAlias[],
  labels: KadeMappingLabels,
): string {
  return [
    labels.title,
    "=".repeat(40),
    `${labels.project}: ${projectName}`,
    `${labels.archive}: ${filename}`,
    `${labels.total}: ${aliases.length}`,
    ...aliases.flatMap(({ row, original, exported }) => [
      "",
      `${labels.participant} ${row}`,
      `  ${labels.original}: ${original}`,
      `  ${labels.exported}: ${exported}`,
    ]),
    "",
  ].join("\r\n");
}
