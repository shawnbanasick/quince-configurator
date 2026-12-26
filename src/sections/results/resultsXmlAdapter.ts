import { useStore } from "../../globalState/useStore";

// These are the existing parsers/actions in the other editor sections.
// Paths confirmed by the user: src/sections/{config,statements,map,language}.
import { parseConfig } from "../config/parseConfig";
import { parseStatementsXml } from "../statements/parseStatementsXml";
import { parseMapXml } from "../map/mapXmlUtils";
import { applyMapPatch } from "../map/mapStoreActions";
import { LanguageXmlError, parseLanguageXml } from "../language/parseLanguageXml";
import type { SettingsXmlAdapter, SettingsXmlName, XmlFileOutcome } from "./settingsXmlImport";

const invalid = (detail?: string): XmlFileOutcome => ({ kind: "error", code: "parse", detail });
const applyError = (): XmlFileOutcome => ({ kind: "error", code: "apply" });

const errorMessage = (error: unknown) => error instanceof Error ? error.message : undefined;

/**
 * This is the only application-specific adapter. It uses the same parsers
 * and state-changing actions as the existing individual file uploaders.
 */
export function createResultsXmlAdapter(confirmReplaceStatements: () => boolean): SettingsXmlAdapter {
  function apply(name: SettingsXmlName, xml: string): XmlFileOutcome {
    switch (name) {
      case "config.xml": {
        let config: ReturnType<typeof parseConfig>;
        try {
          config = parseConfig(xml);
          // parseConfig ignores unknown IDs. Don't mark an unrelated XML
          // document as loaded just because it has <item> elements.
          if (!Array.isArray(config.surveyQuestions) ||
              (!config.settings.length && !config.surveyQuestions.length)) {
            return invalid();
          }
        } catch (error) {
          return invalid(errorMessage(error));
        }

        try {
          const store = useStore.getState();
          // Dynamic setter names are supplied ONLY by the existing parser's
          // hardcoded mapping, never directly by the uploaded document.
          const setters = store as unknown as Record<string, unknown>;
          if (config.settings.some(([setter]) => typeof setters[setter] !== "function") ||
              typeof setters.setSurveyQuestionsArray !== "function" ||
              typeof setters.setIsConfigXmlLoaded !== "function") {
            return applyError(); // preflight avoids predictable partial writes
          }
          for (const [setter, value] of config.settings) {
            (setters[setter] as (value: string | number | boolean) => void)(value);
          }
          (setters.setSurveyQuestionsArray as (questions: typeof config.surveyQuestions) => void)(config.surveyQuestions);
          (setters.setIsConfigXmlLoaded as (loaded: boolean) => void)(true);
          return { kind: "loaded" };
        } catch {
          return applyError();
        }
      }

      case "statements.xml": {
        let statements: string[];
        try {
          statements = parseStatementsXml(xml);
        } catch (error) {
          return invalid(errorMessage(error));
        }
        try {
          const store = useStore.getState();
          const statementText = statements.join("\n");
          const existing = store.currentStatements ?? "";
          if (existing.trim() && existing !== statementText && !confirmReplaceStatements()) {
            return { kind: "cancelled" };
          }
          store.setStatementsData(statementText, statements.length, true);
          return { kind: "loaded" };
        } catch {
          return applyError();
        }
      }

      case "map.xml": {
        let patch: ReturnType<typeof parseMapXml>;
        try {
          patch = parseMapXml(xml, useStore.getState().numStatements);
        } catch (error) {
          return invalid(errorMessage(error));
        }
        try {
          applyMapPatch(patch);
          return { kind: "loaded" };
        } catch {
          return applyError();
        }
      }

      case "language.xml": {
        let entries: ReturnType<typeof parseLanguageXml>;
        try {
          entries = parseLanguageXml(xml);
        } catch (error) {
          return invalid(error instanceof LanguageXmlError ? error.message : errorMessage(error));
        }
        try {
          const result = useStore.getState().loadLanguageXml(entries);
          if (result.importedCount === 0) {
            return { kind: "error", code: "noSupportedItems" };
          }
          return {
            kind: "loaded",
            importedCount: result.importedCount,
            ignoredCount: result.ignoredIds.length,
          };
        } catch {
          return applyError();
        }
      }
    }
  }

  return {
    apply,
    isLoaded: (name) => {
      const state = useStore.getState();
      switch (name) {
        case "config.xml": return state.isConfigXmlLoaded;
        case "statements.xml": return state.isStatementsXmlLoaded;
        case "map.xml": return state.isMapXmlLoaded;
        case "language.xml": return state.isLanguageXmlLoaded;
      }
    },
    getStatementCount: () => Number(useStore.getState().numStatements),
  };
}
