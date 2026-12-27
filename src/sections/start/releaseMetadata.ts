// Add new releases at the beginning of this list (newest first).
export type ChangeType = "feature" | "fix" | "improvement" | "breaking";

interface ReleaseChange {
  readonly type: ChangeType;
  readonly descriptionKey: string;
}

interface Release {
  readonly version: string;
  readonly date: string; // YYYY-MM-DD
  readonly changes: readonly ReleaseChange[];
}

export const VERSION_HISTORY: readonly Release[] = [
  {
    version: "1.0.13",
    date: "2026-12-29",
    changes: [
      { type: "fix", descriptionKey: "version1013a" },
      { type: "improvement", descriptionKey: "version1013b" },
      { type: "improvement", descriptionKey: "version1013c" },
      { type: "improvement", descriptionKey: "version1013d" },
      { type: "fix", descriptionKey: "version1013e" },
    ],
  },
  {
    version: "1.0.12",
    date: "2026-10-18",
    changes: [{ type: "improvement", descriptionKey: "version1012a" }],
  },
  {
    version: "1.0.11",
    date: "2026-10-03",
    changes: [
      { type: "improvement", descriptionKey: "version1011a" },
      { type: "fix", descriptionKey: "version1011b" },
    ],
  },
  {
    version: "1.0.10",
    date: "2026-08-15",
    changes: [
      { type: "fix", descriptionKey: "version1010a" },
      { type: "fix", descriptionKey: "version1010b" },
    ],
  },
  {
    version: "1.0.9",
    date: "2026-08-15",
    changes: [
      { type: "fix", descriptionKey: "version109a" },
      { type: "fix", descriptionKey: "version109b" },
      { type: "fix", descriptionKey: "version109c" },
      { type: "improvement", descriptionKey: "version109d" },
    ],
  },
  {
    version: "1.0.8",
    date: "2026-02-12",
    changes: [
      { type: "feature", descriptionKey: "version108a" },
      { type: "feature", descriptionKey: "version108b" },
      { type: "fix", descriptionKey: "version108c" },
      { type: "fix", descriptionKey: "version108d" },
      { type: "improvement", descriptionKey: "version108e" },
    ],
  },
  {
    version: "1.0.7",
    date: "2026-01-23",
    changes: [
      {
        type: "feature",
        descriptionKey: "version107a",
      },
      {
        type: "feature",
        descriptionKey: "version107b",
      },
      {
        type: "feature",
        descriptionKey: "version107c",
      },
    ],
  },
  {
    version: "1.0.6",
    date: "2026-01-10",
    changes: [
      { type: "fix", descriptionKey: "version106a" },
      { type: "fix", descriptionKey: "version106b" },
      { type: "fix", descriptionKey: "version106c" },
    ],
  },
  {
    version: "1.0.2",
    date: "2025-10-25",
    changes: [
      { type: "feature", descriptionKey: "version102a" },
      { type: "feature", descriptionKey: "version102b" },
      { type: "fix", descriptionKey: "version102c" },
    ],
  },
  {
    version: "0.3.1",
    date: "2025-03-28",
    changes: [
      { type: "feature", descriptionKey: "version031a" },
      { type: "fix", descriptionKey: "version031b" },
      { type: "improvement", descriptionKey: "version031c" },
    ],
  },
  {
    version: "0.0.1",
    date: "2024-11-08",
    changes: [{ type: "feature", descriptionKey: "version001a" }],
  },
];

export const LATEST_RELEASE_VERSION = VERSION_HISTORY[0]?.version ?? "";
export const OLDEST_RELEASE_VERSION =
  VERSION_HISTORY[VERSION_HISTORY.length - 1]?.version ?? "";

// Keep this explicit: a newer release may not have a compatible template yet.
export const TEMPLATE_DOWNLOAD_URL =
  "https://github.com/shawnbanasick/quince/releases/download/v1.0.13/quince-v1013-Template.zip";

interface Citation {
  readonly authors: string;
  readonly title: string;
  readonly publishedVersion?: string;
  readonly publicationDate: string;
  readonly doiUrl: string;
}

// Only add publishedVersion after confirming it against the DOI record.
// Never derive a citation's version from the running application.
export const CITATIONS: readonly Citation[] = [
  {
    authors: "Shawn Banasick and Stephen Jeffares",
    title: "Quince",
    publicationDate: "October 25, 2025",
    doiUrl: "https://doi.org/10.5281/zenodo.17438714",
  },
  {
    authors: "Shawn Banasick",
    title: "Quince Configurator",
    publicationDate: "October 25, 2025",
    doiUrl: "https://doi.org/10.5281/zenodo.17438862",
  },
];
