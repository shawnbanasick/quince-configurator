import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { createResultsXmlAdapter } from "./resultsXmlAdapter";
import { importSettingsXmlBatch, SETTINGS_XML_ORDER } from "./settingsXmlImport";
import type { BatchSnapshot } from "./settingsXmlImport";

export function useResultsSettingsUpload() {
  const { t } = useTranslation();
  const [snapshot, setSnapshot] = useState<BatchSnapshot>({ statuses: {}, unknownNames: [] });
  const currentSnapshot = useRef(snapshot);
  const [isUploading, setIsUploading] = useState(false);
  const inProgress = useRef(false);
  const requestId = useRef(0);

  useEffect(() => () => {
    requestId.current++;
    inProgress.current = false;
  }, []);

  const uploadFiles = async (files: File[]) => {
    if (!files.length || inProgress.current) return;
    const id = ++requestId.current;
    const isCurrent = () => id === requestId.current;
    inProgress.current = true;
    setIsUploading(true);
    try {
      const adapter = createResultsXmlAdapter(() => window.confirm(
        t("confirmReplaceStatements", { defaultValue: "Replace the statements currently in the editor?" })
      ));

      await importSettingsXmlBatch(
        files,
        adapter,
        currentSnapshot.current.statuses,
        (next) => {
          if (!isCurrent()) return;
          currentSnapshot.current = next;
          setSnapshot(next);
        },
        isCurrent
      );
    } catch {
      // Unexpected coordinator failure: don't leave a pending file forever
      // or produce an unhandled promise rejection from the drop handler.
      if (isCurrent()) {
        const statuses = { ...currentSnapshot.current.statuses };
        for (const name of SETTINGS_XML_ORDER) {
          if (statuses[name]?.kind === "pending") {
            statuses[name] = { kind: "error", code: "apply" };
          }
        }
        const next = { ...currentSnapshot.current, statuses };
        currentSnapshot.current = next;
        setSnapshot(next);
      }
    } finally {
      if (isCurrent()) {
        inProgress.current = false;
        setIsUploading(false);
      }
    }
  };

  return { ...snapshot, isUploading, uploadFiles };
}
