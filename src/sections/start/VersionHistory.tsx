import { useId, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  LATEST_RELEASE_VERSION,
  OLDEST_RELEASE_VERSION,
  VERSION_HISTORY,
} from "./releaseMetadata";
import type { ChangeType } from "./releaseMetadata";

const CHANGE_TYPES: Record<
  ChangeType,
  { labelKey: string; fallback: string; styles: string }
> = {
  feature: {
    labelKey: "versionFeature",
    fallback: "Feature",
    styles: "bg-green-100 text-green-800",
  },
  fix: {
    labelKey: "versionBugFix",
    fallback: "Bug Fix",
    styles: "bg-red-100 text-red-800",
  },
  improvement: {
    labelKey: "versionImprovement",
    fallback: "Improvement",
    styles: "bg-blue-100 text-blue-800",
  },
  breaking: {
    labelKey: "versionBreakingChange",
    fallback: "Breaking Change",
    styles: "bg-orange-100 text-orange-800",
  },
};

const toggleClasses =
  "w-full px-3 sm:px-5 flex items-center justify-between gap-3 text-left hover:bg-gray-50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-600";

const VersionHistory = () => {
  const { t } = useTranslation();
  const historyId = useId();
  const panelId = `${historyId}-history`;
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [expandedVersions, setExpandedVersions] = useState<Set<string>>(
    () => new Set<string>(),
  );

  const allExpanded = VERSION_HISTORY.every((release) =>
    expandedVersions.has(release.version),
  );

  const toggleVersion = (version: string) => {
    setExpandedVersions((prev) => {
      const next = new Set(prev);
      if (next.has(version)) {
        next.delete(version);
      } else {
        next.add(version);
      }
      return next;
    });
  };

  const toggleAll = () => {
    setExpandedVersions((prev) =>
      VERSION_HISTORY.every((release) => prev.has(release.version))
        ? new Set<string>()
        : new Set(VERSION_HISTORY.map((release) => release.version)),
    );
  };

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-6">
      <section className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
        <h2>
          <button
            type="button"
            aria-expanded={isHistoryOpen}
            aria-controls={panelId}
            onClick={() => setIsHistoryOpen((prev) => !prev)}
            className={`${toggleClasses} py-3`}
          >
            <span className="min-w-0 text-xl font-semibold text-gray-900">
              {t("versionHistory", { defaultValue: "Version History" })}
            </span>
            <span className="flex shrink-0 items-center gap-2 sm:gap-3">
              <span className="text-sm font-normal text-gray-500">
                {t("versionHistoryCount", {
                  count: VERSION_HISTORY.length,
                  defaultValue: "{{count}} versions",
                  defaultValue_one: "{{count}} version",
                  defaultValue_other: "{{count}} versions",
                })}
              </span>
              {isHistoryOpen ? (
                <ChevronUp aria-hidden="true" className="h-5 w-5 shrink-0 text-gray-400" />
              ) : (
                <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-gray-400" />
              )}
            </span>
          </button>
        </h2>

        <div id={panelId} hidden={!isHistoryOpen}>
          {isHistoryOpen && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 border-y border-gray-200 bg-gray-50 px-3 py-3 sm:px-5">
                <span className="text-sm font-medium text-gray-700">
                  {OLDEST_RELEASE_VERSION && LATEST_RELEASE_VERSION
                    ? `v${OLDEST_RELEASE_VERSION} – v${LATEST_RELEASE_VERSION}`
                    : ""}
                </span>
                <button
                  type="button"
                  onClick={toggleAll}
                  disabled={VERSION_HISTORY.length === 0}
                  className="rounded border border-gray-300 bg-white px-3 py-1 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
                >
                  {allExpanded
                    ? t("versionCollapseAll", { defaultValue: "Collapse All" })
                    : t("versionExpandAll", { defaultValue: "Expand All" })}
                </button>
              </div>

              <div className="divide-y divide-gray-200">
                {VERSION_HISTORY.map((release) => {
                  const isExpanded = expandedVersions.has(release.version);
                  const isLatest = release.version === LATEST_RELEASE_VERSION;
                  const releasePanelId = `${historyId}-${release.version}`;

                  return (
                    <div key={release.version}>
                      <h3>
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-controls={releasePanelId}
                          onClick={() => toggleVersion(release.version)}
                          className={`${toggleClasses} py-2.5`}
                        >
                          <span className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
                            <span className="text-sm font-semibold text-gray-900">
                              v{release.version}
                            </span>
                            {isLatest && (
                              <span className="rounded bg-indigo-600 px-1.5 py-0.5 text-xs font-medium text-white">
                                {t("versionLatest", { defaultValue: "Latest" })}
                              </span>
                            )}
                            <time dateTime={release.date} className="text-xs font-normal text-gray-500">
                              {release.date}
                            </time>
                          </span>
                          <span className="flex shrink-0 items-center gap-2">
                            <span aria-hidden="true" className="text-xs font-normal text-gray-500">
                              {release.changes.length}
                            </span>
                            <span className="sr-only">
                              {t("versionChangeCount", {
                                count: release.changes.length,
                                defaultValue: "{{count}} changes",
                                defaultValue_one: "{{count}} change",
                                defaultValue_other: "{{count}} changes",
                              })}
                            </span>
                            {isExpanded ? (
                              <ChevronUp aria-hidden="true" className="h-4 w-4 shrink-0 text-gray-400" />
                            ) : (
                              <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 text-gray-400" />
                            )}
                          </span>
                        </button>
                      </h3>

                      <div id={releasePanelId} hidden={!isExpanded}>
                        {isExpanded && (
                          <ul className="space-y-2 bg-gray-50 px-3 pb-3 pt-1 sm:px-5">
                            {release.changes.map((change) => {
                              const config = CHANGE_TYPES[change.type];
                              return (
                                <li key={change.descriptionKey} className="flex flex-col items-start gap-1 sm:flex-row sm:gap-2">
                                  <span className={`shrink-0 rounded px-1.5 py-0.5 text-xs font-medium ${config.styles}`}>
                                    {t(config.labelKey, { defaultValue: config.fallback })}
                                  </span>
                                  <span className="min-w-0 flex-1 break-words pt-0.5 text-xs text-gray-700">
                                    {t(change.descriptionKey)}
                                  </span>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export { VersionHistory };
