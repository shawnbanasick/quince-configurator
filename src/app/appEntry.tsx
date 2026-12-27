import React, { Suspense } from "react";
import ReactDOM from "react-dom/client";
import { ErrorBoundary } from "react-error-boundary";
import { MainPage } from "./mainPage";
import { ErrorFallback } from "./ErrorFallback";
import { restoreDisplayMode } from "./displayModePreferences.js";
import "react-tabs/style/react-tabs.css";
import "./index.css";
import "./i18n";

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Application root element not found.");

// Disable automatic restoration before React mounts (also on browser reload).
if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}
window.scrollTo(0, 0);

// Only the display mode preference is restored; research data is never saved here.
restoreDisplayMode();

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <Suspense fallback={<div role="status" className="p-6">Loading…</div>}>
        <MainPage />
      </Suspense>
    </ErrorBoundary>
  </React.StrictMode>,
);
