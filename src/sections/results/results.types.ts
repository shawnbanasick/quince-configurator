import type { extractPartNames } from "./extractPartNames";
import type { SettingsXmlName } from "./settingsXmlImport";

export type ParticipantIdentifier = "randomId" | "partId" | "urlUsercode";
export type OutputFormat = "kadeZip" | "pqMethod";

// Use the existing importer contract rather than inventing a result-row schema.
export type ResultsData = NonNullable<Parameters<typeof extractPartNames>[0]>;

export interface ResultsStoreState {
  cleanedResults: ResultsData;
  isConfigXmlLoaded: boolean;
  isStatementsXmlLoaded: boolean;
  isMapXmlLoaded: boolean;
  isLanguageXmlLoaded: boolean;
}

export interface Option<T extends string> {
  value: T;
  label: string;
  description?: string;
}

export interface SettingsFile {
  name: SettingsXmlName;
  loaded: boolean;
}
