import React from "react";
import { useTranslation } from "react-i18next";
import { useStore } from "../../globalState/useStore";
import { BooleanToggle } from "../utils/BooleanToggle";

interface State {
  showConsentPage: boolean;
  setShowConsentPage: (value: boolean) => void;
  showConsentPageHelpModal: boolean;
  setShowConsentPageHelpModal: (value: boolean) => void;
}

const getShowConsentPage = (state: State) => state.showConsentPage;
const getSetShowConsentPage = (state: State) => state.setShowConsentPage;
const getShowConsentPageHelpModal = (state: State) => state.showConsentPageHelpModal;
const getSetShowConsentPageHelpModal = (state: State) => state.setShowConsentPageHelpModal;

const Config6ConsentPageOptions: React.FC = () => {
  const showConsentPage = useStore(getShowConsentPage);
  const setShowConsentPage = useStore(getSetShowConsentPage);
  const showConsentPageHelpModal = useStore(getShowConsentPageHelpModal);
  const setShowConsentPageHelpModal = useStore(getSetShowConsentPageHelpModal);
  const { t } = useTranslation();

  return (
    <div className="flex flex-col pt-6 pb-2 p-2 outline-2 outline-zinc-600 hover:bg-gray-100 hover:outline hover:rounded-md">
      <span className="mt-3 text-lg font-title font-semibold">6. {t("consentPageOptions")}</span>

      <BooleanToggle
        label={`6a. ${t("showConsentPage")}:`}
        name="showConsentPage"
        value={showConsentPage}
        onChange={setShowConsentPage}
      />
      <BooleanToggle
        label={`6b. ${t("showConsentPageHelpModal")}:`}
        name="showConsentPageHelpModal"
        value={showConsentPageHelpModal}
        onChange={setShowConsentPageHelpModal}
      />
    </div>
  );
};

export { Config6ConsentPageOptions };
