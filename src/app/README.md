# Quince Configurator: application and language refactor

## Updating from the previous refactor

If the previous refactor is already installed, replace only `mainPage.tsx` and `applyResearchLanguage.js` to get the new behavior. You may also replace `setLanguageDefaults.js` and `setLanguageSection.js` (comment-only changes). The old `defaultProtection.js` and `legacyColumnDefaults.js` are now unused and may be removed if nothing else imports them. The two previous reset-button translation keys (`applyResearchLanguageDefaults`, `confirmResearchLanguageDefaults`) are unused and may be left in your existing locale files or removed. The updated archive also includes all other files for fresh installations.

## Installation

1. Replace the 17 original files from the latest upload with the corresponding top-level files in this archive.
2. Copy these new top-level files into the same directory as `mainPage.tsx` and `appEntry.tsx`:
   - `ErrorFallback.tsx`
   - `applyResearchLanguage.js`
   - `columnScales.js`
    - `displayModePreferences.js`
   - `languageRegistry.js`
    - `setLanguageSection.js`
3. Merge each file in `locale-additions/` into the existing translation JSON for its corresponding locale (e.g. `public/locales/ja/translation.json`). Do not replace the entire existing translations.
4. The earlier Start.tsx, VersionHistory.tsx and releaseMetadata.ts refactor is unchanged. Keep those files in their previous location.
5. Check that the actual store directory is named `GlobalState` (capital G and S), as in the previous Start.tsx and the 11 original language modules. If the real directory is lowercase, change all matching imports consistently before building. The original factory import paths and casing are retained.
6. Build and run the full application. No new dependencies are introduced. The i18next browser language detector needs to support `convertDetectedLanguage` for pre-detection normalization (verify your installed version). Vite's `import.meta.env.DEV` controls debug logging.

## Changes

- A single locale registry supports English, German, Spanish, French, Italian, Japanese, Korean, Dutch, Portuguese, Simplified Chinese and Traditional Chinese.
- Language detection normalizes regional/legacy codes, preserves Chinese scripts, uses stable language-button keys, and updates the document language.
- 11 symmetric column scales are defined once in `columnScales.js`; five grid sizes sample each scale. Every scale has a neutral center and distinct labels. Portuguese is added and both Chinese scripts are corrected. 
- Automatic GUI language changes replace all research-text and column-label defaults, including customized or imported values for those fields. The selected language factory is read afresh on each change, and English supplies missing localized keys. Unrelated fields are left unchanged by the single Zustand merge.
- The separate reset button and confirmation dialog have been removed. No custom-default protection or comparison logic is used.
- All 11 original language module names/exports are retained as compatibility wrappers, plus the original `setLanguageDefaults` export. These functions remain explicit reset APIs for existing consumers. Use `applyResearchLanguage` for automatic GUI language switching. Both synchronous and asynchronous factory return values are supported.
- Novice/Expert uses a single `localStorage` key, `quince-configurator-display-mode`, storing only `beginner` or `pro`. It restores before React renders, and updates the existing three Zustand fields atomically. No study data is persisted. Since the Zustand store was not supplied, confirm its mode setters have no other side effects that must be carried over.
- Application entry manages reload scroll restoration; the main page also resets scroll after mounting. Responsive tabs and controls, selected-state contrast, accessible controls, and keyboard focus are improved.
- An application-level error boundary now offers retry, reload, an editable/copyable report, and email draft creation. The report encourages review and anonymization and no longer requests raw participant results by default. No report is sent automatically.

## Verification

Run the dependency-free isolated smoke test with Node:

```sh
node tests/smoke-test.mjs
```

The test creates temporary mock Zustand and factory modules, then checks:
- All 55 language/column-count combinations have the correct number of unique labels and a neutral center.
- Locale normalization and all 11 GUI translation addition files.
- Automatic replacement of customized and empty research settings, unrelated state preservation, stale async requests and cancellation.
- All original language wrappers.
- Persistence of display mode, invalid stored values, and unavailable localStorage.

The full project, its actual factory implementations, existing translation JSON, assets, Zustand store and project configuration were not supplied. The mock smoke tests do not replace a TypeScript build or browser test. In particular, check automatic replacement of custom/imported language text and column labels, the actual folder capitalization, button persistence across reloads, and browser locale detection with your installed i18next version. The expanded agreement scales are proposed translations; have native speakers or study collaborators review semantic equivalence before using them in multilingual research.
