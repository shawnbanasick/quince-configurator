import { useEffect, useRef, useState } from "react";
import { useStore } from "../../globalState/useStore";
import { parseResultsCsv } from "./parseResultsCsv";
import type { QSortResult } from "./parseResultsCsv";
import { importResultsCsv } from "./resultsCsvImport";
import type { CsvImportOutcome, CsvRow, PreparedResults } from "./resultsCsvImport";

interface ResultsStoreActions {
  setRawData: (rows: CsvRow[]) => void;
  setCleanedResults: (rows: QSortResult[]) => void;
  setHasResultsFileBeenLoaded: (loaded: boolean) => void;
  // Optional future single action when the real store slice is updated.
  setImportedResults?: (raw: CsvRow[], formatted: QSortResult[]) => void;
}

function commitResults({ cleanedData, formattedData }: PreparedResults<QSortResult>) {
  const store: ResultsStoreActions = useStore.getState();

  // Preserve the existing store's actions and any side effects rather than
  // writing directly into Zustand state. Use a single action if provided.
  if (typeof store.setImportedResults === "function") {
    store.setImportedResults(cleanedData, formattedData);
    return;
  }

  if (
    typeof store.setRawData !== "function" ||
    typeof store.setCleanedResults !== "function" ||
    typeof store.setHasResultsFileBeenLoaded !== "function"
  ) throw new Error("Results store actions unavailable");

  store.setRawData(cleanedData);
  store.setCleanedResults(formattedData);
  store.setHasResultsFileBeenLoaded(true);
}

const getResponseCount = (state: { cleanedResults?: unknown }) =>
  Array.isArray(state.cleanedResults) ? state.cleanedResults.length : 0;

const getLoadedFlag = (state: { hasResultsFileBeenLoaded: boolean }) =>
  state.hasResultsFileBeenLoaded;

type Status = Exclude<CsvImportOutcome, { kind: "cancelled" }>;

export function useResultsCsvUpload() {
  const responseCount = useStore(getResponseCount);
  const loadedFlag = useStore(getLoadedFlag);
  const hasResultsFileBeenLoaded = loadedFlag && responseCount > 0;

  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<Status | null>(null);
  const [lastFilename, setLastFilename] = useState<string | null>(null);
  const inProgress = useRef(false);
  const requestId = useRef(0);

  useEffect(() => () => {
    requestId.current++;
    inProgress.current = false;
  }, []);

  const uploadFile = async (file: File): Promise<void> => {
    if (inProgress.current) return;
    const id = ++requestId.current;
    const isCurrent = () => id === requestId.current;
    inProgress.current = true;
    setIsLoading(true);
    setStatus(null);

    try {
      const outcome = await importResultsCsv(
        file,
        (text) => {
          const store = useStore.getState();
          const count = store.isStatementsXmlLoaded ? Number(store.numStatements) : undefined;
          return parseResultsCsv(text, count);
        },
        commitResults,
        isCurrent,
      );
      if (!isCurrent() || outcome.kind === "cancelled") return;
      setStatus(outcome);
      if (outcome.kind === "success") setLastFilename(outcome.filename);
    } finally {
      if (isCurrent()) {
        inProgress.current = false;
        setIsLoading(false);
      }
    }
  };

  return {
    hasResultsFileBeenLoaded,
    responseCount,
    isLoading,
    status,
    lastFilename: hasResultsFileBeenLoaded ? lastFilename : null,
    uploadFile,
  };
}
