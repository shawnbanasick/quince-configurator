import { languageTextUpdates } from "../../globalState/createLanguageXmlSlice";
import { useStore } from "../../globalState/useStore.js";

const clearFields = (fields: readonly string[]) => {
  const updates: Record<string, string> = {};
  for (const item of fields) {
    const changes = languageTextUpdates(item, "");
    Object.assign(updates, changes);
    for (const [name, text] of Object.entries(changes)) {
      try {
        localStorage.setItem(name, text);
      } catch (error) {
        console.warn("Unable to persist cleared text for " + name, error);
      }
    }
  }
  if (Object.keys(updates).length) useStore.setState(updates);
};

const clearSection = (section: string) => {
  let selectorArray: string[] = [];

  // section 1
  if (section === "multipleClear") {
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

    clearFields(selectorArray);
  }

  // section 2
  if (section === "mobilePreventClear") {
    selectorArray = ["preventMobileTitle", "preventMobileMessage"];

    clearFields(selectorArray);
  }

  // section 2
  if (section === "consentClear") {
    selectorArray = [
      "consentTitleBarText",
      "consentText",
      "consentHelpModalHead",
      "consentHelpModalText",
      "btnNextConsent",
      "btnHelpConsent",
    ];

    clearFields(selectorArray);
  }

  // section 3
  if (section === "accessClear") {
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

    clearFields(selectorArray);
  }

  // section 4
  if (section === "welcomeClear") {
    selectorArray = [
      "landingHead",
      "welcomeText",
      "landingHelpModalHead",
      "landingHelpModalText",
      "btnNextLanding",
      "btnHelpLanding",
    ];

    clearFields(selectorArray);
  }

  // section 5
  if (section === "mobileWelcomeClear") {
    selectorArray = [
      "mobileWelcomeText",
    ];

    clearFields(selectorArray);
  }

  // section 6
  if (section === "presortClear") {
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

    clearFields(selectorArray);
  }

  // section 7
  if (section === "mobilePresortClear") {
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

    clearFields(selectorArray);
  }

  // section 8
  if (section === "refineClear") {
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

    clearFields(selectorArray);
  }

  // section 9
  if (section === "mobileRefineClear") {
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

    clearFields(selectorArray);
  }

  // section 10
  if (section === "sortClear") {
    selectorArray = [
      "sortHelpModalHead",
      "sortHelpModalText",
      "sortAgreement",
      "sortDisagreement",
      "condOfInst",
      "sortOverloadedColumnModalHead",
      "sortOverloadedColumnModalText",
    ];

    clearFields(selectorArray);
  }

  // section 11
  if (section === "mobileSortClear") {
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

    clearFields(selectorArray);
  }

  // section 12
  if (section === "postsortClear") {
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

    clearFields(selectorArray);
  }

  // section 13
  if (section === "mobilePostsortClear") {
    selectorArray = [
      "mobilePostsortPreventNavModalHead",
      "mobilePostsortPreventNavModalText",
      "mobilePostsortSortbarText",
      "mobilePostsortPlaceholder",
      "mobilePostsortHelpModalHead",
      "mobilePostsortHelpModalText",
    ];

    clearFields(selectorArray);
  }

  // section 14
  if (section === "surveyClear") {
    selectorArray = [
      "surveyModalHead",
      "surveyModalText",
      "surveyHeader",
      "surveyPreventNavModalHead",
      "surveyPreventNavModalText",
    ];

    clearFields(selectorArray);
  }

  // section 15
  if (section === "mobileSurveyClear") {
    selectorArray = ["mobileSurveyHelpModalHead", "mobileSurveyHelpModalText"];

    clearFields(selectorArray);
  }

  // XML section 17
  if (section === "submitClear") {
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

    clearFields(selectorArray);
  }

  // XML section 18
  if (section === "mobileSubmitClear") {
    selectorArray = [
      "mobileSortTitleBar",
      "checkInternetMessage",
    ];

    clearFields(selectorArray);
  }

  // XML section 20
  if (section === "emailClear") {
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

    clearFields(selectorArray);
  }

  // XML section 22
  if (section === "linkingClear") {
    selectorArray = [
      "linkingFallbackMessage",
      "linkingBtnText",
    ];

    clearFields(selectorArray);
  }

  // XML section 19
  if (section === "goodbyeClear") {
    selectorArray = [
      "goodbyeMessage",
    ];

    clearFields(selectorArray);
  }

  // XML section 21
  if (section === "mobileFallbackClear") {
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

    clearFields(selectorArray);
  }

  // XML section 23 (programmatic only)
  if (section === "errorMessagesClear") {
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

    clearFields(selectorArray);
  }

  // XML section 24 (programmatic only)
  if (section === "localClear") {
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

    clearFields(selectorArray);
  }

  // XML section 24 (programmatic only)
  if (section === "localSubmitClear") {
    selectorArray = [
      "localSaveDataButton",
      "localSubmitSuccessModalHeader",
      "localSubmitSuccessModalText",
      "returnToLocalPanelButtonText",
    ];

    clearFields(selectorArray);
  }
};

export default clearSection;
