import type { QSortRecord, RawQSortRecord } from "../sections/results/parseQsortRecords";

interface ResultsSlice {
  cleanedResults: QSortRecord[] | "";
  rawData: RawQSortRecord[] | "";
  selectedPartId: string;
  isConfigXmlLoaded: boolean;
  isStatementsXmlLoaded: boolean;
  isMapXmlLoaded: boolean;
  isLanguageXmlLoaded: boolean;
  hasResultsFileBeenLoaded: boolean;
  resultsImportErrorArray: number[];
  setResultsImportErrorArray: (array: number[]) => void;
  setHasResultsFileBeenLoaded: (loaded: boolean) => void;
  setIsConfigXmlLoaded: (loaded: boolean) => void;
  setIsStatementsXmlLoaded: (loaded: boolean) => void;
  setIsMapXmlLoaded: (loaded: boolean) => void;
  setIsLanguageXmlLoaded: (loaded: boolean) => void;
  setSelectedPartId: (id: string) => void;
  setRawData: (data: RawQSortRecord[] | "") => void;
  setCleanedResults: (data: QSortRecord[] | "") => void;
  setImportedResults: (raw: RawQSortRecord[], formatted: QSortRecord[]) => void;
}

type SetResultsSlice = (partial: Partial<ResultsSlice>) => void;

const createResultsSlice = (set: SetResultsSlice): ResultsSlice => ({
  // Preserve the existing empty-string initial values for compatibility.
  cleanedResults: "",
  rawData: "",
  selectedPartId: "randomId",

  isConfigXmlLoaded: false,
  isStatementsXmlLoaded: false,
  isMapXmlLoaded: false,
  isLanguageXmlLoaded: false,

  hasResultsFileBeenLoaded: false,
  resultsImportErrorArray: [],

  // The previous block-bodied callback did not return a state object.
  setResultsImportErrorArray: (array) => set({ resultsImportErrorArray: array }),
  setHasResultsFileBeenLoaded: (loaded) => set({ hasResultsFileBeenLoaded: loaded }),
  setIsConfigXmlLoaded: (loaded) => set({ isConfigXmlLoaded: loaded }),
  setIsStatementsXmlLoaded: (loaded) => set({ isStatementsXmlLoaded: loaded }),
  setIsMapXmlLoaded: (loaded) => set({ isMapXmlLoaded: loaded }),
  setIsLanguageXmlLoaded: (loaded) => set({ isLanguageXmlLoaded: loaded }),

  setSelectedPartId: (id) => set({ selectedPartId: id }),
  setRawData: (data) => set({ rawData: data }),
  setCleanedResults: (data) => set({ cleanedResults: data }),

  // One atomic write; keep all XML settings and other store properties intact.
  setImportedResults: (raw, formatted) => set({
    rawData: raw,
    cleanedResults: formatted,
    hasResultsFileBeenLoaded: true,
    resultsImportErrorArray: [],
  }),
});

export default createResultsSlice;
