// Only sanitize the external file name, not name.txt or the participant IDs.
// Limit bytes conservatively for common filesystems while preserving Unicode.
function safeSegment(value: string, maxBytes: number): string {
  const cleaned = value.replace(/[<>:"/\\|?*\x00-\x1f\x7f]/g, "_").trim().replace(/[. ]+$/, "");
  const encoder = new TextEncoder();
  let result = "";
  let size = 0;
  for (const character of cleaned) {
    const bytes = encoder.encode(character).length;
    if (size + bytes > maxBytes) break;
    result += character;
    size += bytes;
  }
  return result.replace(/[. ]+$/, "") || "project";
}

export function getKadeZipFilename(projectName: string, timestamp: string): string {
  return `KADE_input_${safeSegment(projectName, 140)}_${safeSegment(timestamp, 60)}.zip`;
}
