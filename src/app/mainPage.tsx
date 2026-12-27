import { useEffect, useLayoutEffect, useRef, useState } from "react";
import clsx from "clsx";
import { useTranslation } from "react-i18next";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import Start from "../sections/start/Start.js";
import { Config } from "../sections/config/Config";
import { Language } from "../sections/language/Language";
import { Map } from "../sections/map/Map";
import { WebHost } from "../sections/webHost/WebHost";
import { ToastContainer } from "react-toastify";
import { Statements } from "../sections/statements/Statements";
import { Databases } from "../sections/databases/Databases";
import { Results } from "../sections/results/Results.js";
import { useStore } from "../GlobalState/useStore.js";
import { SUPPORTED_LANGUAGES, normalizeLanguage } from "./languageRegistry.js";
import getLangAbbreviation from "./getLangAbbreviation.js";
import { applyResearchLanguage } from "./applyResearchLanguage.js";
import { applyDisplayMode, getDisplayMode } from "./displayModePreferences.js";

const choiceClass =
  "min-w-[50px] rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:opacity-60";

const choiceStyles = (selected: boolean) =>
  clsx(choiceClass, selected
    ? "bg-blue-700 text-white hover:bg-blue-800"
    : "bg-blue-100 text-blue-900 hover:bg-blue-200");

export const MainPage = () => {
  const { t, i18n } = useTranslation();
  const currentLanguage = normalizeLanguage(i18n.resolvedLanguage || i18n.language);
  const mode = useStore(getDisplayMode);
  const [isChangingLanguage, setIsChangingLanguage] = useState(false);
  const changingRef = useRef(false);
  const [isApplyingDefaults, setIsApplyingDefaults] = useState(true);
  const [languageError, setLanguageError] = useState(false);
  const [defaultsError, setDefaultsError] = useState(false);

  useLayoutEffect(() => {
    // Also reset after delayed translation loading / React mounting.
    window.scrollTo(0, 0);
    const frame = window.requestAnimationFrame(() => window.scrollTo(0, 0));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    document.documentElement.lang = currentLanguage;
    let active = true;
    setIsApplyingDefaults(true);
    setDefaultsError(false);

    // Automatically replace research text and column labels for each resolved language.
    void applyResearchLanguage(currentLanguage, { isCurrent: () => active })
      .catch(() => {
        if (active) setDefaultsError(true);
      })
      .finally(() => {
        if (active) setIsApplyingDefaults(false);
      });

    return () => { active = false; };
  }, [currentLanguage]);

  const onChangeLanguage = async (language: string) => {
    if (changingRef.current || language === currentLanguage) return;
    changingRef.current = true;
    setIsChangingLanguage(true);
    setLanguageError(false);
    try {
      await new Promise<void>((resolve, reject) => {
        void i18n.changeLanguage(language, (error) => {
          if (error) reject(error);
          else resolve();
        }).catch(reject);
      });
    } catch {
      setLanguageError(true);
    } finally {
      changingRef.current = false;
      setIsChangingLanguage(false);
    }
  };

  return (
    <main className="flex w-full flex-col items-center bg-[#f5f5f5]">
      <ToastContainer />
      <Tabs className="min-h-screen w-full bg-[#f5f5f5] p-2">
        <TabList>
          <Tab>{t("welcome")}</Tab>
          <Tab>1. {t("database")}</Tab>
          <Tab>2. {t("settings")}</Tab>
          <Tab>3. {t("statements")}</Tab>
          <Tab>4. {t("qSortDesign")}</Tab>
          <Tab>5. {t("userInterfaceLanguage")}</Tab>
          <Tab>6. {t("webHost")}</Tab>
          <Tab>7. {t("results")}</Tab>
        </TabList>

        <TabPanel>
          <div className="w-full">
            <div className="flex w-full flex-col gap-4 p-4 lg:flex-row lg:items-start lg:justify-between lg:px-6">
              <div id="selectLanguageDiv" className="min-w-0">
                <div className="mb-2">{t("selectLanguage")}</div>
                <div className="flex flex-wrap gap-2" role="group" aria-label={t("selectLanguage")}>
                  {SUPPORTED_LANGUAGES.map((lng) => (
                    <button
                      key={lng}
                      type="button"
                      lang={lng}
                      aria-pressed={lng === currentLanguage}
                      disabled={isChangingLanguage || isApplyingDefaults}
                      onClick={() => void onChangeLanguage(lng)}
                      className={choiceStyles(lng === currentLanguage)}
                    >
                      {getLangAbbreviation(lng)}
                    </button>
                  ))}
                </div>
                {languageError && (
                  <p role="alert" className="mt-2 text-sm text-red-700">
                    {t("appLanguageChangeFailed", { defaultValue: "Unable to change the interface language. Please try again." })}
                  </p>
                )}
                {defaultsError && (
                  <p role="alert" className="mt-2 text-sm text-red-700">
                    {t("appResearchDefaultsFailed", { defaultValue: "Unable to apply the research language defaults." })}
                  </p>
                )}
              </div>

              <div id="displayModeDiv" className="flex shrink-0 flex-col items-start lg:items-center">
                <div className="mb-2">{t("selectConfiguratorDisplayMode")}</div>
                <div className="flex flex-wrap gap-2" role="group" aria-label={t("selectConfiguratorDisplayMode")}>
                  <button
                    type="button"
                    id="beginner"
                    aria-pressed={mode === "beginner"}
                    className={choiceStyles(mode === "beginner")}
                    onClick={() => applyDisplayMode("beginner")}
                  >
                    {t("novice")}
                  </button>
                  <button
                    type="button"
                    id="pro"
                    aria-pressed={mode === "pro"}
                    className={choiceStyles(mode === "pro")}
                    onClick={() => applyDisplayMode("pro")}
                  >
                    {t("expert")}
                  </button>
                </div>
                <div className="mt-2 max-w-sm text-sm text-gray-700 lg:text-center">
                  {mode === "pro"
                    ? t("displaysEssentialInformation")
                    : t("displaysIndepthDescriptionsAndDirections")}
                </div>
              </div>
            </div>
            <Start />
          </div>
        </TabPanel>
        <TabPanel><Databases /></TabPanel>
        <TabPanel><Config /></TabPanel>
        <TabPanel><Statements /></TabPanel>
        <TabPanel><Map /></TabPanel>
        <TabPanel><Language /></TabPanel>
        <TabPanel><WebHost /></TabPanel>
        <TabPanel><Results /></TabPanel>
      </Tabs>
    </main>
  );
};
