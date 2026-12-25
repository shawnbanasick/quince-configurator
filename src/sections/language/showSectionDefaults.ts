import { languageTextUpdates } from "../../globalState/createLanguageXmlSlice";
import defObject from "./textareaDefaultObject";
import defObject_JA from "./textAreaDefaultObject_JA";
import defObject_DE from "./textAreaDefaultObject_DE";
import defObject_ES from "./textAreaDefaultObject_ES";
import defObject_FR from "./textAreaDefaultObject_FR";
import defObject_IT from "./textAreaDefaultObject_IT";
import defObject_KO from "./textAreaDefaultObject_KO";
import defObject_NL from "./textAreaDefaultObject_NL";
import defObject_PT from "./textAreaDefaultObject_PT";
import defObject_zhHans from "./textAreaDefaultObject_zhHans";
import defObject_zhHant from "./textAreaDefaultObject_zhHant";
import { useStore } from "../../globalState/useStore";

const defaultFactories: Record<string, () => Record<string, unknown>> = {
  en: defObject,
  ja: defObject_JA,
  de: defObject_DE,
  es: defObject_ES,
  fr: defObject_FR,
  it: defObject_IT,
  ko: defObject_KO,
  nl: defObject_NL,
  pt: defObject_PT,
  "zh-hans": defObject_zhHans,
  "zh-hant": defObject_zhHant,
};

const showSectionDefaults = (section: string) => {
  let locale = "en";
  try {
    locale = (localStorage.getItem("i18nextLng") || "en").trim().toLowerCase().replace(/_/g, "-");
  } catch (error) {
    console.warn("Unable to read the interface language; using English.", error);
  }
  const language = (locale === "zh" || locale.startsWith("zh-"))
    ? (/^zh-(hant|tw|hk|mo)(-|$)/.test(locale) ? "zh-hant" : "zh-hans")
    : locale.split("-")[0];
  const factory = Object.prototype.hasOwnProperty.call(defaultFactories, language)
    ? defaultFactories[language]
    : defObject;
  const defObj = factory();
  let selectorArray: string[] = [];

  const setDefaults = (array: readonly string[]) => {
    const updates: Record<string, string> = {};
    for (const item of array) {
      const value = defObj[item];
      if (typeof value !== "string") continue;
      const changes = languageTextUpdates(item, value);
      Object.assign(updates, changes);
      for (const [name, text] of Object.entries(changes)) {
        try {
          localStorage.setItem(name, text);
        } catch (error) {
          console.warn("Unable to persist default text for " + name, error);
        }
      }
    }
    if (Object.keys(updates).length) useStore.setState(updates);
  };

  // section 1
  if (section === "multipleScreens") {
    selectorArray = [
      "btnHelp",
      "fontSizeText",
      "cardHeightText",
      "btnNext",
      "stepCompletedMessage",
      "screenOrientationText",
      "mobileTextSize",
      "mobileViewSize",
      "mobileModalButtonCancel",
      "expandViewMessage",
    ];

    setDefaults(selectorArray);
  }

  if (section === "mobilePreventDef") {
    selectorArray = ["preventMobileTitle", "preventMobileMessage"];

    setDefaults(selectorArray);
  }

  // section 2
  if (section === "consentDef") {
    selectorArray = [
      "consentTitleBarText",
      "consentText",
      "consentHelpModalHead",
      "consentHelpModalText",
      "btnNextConsent",
      "btnHelpConsent",
    ];

    setDefaults(selectorArray);
  }

  // section 3
  if (section === "accessDef") {
    selectorArray = [
      "loginWelcomeText",
      "loginHeaderText",
      "loginPartIdText",
      "accessCodeText",
      "accessInputText",
      "partIdWarning",
      "accessCodeWarning",
      "loginSubmitButtonText",
    ];

    setDefaults(selectorArray);
  }

  // section 4
  if (section === "welcomeDef") {
    selectorArray = [
      "landingHead",
      "welcomeText",
      "landingHelpModalHead",
      "landingHelpModalText",
      "btnNextLanding",
      "btnHelpLanding",
    ];

    setDefaults(selectorArray);
  }

  // section 5
  if (section === "mobileWelcomeDef") {
    selectorArray = [
      "mobileWelcomeText",
    ];

    setDefaults(selectorArray);
  }

  // section 6
  if (section === "presortDef") {
    selectorArray = [
      "logInFirst",
      "titleBarText",
      "presortAgreement",
      "press3",
      "presortNeutral",
      "press2",
      "presortDisagreement",
      "press1",
      "presortStatements",
      "presortOnPageInstructions",
      "presortModalHead",
      "presortModalText",
      "presortPreventNavModalHead",
      "presortPreventNavModalText",
      "presortFinishedModalHead",
      "presortFinishedModalText",
      "presortImageSortInstructions",
    ];

    setDefaults(selectorArray);
  }

  // section 7
  if (section === "mobilePresortDef") {
    selectorArray = [
      "mobilePresortHelpModalHead",
      "mobilePresortHelpModalText",
      "mobilePresortConditionsOfInstruction",
      "mobilePresortCompletedLabel",
      "mobilePresortAssignLeft",
      "mobilePresortAssignRight",
      "mobilePresortRedoModalHead",
      "mobilePresortRedoModalConfirmButton",
      "mobilePresortEvaluationsComplete",
      "mobilePresortFinishedModalHead",
      "mobilePresortFinishedModalText",
      "mobilePresortPreventNavModalHead",
      "mobilePresortPreventNavModalText",
      "mobilePresortProcessCompleteMessage",
    ];

    setDefaults(selectorArray);
  }

  // section 8
  if (section === "refineDef") {
    selectorArray = [
      "thinningHelpModalHead",
      "thinningHelpModalText",
      "thinPageTitle",
      "thinPageSubmitButton",
      "numStatementsToSelect",
      "currentlySelectedNumber",
      "initialInstructionPart1",
      "initialInstructionPart2",
      "initialInstructionPart3",
      "initialInstructionPartNeg1",
      "initialInstructionPartNeg2",
      "finalInstructions",
      "thinningPreventNavModalHead",
      "thinningPreventNavModalText",
    ];

    setDefaults(selectorArray);
  }

  // section 9
  if (section === "mobileRefineDef") {
    selectorArray = [
      "mobileThinHelpModalHead",
      "mobileThinHelpModalText",
      "mobileThinConditionsOfInstruction",
      "mobileThinSelectedText",
      "mobileThinSubmitButtonText",
      "mobileGuidanceModalRight1Header",
      "mobileGuidanceModalRight1Text",
      "mobileGuidanceModalLeft1Header",
      "mobileGuidanceModalLeft1Text",
      "mobileGuidanceModalRight2Header",
      "mobileGuidanceModalRight2Text",
      "mobileGuidanceModalLeft2Header",
      "mobileGuidanceModalLeft2Text",
      "mobileThinScrollBottomModalHead",
      "mobileThinScrollBottomModalText",
      "moveTopMobileHead",
      "moveAllTopMobileText",
      "moveTopMobileButtonOK",
      "mobileThinPreventNavModalHead",
      "mobileThinPreventNavModalText",
      "mobileThinProcessCompleteMessage",
    ];

    setDefaults(selectorArray);
  }

  // section 10
  if (section === "sortDef") {
    selectorArray = [
      "sortHelpModalHead",
      "sortHelpModalText",
      "sortAgreement",
      "sortDisagreement",
      "condOfInst",
      "sortOverloadedColumnModalHead",
      "sortOverloadedColumnModalText",
    ];

    setDefaults(selectorArray);
  }

  // section 11
  if (section === "mobileSortDef") {
    selectorArray = [
      "mobileSortHelpModalHead",
      "mobileSortHelpModalText",
      "mobileSortConditionsOfInstruction",
      "mobileSortScrollBottomModalHead",
      "mobileSortScrollBottomModalText",
      "mobileSortSwapModalHead",
      "mobileSortSwapModalConfirmButton",
      "mobileSortSwapModalSuccessMessage",
    ];

    setDefaults(selectorArray);
  }

  // section 12
  if (section === "postsortDef") {
    selectorArray = [
      "postsortHeader",
      "postsortInstructions",
      "placeholder",
      "postsortPlacedOn",
      "postsortAgreement",
      "postsortDisagreement",
      "postsortModalHead",
      "postsortModalText",
      "postsortPreventNavModalHead",
      "postsortPreventNavModalText",
      "postsortBackButtonText",
    ];

    setDefaults(selectorArray);
  }

  // section 13
  if (section === "mobilePostsortDef") {
    selectorArray = [
      "mobilePostsortPreventNavModalHead",
      "mobilePostsortPreventNavModalText",
      "mobilePostsortSortbarText",
      "mobilePostsortPlaceholder",
      "mobilePostsortHelpModalHead",
      "mobilePostsortHelpModalText",
    ];

    setDefaults(selectorArray);
  }

  // section 14
  if (section === "surveyDef") {
    selectorArray = [
      "surveyModalHead",
      "surveyModalText",
      "surveyHeader",
      "surveyPreventNavModalHead",
      "surveyPreventNavModalText",
    ];

    setDefaults(selectorArray);
  }

  // section 15
  if (section === "mobileSurveyDef") {
    selectorArray = ["mobileSurveyHelpModalHead", "mobileSurveyHelpModalText"];

    setDefaults(selectorArray);
  }

  // XML section 17
  if (section === "submitDef") {
    selectorArray = [
      "transferHead",
      "transferTextAbove",
      "btnTransfer",
      "transferTextBelow",
      "fallbackMessage1",
      "transferOkModalHeader",
      "transferOkModalText",
      "transferFailModalHeader",
      "transferFailModalText",
      "fallbackMessage",
      "btnDownload",
    ];

    setDefaults(selectorArray);
  }

  // XML section 18
  if (section === "mobileSubmitDef") {
    selectorArray = [
      "mobileSortTitleBar",
      "checkInternetMessage",
    ];

    setDefaults(selectorArray);
  }

  // XML section 20
  if (section === "emailDef") {
    selectorArray = [
      "fallbackMessage2",
      "unableToConnect",
      "submitFailMessage2",
      "clipboardResults",
      "copiedText",
      "submitFailMessage",
      "btnTransferEmail",
      "submitFailMessage3",
      "downloadResultsButtonText",
      "emailSubjectText",
    ];

    setDefaults(selectorArray);
  }

  // XML section 22
  if (section === "linkingDef") {
    selectorArray = [
      "linkingFallbackMessage",
      "linkingBtnText",
    ];

    setDefaults(selectorArray);
  }

  // XML section 19
  if (section === "goodbyeDef") {
    selectorArray = [
      "goodbyeMessage",
    ];

    setDefaults(selectorArray);
  }

  // XML section 21
  if (section === "mobileFallbackDef") {
    selectorArray = [
      "recoveryIntro",
      "mobileDownloadResultsButtonText",
      "alternativeMethod1",
      "recoveryShareStep1",
      "recoveryEmailCopied",
      "recoveryShareStep2",
      "recoveryShareStepsHint",
      "alternativeMethod2",
      "mobileClipboardResults",
      "recoveryOpenEmail",
      "recoveryPasteHint",
      "recoveryKeepPageOpen",
    ];

    setDefaults(selectorArray);
  }

  // XML section 23 (programmatic only)
  if (section === "errorMessagesDef") {
    selectorArray = [
      "submissionUncertainHeading",
      "recoveryUncertainNotice",
      "recoveryNoResults",
      "recoveryDownloadRequested",
      "downloadRecoveryError",
      "recoverySendEmail",
      "recoveryPrefilledEmailHint",
      "recoveryShareFile",
      "recoveryShareHint",
      "recoveryShareReturned",
      "recoveryShareError",
      "recoveryResultsCopied",
      "recoveryEmailOpened",
      "invalidResearcherEmail",
      "recoveryEmailUnavailable",
    ];

    setDefaults(selectorArray);
  }

  // XML section 24 (programmatic only)
  if (section === "localDef") {
    selectorArray = [
      "localHeader",
      "partIdText",
      "usercodeText",
      "localStartButtonText",
      "localDeleteButtonText",
      "localDownloadButtonText",
      "storedQsortsHeaderText",
      "localDeleteModalHead",
      "localDeleteModalText",
      "localParticipantsText",
      "localSaveBeforeDeleteModalHeader",
      "localSaveBeforeDeleteModalText",
    ];

    setDefaults(selectorArray);
  }

  // XML section 24 (programmatic only)
  if (section === "localSubmitDef") {
    selectorArray = [
      "localSaveDataButton",
      "localSubmitSuccessModalHeader",
      "localSubmitSuccessModalText",
      "returnToLocalPanelButtonText",
    ];

    setDefaults(selectorArray);
  }
};

export default showSectionDefaults;
