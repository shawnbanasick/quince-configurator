import { useStore } from "../GlobalState/useStore.js";

export const DISPLAY_MODE_STORAGE_KEY = "quince-configurator-display-mode";
export const isDisplayMode = (mode) => mode === "beginner" || mode === "pro";

export function readSavedDisplayMode() {
  try {
    const mode = window.localStorage.getItem(DISPLAY_MODE_STORAGE_KEY);
    return isDisplayMode(mode) ? mode : undefined;
  } catch {
    // Storage may be blocked or unavailable. Continue without persistence.
    return undefined;
  }
}

export function getDisplayMode(state) {
  return isDisplayMode(state.displayMode)
    ? state.displayMode
    : state.showDescriptionPro === true ? "pro" : "beginner";
}

// Atomically keep the existing three store fields compatible with consumers.
export function applyDisplayMode(mode, { persist = true } = {}) {
  if (!isDisplayMode(mode)) return;
  const isPro = mode === "pro";
  const state = useStore.getState();
  if (state.displayMode !== mode ||
      state.showDescriptionPro !== isPro ||
      state.showDescriptionBeginner !== !isPro) {
    useStore.setState({
      displayMode: mode,
      showDescriptionPro: isPro,
      showDescriptionBeginner: !isPro,
    });
  }
  if (persist) {
    try {
      window.localStorage.setItem(DISPLAY_MODE_STORAGE_KEY, mode);
    } catch {
      // The selection continues to work for this session.
    }
  }
}

export function restoreDisplayMode() {
  const mode = readSavedDisplayMode() ?? getDisplayMode(useStore.getState());
  applyDisplayMode(mode, { persist: false });
}
