import { generateStaContent } from "./generateStaContent";
export function formatRawStatements(currentStatements: unknown, expected?: unknown): string[] {
  if (typeof currentStatements !== "string") throw new Error("Missing statements");
  const lines=currentStatements.split(/\r\n|\r|\n/);
  if(lines[lines.length-1]==="") lines.pop();
  generateStaContent(currentStatements,expected??lines.length);
  return lines;
}
