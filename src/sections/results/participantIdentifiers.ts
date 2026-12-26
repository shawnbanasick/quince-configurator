import type { ParticipantIdentifier } from "./results.types";

export interface ParticipantValidation {
  names: string[];
  missingCount: number;
  duplicateCount: number;
  invalidShape: boolean;
}

export function getParticipantNames(
  extracted: unknown,
  selected: ParticipantIdentifier,
  expectedCount: number
): ParticipantValidation {
  const index = { randomId: 0, partId: 1, urlUsercode: 2 }[selected];
  const candidate: unknown = Array.isArray(extracted) ? extracted[index] : undefined;

  // Do not coerce, reorder, filter or substitute IDs: row alignment matters.
  if (
    !Array.isArray(candidate) ||
    candidate.length !== expectedCount ||
    Array.from(candidate).some((name: unknown) => typeof name !== "string")
  ) {
    return { names: [], missingCount: 0, duplicateCount: 0, invalidShape: true };
  }

  const names: string[] = candidate;
  let missingCount = 0;
  let duplicateCount = 0;
  const seen = new Set<string>();
  for (const name of names) {
    const trimmed = name.trim();
    if (!trimmed) {
      missingCount++;
      continue;
    }
    if (seen.has(trimmed)) duplicateCount++;
    seen.add(trimmed);
  }
  return { names, missingCount, duplicateCount, invalidShape: false };
}

export function countImportErrors(extracted: unknown): number {
  if (!Array.isArray(extracted)) return 0;
  const errors: unknown = extracted[3];
  return Array.isArray(errors) ? errors.length : 0;
}
