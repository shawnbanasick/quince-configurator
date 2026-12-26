// Accept ordinary relative, HTTP(S) and mailto links only. URL parsing handles
// whitespace and mixed-case schemes consistently with browser navigation.
export function safeExportHref(value: string | null): string | undefined {
  if (!value?.trim()) return undefined;
  try {
    const url = new URL(value, "https://example.invalid/");
    return ["http:", "https:", "mailto:"].includes(url.protocol)
      ? value
      : undefined;
  } catch {
    return undefined;
  }
}
