import { KadeZipError } from "./kadeZipErrors";

export type ParticipantIdentifier = "randomId" | "partId" | "urlUsercode";
export interface KadeParticipantAlias {
  row: number;
  original: string;
  exported: string;
}
export interface KadeSortsDetails {
  content: string;
  aliases: KadeParticipantAlias[];
  aliasesChanged: number;
  scores: number[][];
}

function identifierKey(value: string): string {
  return value.trim().toLowerCase();
}

export function createSortsTextDetails(data: unknown, participantIdent: unknown): KadeSortsDetails {
  if (!Array.isArray(data) || !data.length) throw new KadeZipError("noResults");
  if (participantIdent !== "randomId" && participantIdent !== "partId" && participantIdent !== "urlUsercode") {
    throw new KadeZipError("identifier");
  }

  const rows = Array.from(data, (item: unknown, index) => {
    const row = index + 1;
    if (typeof item !== "object" || item === null || Array.isArray(item)) {
      throw new KadeZipError("sort", { row });
    }
    const record = item as Record<string, unknown>;
    const name = record[participantIdent];
    // sorts.txt is a comma-separated, one-record-per-line format. Do not
    // guess how KADE handles quoting, missing names, or embedded newlines.
    if (typeof name !== "string" || !name.trim() || /[,\x00-\x1F\x7F-\x9F\u2028\u2029]/.test(name)) {
      throw new KadeZipError("identifier", { row });
    }
    const scores = Array.isArray(record.sort) ? Array.from(record.sort) : [];
    if (!scores.length || scores.some((score) => !Number.isSafeInteger(score))) {
      throw new KadeZipError("sort", { row });
    }
    return { name, scores: scores as number[] };
  });

  // Reserve existing names before assigning suffixes, including names that
  // occur later in the input; keep every Q-sort in original response order.
  const reserved = new Set(rows.map(({ name }) => identifierKey(name)));
  const used = new Set<string>();
  const nextSuffix = new Map<string, number>();
  const aliases = rows.map(({ name }, index) => {
    const key = identifierKey(name);
    let exported = name;
    if (used.has(key)) {
      let suffix = nextSuffix.get(key) ?? 1;
      do {
        exported = `${name.trim()}_${suffix++}`;
      } while (reserved.has(identifierKey(exported)) || used.has(identifierKey(exported)));
      nextSuffix.set(key, suffix);
    }
    used.add(identifierKey(exported));
    return { row: index + 1, original: name, exported };
  });
  return {
    // Preserve original field separator, integer list, and LF at the end.
    content: rows.map(({ scores }, index) => `${aliases[index].exported}, ${scores.join(",")}\n`).join(""),
    aliases,
    aliasesChanged: aliases.filter(({ original, exported }) => original !== exported).length,
    scores: rows.map(({ scores }) => scores),
  };
}

// Retain the original named helper and its string-returning API.
export function createSortsText(data: unknown = [], participantIdent: string = ""): string {
  return createSortsTextDetails(data, participantIdent).content;
}
