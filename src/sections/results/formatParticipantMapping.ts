import type { ParticipantAlias } from "./createPqmethodDat";

export interface ParticipantMappingLabels {
  title: string;
  project: string;
  datFile: string;
  total: string;
  participant: string;
  original: string;
  exported: string;
  escapedNote: string;
}

export const DEFAULT_PARTICIPANT_MAPPING_LABELS: ParticipantMappingLabels = {
  title: "PQMethod participant identifier mapping",
  project: "Project",
  datFile: "DAT file",
  total: "Total participants",
  participant: "Participant",
  original: "Original identifier",
  exported: "PQMethod identifier",
  escapedNote: "Backslashes and control characters are shown as escape sequences.",
};

// Keep unusual identifiers readable and prevent embedded line breaks from
// looking like another participant's entry. Ordinary Unicode remains intact.
function printable(value: string): string {
  return value.replace(/[\\\x00-\x1f\x7f-\x9f\u2028\u2029]/g, (character) => {
    if (character === "\\") return "\\\\";
    if (character === "\n") return "\\n";
    if (character === "\r") return "\\r";
    if (character === "\t") return "\\t";
    return "\\u" + character.charCodeAt(0).toString(16).padStart(4, "0");
  });
}

/** Local, human-readable report; includes every row in original export order. */
export function formatParticipantMapping(
  datFilename: string,
  projectName: string,
  aliases: readonly ParticipantAlias[],
  labels: ParticipantMappingLabels = DEFAULT_PARTICIPANT_MAPPING_LABELS,
): string {
  const lines = [
    labels.title,
    "=".repeat(40),
    `${labels.project}: ${printable(projectName)}`,
    `${labels.datFile}: ${printable(datFilename)}`,
    `${labels.total}: ${aliases.length}`,
  ];

  if ([projectName, datFilename, ...aliases.flatMap(({ original, exported }) => [original, exported])]
    .some((value) => value !== printable(value))) {
    lines.push("", labels.escapedNote);
  }

  for (const { row, original, exported } of aliases) {
    lines.push(
      "",
      `${labels.participant} ${row}`,
      `  ${labels.original}: ${printable(original)}`,
      `  ${labels.exported}: ${printable(exported)}`,
    );
  }

  return lines.join("\r\n") + "\r\n";
}
