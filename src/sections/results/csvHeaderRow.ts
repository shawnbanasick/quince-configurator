// Preserve the exact original KADE/Baserow header order.
export function csvHeaderRow(): string[] {
  return ["id", ...Array.from({ length: 150 }, (_, index) => `r${index + 1}`)];
}
