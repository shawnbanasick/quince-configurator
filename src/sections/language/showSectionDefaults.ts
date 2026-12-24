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
    locale = (localStorage.getItem("i18nextLng") || "en").toLowerCase();
  } catch (error) {
    console.warn("Unable to read the interface language; using English.", error);
  }
  const language = locale.startsWith("zh-")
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
      // Do not erase a field if its translation is absent.
      if (typeof value !== "string") continue;
      updates[item] = value;
      try {
        localStorage.setItem(item, value);
      } catch (error) {
        console.warn("Unable to persist default text for " + item, error);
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
    selectorArray = ["mobileWelcomeText"];

    setDefaults(selectorArray);
  }

  // section 6
  if (section === "presortDef") {
    selectorArray = [
      "logInFirst",
      "titleBarText",
      "presortStatements",
      "presortAgreement",
      "presortNeutral",
      "presortDisagreement",
      "presortImageSortInstructions",
      "presortModalHead",
      "presortModalText",
      "presortPreventNavModalHead",
      "presortPreventNavModalText",
      "presortFinishedModalHead",
      "presortFinishedModalText",
      "presortOnPageInstructions",
      "press1",
      "press2",
      "press3",
    ];

    setDefaults(selectorArray);
  }

  // section 7
  if (section === "mobilePresortDef") {
    selectorArray = [
      "mobilePresortConditionsOfInstruction",
      "mobilePresortCompletedLabel",
      "mobilePresortAssignLeft",
      "mobilePresortAssignRight",
      "mobilePresortRedoModalHead",
      "mobilePresortRedoModalText",
      "mobilePresortRedoModalConfirmButton",
      "mobilePresortEvaluationsComplete",
      "mobilePresortHelpModalHead",
      "mobilePresortHelpModalText",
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
      "initialInstructionPartNeg1",
      "initialInstructionPartNeg2",
      "currentlySelectedNumber",
      "numStatementsToSelect",
      "thinPageSubmitButton",
      "thinPageTitle",
      "thinningHelpModalHead",
      "thinningHelpModalText",
      "thinningPreventNavModalHead",
      "thinningPreventNavModalText",
      "thinningConfirmModalHead",
      "thinningConfirmModalText",
      "initialInstructionPart1",
      "initialInstructionPart2",
      "initialInstructionPart3",
      "agreeMostText",
      "agreeLeastText",
      "finalInstructions",
    ];

    setDefaults(selectorArray);
  }

  // section 9
  if (section === "mobileRefineDef") {
    selectorArray = [
      "moveTopMobileHead",
      "moveTopMobileText",
      "moveAllTopMobileText",
      "moveTopMobileButtonOK",
      "mobileModalButtonCancel",
      "mobileThinConditionsOfInstruction",
      "mobileThinSubmitButtonText",
      "mobileThinSelectedText",
      "mobileThinHelpModalHead",
      "mobileThinHelpModalText",
      "mobileThinPreventNavModalHead",
      "mobileThinPreventNavModalText",
      "mobileThinProcessCompleteMessage",
      "mobileGuidanceModalRight1Header",
      "mobileGuidanceModalRight1Text",
      "mobileGuidanceModalRight2Header",
      "mobileGuidanceModalRight2Text",
      "mobileGuidanceModalLeft1Header",
      "mobileGuidanceModalLeft1Text",
      "mobileGuidanceModalLeft2Header",
      "mobileGuidanceModalLeft2Text",
      "mobileThinScrollBottomModalHead",
      "mobileThinScrollBottomModalText",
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
      "sortingCompleteModalHead",
      "sortingCompleteModalText",
      "sortPreventNavModalHead",
      "sortPreventNavModalText",
      "sortOverloadedColumnModalHead",
      "sortOverloadedColumnModalText",
    ];

    setDefaults(selectorArray);
  }

  // section 11
  if (section === "mobileSortDef") {
    selectorArray = [
      "mobileSortSwapModalHead",
      "mobileSortSwapModalText",
      "mobileSortSwapModalConfirmButton",
      "mobileSortConditionsOfInstruction",
      "mobileSortHelpModalHead",
      "mobileSortHelpModalText",
      "mobileSortScrollBottomModalHead",
      "mobileSortScrollBottomModalText",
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
      "surveyHeader",
      "surveyModalHead",
      "surveyModalText",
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

  // section 16
  if (section === "submitDef") {
    selectorArray = [
      "btnTransfer",
      "transferHead",
      "transferTextAbove",
      "transferTextBelow",
      "transferOkModalHeader",
      "transferOkModalText",
      "transferFailModalHeader",
      "transferFailModalText",
      "goodbyeMessage",
    ];

    setDefaults(selectorArray);
  }

  // section 17
  if (section === "mobileSubmitDef") {
    selectorArray = ["mobileSortTitleBar"];

    setDefaults(selectorArray);
  }

  // section 18
  if (section === "emailDef") {
    selectorArray = [
      "checkInternetMessage",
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

  // section 19
  if (section === "linkingDef") {
    selectorArray = ["linkingFallbackMessage", "linkingBtnText"];

    setDefaults(selectorArray);
  }

  // section 20
  if (section === "localDef") {
    selectorArray = [
      "LocalHeader",
      "PartIdText",
      "UsercodeText",
      "LocalStartButtonText",
      "LocalDeleteButtonText",
      "LocalDownloadButtonText",
      "StoredQsortsHeaderText",
      "LocalDeleteModalHead",
      "LocalDeleteModalText",
      "LocalParticipantsText",
      "LocalSaveBeforeDeleteModalHeader",
      "LocalSaveBeforeDeleteModalText",
    ];

    setDefaults(selectorArray);
  }

  // section 21
  if (section === "localSubmitDef") {
    selectorArray = [
      "LocalSaveDataButton",
      "LocalSubmitSuccessModalHeader",
      "LocalSubmitSuccessModalText",
      "ReturnToLocalPanelButtonText",
    ];

    setDefaults(selectorArray);
  }
};

export default showSectionDefaults;
