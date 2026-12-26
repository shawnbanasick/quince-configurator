import JSZip from "jszip";
import { prepareKadeZip } from "./prepareKadeZip";
import type { KadeZipInput, KadeZipPrepared } from "./prepareKadeZip";

// KADE's sortData.csv is a conventional comma-separated CSV, distinct
// from the record-separator-delimited Baserow results upload.
function escapeCsvField(value: string): string {
  return /[",\r\n\uFEFF]/.test(value) || value !== value.trim()
    ? '"' + value.replace(/"/g, '""') + '"'
    : value;
}

/** Move all postsort fields to the end of the populated portion of the row.
 * Keep the ID, other fields, comments, and interior blanks in original order.
 * Trailing empty columns are padding, not part of the comment block.
 */
export function movePostsortCommentsToEnd(values: readonly string[]): string[] {
  if (!values.length) return [];
  const ordinary = [values[0]];
  const comments: string[] = [];
  // Ignore fixed-width padding until we have rearranged the actual fields.
  let end = values.length;
  while (end > 1 && values[end - 1] === "") end--;
  for (let index = 1; index < end; index++) {
    const value = values[index];
    if (value.startsWith("column")) {
      comments.push(value);
    } else {
      ordinary.push(value);
    }
  }
  const result = [...ordinary, ...comments];
  // Retain the original width and pad after the final comment.
  while (result.length < values.length) result.push("");
  return result;
}

/** Preserve the fixed CSV header, CRLF, Unicode, and original field values. */
export function serializeKadeCsv(fields: string[], data: Record<string, string>[]): string {
  const lines = [
    fields.map(escapeCsvField).join(","),
    ...data.map((row) => {
      const values = fields.map((field) =>
        Object.prototype.hasOwnProperty.call(row, field) ? row[field] : "",
      );
      return movePostsortCommentsToEnd(values).map(escapeCsvField).join(",");
    }),
  ];
  // The supplied KADE sample has neither a BOM nor a final line ending.
  return lines.join("\r\n");
}

export function prepareKadeArchive(input: KadeZipInput): KadeZipPrepared {
  return prepareKadeZip(input, serializeKadeCsv);
}

export async function generateKadeArchive(prepared: KadeZipPrepared): Promise<Blob> {
  const zip = new JSZip();
  for (const [filename, content] of Object.entries(prepared.files)) zip.file(filename, content);
  return zip.generateAsync({ type: "blob", compression: "DEFLATE" });
}
