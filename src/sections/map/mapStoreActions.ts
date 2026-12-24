import { useStore } from "../../globalState/useStore";
import { countUpdate, MAP_COLUMNS, type MapState, normalizeColor, parseCount, readCounts } from "./mapModel";

export function persistMapPatch(patch: MapState): void {
  try {
    for (const [key, value] of Object.entries(patch)) {
      // Retain the existing persistence contract. Derived arrays, flags and JSX stay in Zustand.
      const persist = key === "qSortPatternObject" || key === "mapColorPalette" ||
        key === "colTextLabelsArray" || MAP_COLUMNS.some(c => c.countKey === key || c.colorKey === key);
      if (!persist || value == null) continue;
      localStorage.setItem(key, typeof value === "object" ? JSON.stringify(value) : String(value));
    }
    // Remove obsolete negative-column keys written by earlier versions.
    for (const col of MAP_COLUMNS.filter(c => c.score < 0)) {
      if (col.countKey in patch) localStorage.removeItem(`activeValue${col.score}`);
    }
  } catch (error) {
    console.warn("Map updated in memory, but browser persistence failed.", error);
  }
}

export function applyMapPatch(patch: MapState): void {
  useStore.setState(patch);
  persistMapPatch(patch);
}

export function setColumnCount(name: string, value: unknown): void {
  const state = useStore.getState();
  const index = MAP_COLUMNS.findIndex(c => c.name === name);
  if (index < 0) throw new Error("Unknown map column.");
  const counts = readCounts(state);
  counts[index] = parseCount(value);
  applyMapPatch(countUpdate(counts, state.numStatements));
}

export function setColumnColor(key: string, color: string): void {
  if (!MAP_COLUMNS.some(c => c.colorKey === key)) throw new Error("Unknown map color key.");
  applyMapPatch({ [key]: normalizeColor(color), mapColorPalette: "custom" });
}
