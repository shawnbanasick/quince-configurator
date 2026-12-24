import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import ReactHTMLParser from "html-react-parser";
import { useStore } from "../../globalState/useStore.js";
import { LanguageIntroText } from "./LanguageIntroText";
import { UploadAndReadLanguageXml } from "./UploadAndReadLanguageXml";
import { DownloadLanguageXml } from "./DownloadLanguageXml";

type ViewState = {
  languageDisplayAll: boolean;
  languageDisplayEssential: boolean;
  langDisplayAllMode: boolean;
};

// Module-scope identity preserves child state when the display mode changes.
function ActionCard({ id, children, description }: {
  id: string;
  children: ReactNode;
  description: ReactNode;
}) {
  return (
    <div id={id} className="flex flex-col items-center justify-between gap-4 bg-white rounded-2xl shadow-lg border border-gray-200 p-4 sm:p-6">
      <div className="text-sm text-gray-600 text-center max-w-full break-words">{description}</div>
      <div className="w-full flex justify-center">{children}</div>
    </div>
  );
}

// Update the three related flags together; no intermediate mixed mode.
function setLanguageView(showAll: boolean) {
  useStore.setState({
    languageDisplayAll: showAll,
    languageDisplayEssential: !showAll,
    langDisplayAllMode: showAll,
  });
}

const modeButtonClass = "min-h-[44px] w-full sm:w-[200px] px-4 py-2 rounded-md border border-gray-600 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600";

function modeClass(selected: boolean) {
  return `${modeButtonClass} ${selected ? "bg-orange-300" : "bg-orange-100 hover:bg-orange-200"}`;
}

const LanguageHeader = () => {
  const { t } = useTranslation();
  const languageDisplayAll = useStore((state: ViewState) => state.languageDisplayAll);
  const languageDisplayEssential = useStore((state: ViewState) => state.languageDisplayEssential);
  const essentialSelected = !languageDisplayAll && languageDisplayEssential;

  return (
    <>
      <div className="py-8 bg-[#f5f5f5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                <svg aria-hidden="true" focusable="false" className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9.5h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
                  />
                </svg>
              </div>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{t("languagePageTitle")}</h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">{t("languageSubtitle")}</p>
          </div>

          <LanguageIntroText />

          <div className="grid md:grid-cols-2 gap-4 sm:gap-8 mb-12">
            {/* Only parse trusted built-in editor translation resources. */}
            <ActionCard id="uploadLanguageXmlButton" description={ReactHTMLParser(t("uploadLanguageXml"))}>
              <UploadAndReadLanguageXml />
            </ActionCard>
            <ActionCard id="downloadLanguageXmlButton" description={ReactHTMLParser(t("downloadLanguageXml"))}>
              <DownloadLanguageXml />
            </ActionCard>
          </div>
        </div>
      </div>
      <div id="displayModeDiv" className="flex flex-col items-center mb-12 sm:mb-20 mt-8 sm:mt-12 px-4 font-semibold">
        <h2 id="languageViewOptionsTitle" className="text-center text-2xl sm:text-4xl">{t("settingsViewOptions")}</h2>
        <div role="group" aria-labelledby="languageViewOptionsTitle" className="flex flex-col sm:flex-row gap-2 mt-4 w-full sm:w-auto">
          <button
            id="essentialOptions"
            type="button"
            className={modeClass(essentialSelected)}
            aria-pressed={essentialSelected}
            onClick={() => setLanguageView(false)}
          >
            {t("essentialOptions")}
          </button>
          <button
            id="allOptions"
            type="button"
            className={modeClass(languageDisplayAll)}
            aria-pressed={languageDisplayAll}
            onClick={() => setLanguageView(true)}
          >
            {t("allOptions")}
          </button>
        </div>
      </div>
    </>
  );
};

export { LanguageHeader };
