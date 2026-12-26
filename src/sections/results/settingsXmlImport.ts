export const SETTINGS_XML_ORDER = [
  "config.xml", "statements.xml", "map.xml", "language.xml",
] as const;

export type SettingsXmlName = (typeof SETTINGS_XML_ORDER)[number];
export type XmlImportErrorCode =
  | "duplicate" | "read" | "parse" | "apply" | "noSupportedItems"
  | "statementsRequired" | "mapNeedsReload" | "notMarkedLoaded";

export type XmlFileOutcome =
  | { kind: "loaded"; importedCount?: number; ignoredCount?: number }
  | { kind: "error"; code: XmlImportErrorCode; detail?: string }
  | { kind: "cancelled" };

export type XmlFileStatus = XmlFileOutcome | { kind: "pending" };
export type XmlFileStatuses = Partial<Record<SettingsXmlName, XmlFileStatus>>;

export interface ReadableXmlFile {
  name: string;
  text: () => Promise<string>;
}

export interface SettingsXmlAdapter {
  apply: (name: SettingsXmlName, text: string) => XmlFileOutcome;
  isLoaded: (name: SettingsXmlName) => boolean;
  getStatementCount: () => number;
}

export interface BatchSnapshot {
  statuses: XmlFileStatuses;
  unknownNames: string[];
}

export const isBlockingXmlStatus = (status?: XmlFileStatus): boolean =>
  status?.kind === "error" || status?.kind === "cancelled" || status?.kind === "pending";

export function identifySettingsFile(name: string): SettingsXmlName | undefined {
  const lower = name.toLowerCase();
  return SETTINGS_XML_ORDER.find((expected) => expected === lower);
}

/**
 * Read independent files concurrently, then call the existing synchronous
 * store actions in dependency order. Never use a failed/rejected replacement
 * of statements as the basis for applying a new map.
 */
export async function importSettingsXmlBatch(
  files: readonly ReadableXmlFile[],
  adapter: SettingsXmlAdapter,
  previousStatuses: XmlFileStatuses,
  publish: (snapshot: BatchSnapshot) => void,
  isCurrent: () => boolean = () => true
): Promise<void> {
  if (!isCurrent()) return;

  const statuses = { ...previousStatuses };
  const unknownNames: string[] = [];
  const grouped = new Map<SettingsXmlName, ReadableXmlFile[]>();

  for (const file of files) {
    const name = identifySettingsFile(file.name);
    if (!name) {
      unknownNames.push(file.name);
      continue;
    }
    const group = grouped.get(name) ?? [];
    group.push(file);
    grouped.set(name, group);
  }

  const report = () => {
    if (isCurrent()) publish({ statuses: { ...statuses }, unknownNames: [...unknownNames] });
  };

  const readQueue: { name: SettingsXmlName; file: ReadableXmlFile }[] = [];
  for (const name of SETTINGS_XML_ORDER) {
    const group = grouped.get(name);
    if (!group) continue;
    if (group.length > 1) {
      statuses[name] = { kind: "error", code: "duplicate" };
    } else {
      statuses[name] = { kind: "pending" };
      readQueue.push({ name, file: group[0] });
    }
  }
  report();

  const readings = await Promise.allSettled(
    readQueue.map(async ({ file }) => file.text())
  );
  if (!isCurrent()) return;

  // The queue was assembled in the same order as SETTINGS_XML_ORDER,
  // irrespective of the order in the browser's FileList or read completion.
  for (let i = 0; i < readQueue.length; i++) {
    if (!isCurrent()) return;
    const { name } = readQueue[i];
    const read = readings[i];

    if (read.status === "rejected") {
      statuses[name] = { kind: "error", code: "read" };
      report();
      continue;
    }

    if (name === "map.xml" &&
        (isBlockingXmlStatus(statuses["statements.xml"]) || !adapter.isLoaded("statements.xml"))) {
      statuses[name] = { kind: "error", code: "statementsRequired" };
      report();
      continue;
    }

    try {
      const beforeCount = name === "statements.xml" ? adapter.getStatementCount() : undefined;
      const outcome = adapter.apply(name, read.value);
      statuses[name] = outcome.kind === "loaded" && !adapter.isLoaded(name)
        ? { kind: "error", code: "notMarkedLoaded" }
        : outcome;

      // A map loaded with a different statement count must not be used for
      // export. A replacement map in this batch will be validated below.
      if (name === "statements.xml" &&
          outcome.kind === "loaded" &&
          beforeCount !== adapter.getStatementCount() &&
          !grouped.has("map.xml") &&
          adapter.isLoaded("map.xml")) {
        statuses["map.xml"] = { kind: "error", code: "mapNeedsReload" };
      }
    } catch {
      statuses[name] = { kind: "error", code: "apply" };
    }

    report();
  }
}
