// Split the metadata delimiter, not arbitrary hyphens in a project title.
export function extractProjectName(value: unknown): string {
  if (typeof value !== "string") return "";
  const colonIndex = value.indexOf(":");
  const content = colonIndex < 0 ? value : value.slice(colonIndex + 1);
  return content.split(" - ")[0].trim();
}

export function extractProjectNameFromResults(data: unknown): string {
  if (!Array.isArray(data) || !data.length) return "";
  const first: unknown = data[0];
  if (typeof first !== "object" || first === null || !("r1" in first)) return "";
  return extractProjectName(first.r1);
}
