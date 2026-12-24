import { englishLanguageDefaults, legacyLanguageIds, languageAliases, withLanguageAliases } from "./languageDefaults";
export type { LanguageFieldName } from "./languageDefaults";

// Support existing XML IDs and older participant-facing consumers without
// duplicating translations in the canonical dictionaries.
export function languageTextUpdates(name: string, value: string): Record<string, string> {
  const pair = languageAliases.find(([legacy, current]) => legacy === name || current === name);
  return pair ? { [pair[0]]: value, [pair[1]]: value } : { [name]: value };
}

const supportedLanguageIds = new Set<string>([
  ...Object.keys(englishLanguageDefaults),
  ...legacyLanguageIds,
  ...languageAliases.map(([legacy]) => legacy),
]);

export type LanguageImportResult = {
  importedCount: number;
  ignoredIds: string[];
};

export type LoadLanguageXml = (
  entries: Readonly<Record<string, string>>,
) => LanguageImportResult;

const createLangXmlSlice = (set) => ({
  ...withLanguageAliases(englishLanguageDefaults),

  loadLanguageXml: (entries: Readonly<Record<string, string>>): LanguageImportResult => {
    const updates: Record<string, string> = {};
    const ignoredIds: string[] = [];
    let importedCount = 0;

    for (const [id, text] of Object.entries(entries)) {
      if (!supportedLanguageIds.has(id)) {
        ignoredIds.push(id);
        continue;
      }
      if (typeof text !== "string") {
        throw new TypeError("Language entries must be strings.");
      }
      updates[id] = text;
      importedCount += 1;
    }

    // Do not mark an empty or entirely unsupported import as successful.
    if (importedCount === 0) return { importedCount, ignoredIds };

    for (const [legacyId, currentId] of languageAliases) {
      const value = updates[currentId] ?? updates[legacyId];
      if (value !== undefined) {
        updates[currentId] = value;
        updates[legacyId] = value;
      }
    }

    // One state update: no subscriber can see a partially imported file.
    set(() => ({ ...updates, isLanguageXmlLoaded: true }));
    return { importedCount, ignoredIds };
  },

  /*
   ******** GENERIC STATE CHANGE  ****************** */
  setText: (stateDesig, text) => set(() => languageTextUpdates(stateDesig, text)),

  /*
   ******** SET VALUES  ****************** */
  setMobileSortSwapModalSuccessMessage: (value) => {
    set(() => ({ mobileSortSwapModalSuccessMessage: value }));
  },

  setFallbackMessage1: (value: string) => set(() => ({ fallbackMessage1: value })),
  setFallbackMessage2: (value: string) => set(() => ({ fallbackMessage2: value })),

  setRefineTitlePage: (value) => {
    set(() => ({ refineTitlePage: value }));
  },

  setDownloadResultsButtonText: (value) => {
    set(() => ({ downloadResultsButtonText: value }));
  },
  setCheckInternetMessage: (value) => {
    set(() => ({ checkInternetMessage: value }));
  },
  setEmailSubjectText: (value) => {
    set(() => ({ emailSubjectText: value }));
  },
  setSubmitFailMessage: (value) => {
    set(() => ({ submitFailMessage: value }));
  },
  setMobilePostsortPlaceholder: (value) => {
    set(() => ({ mobilePostsortPlaceholder: value }));
  },
  setMobilePresortConditionsOfInstruction: (value) => {
    set(() => ({ mobilePresortConditionsOfInstruction: value }));
  },
  setMobilePresortCompletedLabel: (value) => {
    set(() => ({ mobilePresortCompletedLabel: value }));
  },
  setMobilePresortAssignLeft: (value) => {
    set(() => ({ mobilePresortAssignLeft: value }));
  },
  setMobilePresortAssignRight: (value) => {
    set(() => ({ mobilePresortAssignRight: value }));
  },
  setMobilePresortRedoModalHead: (value) => {
    set(() => ({ mobilePresortRedoModalHead: value }));
  },
  setMobilePresortRedoModalText: (value) => {
    set(() => ({ mobilePresortRedoModalText: value }));
  },
  setMobilePresortRedoModalConfirmButton: (value) => {
    set(() => ({ mobilePresortRedoModalConfirmButton: value }));
  },
  setMobilePresortEvaluationsComplete: (value) => {
    set(() => ({ mobilePresortEvaluationsComplete: value }));
  },
  setMobilePresortHelpModalHead: (value) => {
    set(() => ({ mobilePresortHelpModalHead: value }));
  },
  setMobilePresortHelpModalText: (value) => {
    set(() => ({ mobilePresortHelpModalText: value }));
  },
  setMobilePresortFinishedModalHead: (value) => {
    set(() => ({ mobilePresortFinishedModalHead: value }));
  },
  setMobilePresortFinishedModalText: (value) => {
    set(() => ({ mobilePresortFinishedModalText: value }));
  },
  setMobilePresortProcessCompleteMessage: (value) => {
    set(() => ({ mobilePresortProcessCompleteMessage: value }));
  },
  setMobilePresortPreventNavModalHead: (value) => {
    set(() => ({ mobilePresortPreventNavModalHead: value }));
  },
  setMobilePresortPreventNavModalText: (value) => {
    set(() => ({ mobilePresortPreventNavModalText: value }));
  },
  setMobileGuidanceModalRight1Header: (value) => {
    set(() => ({ mobileGuidanceModalRight1Header: value }));
  },
  setMobileGuidanceModalRight1Text: (value) => {
    set(() => ({ mobileGuidanceModalRight1Text: value }));
  },
  setMobileGuidanceModalRight2Header: (value) => {
    set(() => ({ mobileGuidanceModalRight2Header: value }));
  },
  setMobileGuidanceModalRight2Text: (value) => {
    set(() => ({ mobileGuidanceModalRight2Text: value }));
  },
  setMobileGuidanceModalLeft1Header: (value) => {
    set(() => ({ mobileGuidanceModalLeft1Header: value }));
  },
  setMobileGuidanceModalLeft1Text: (value) => {
    set(() => ({ mobileGuidanceModalLeft1Text: value }));
  },
  setMobileGuidanceModalLeft2Header: (value) => {
    set(() => ({ mobileGuidanceModalLeft2Header: value }));
  },
  setMobileGuidanceModalLeft2Text: (value) => {
    set(() => ({ mobileGuidanceModalLeft2Text: value }));
  },
  setMobileThinScrollBottomModalHead: (value) => {
    set(() => ({ mobileThinScrollBottomModalHead: value }));
  },
  setMobileThinScrollBottomModalText: (value) => {
    set(() => ({ mobileThinScrollBottomModalText: value }));
  },
  setMobileThinConditionsOfInstruction: (value) => {
    set(() => ({ mobileThinConditionsOfInstruction: value }));
  },
  setMobileThinSelectedText: (value) => {
    set(() => languageTextUpdates("mobileThinSelectedText", value));
  },

  setMobileModalButtonCancel: (value) => {
    set(() => ({ mobileModalButtonCancel: value }));
  },
  setExpandedViewMessage: (value) => {
    set(() => ({ expandViewMessage: value }));
  },
  setMobileThinSubmitButtonText: (value) => {
    set(() => ({ mobileThinSubmitButtonText: value }));
  },
  setMobileThinHelpModalHead: (value) => {
    set(() => ({ mobileThinHelpModalHead: value }));
  },
  setMobileThinHelpModalText: (value) => {
    set(() => ({ mobileThinHelpModalText: value }));
  },
  setMobileThinPreventNavModalHead: (value) => {
    set(() => ({ mobileThinPreventNavModalHead: value }));
  },
  setMobileThinPreventNavModalText: (value) => {
    set(() => ({ mobileThinPreventNavModalText: value }));
  },
  setMobileThinProcessCompleteMessage: (value) => {
    set(() => ({ mobileThinProcessCompleteMessage: value }));
  },

  setBtnHelp: (value) => {
    set(() => ({ btnHelp: value }));
  },
  setFontSizeText: (value) => {
    set(() => ({ fontSizeText: value }));
  },
  setCardHeightText: (value) => {
    set(() => ({ cardHeightText: value }));
  },
  setBtnNext: (value) => {
    set(() => ({ btnNext: value }));
  },
  setStepCompleted: (value) => {
    set(() => languageTextUpdates("stepCompletedMessage", value));
  },
  setLoginFirst: (value) => {
    set(() => ({ logInFirst: value }));
  },
  setConsentTitleBarText: (value) => {
    set(() => ({ consentTitleBarText: value }));
  },
  setConsentText: (value) => {
    set(() => ({ consentText: value }));
  },
  setConsentHelpModalHead: (value) => {
    set(() => ({ consentHelpModalHead: value }));
  },
  setConsentHelpModalText: (value) => {
    set(() => ({ consentHelpModalText: value }));
  },
  setBtnNextConsent: (value) => {
    set(() => ({ btnNextConsent: value }));
  },
  setBtnHelpConsent: (value) => {
    set(() => ({ btnHelpConsent: value }));
  },
  setLandingHead: (value) => {
    set(() => ({ landingHead: value }));
  },
  setWelcomeText: (value) => {
    set(() => ({ welcomeText: value }));
  },
  setAccessCodeText: (value) => {
    set(() => ({ accessCodeText: value }));
  },
  setAccessInputText: (value) => {
    set(() => ({ accessInputText: value }));
  },
  setLoginSubmitButtonText: (value) => {
    set(() => ({ loginSubmitButtonText: value }));
  },
  setLoginPartIdText: (value) => {
    set(() => ({ loginPartIdText: value }));
  },
  setAccessCodeWarning: (value) => {
    set(() => ({ accessCodeWarning: value }));
  },
  setPartIdWarning: (value) => {
    set(() => ({ partIdWarning: value }));
  },
  setLoginHeaderText: (value) => {
    set(() => ({ loginHeaderText: value }));
  },
  setLoginWelcomeText: (value) => {
    set(() => ({ loginWelcomeText: value }));
  },
  setLandingHelpModalHead: (value) => {
    set(() => ({ landingHelpModalHead: value }));
  },
  setLandingHelpModalText: (value) => {
    set(() => ({ landingHelpModalText: value }));
  },
  setBtnHelpLanding: (value) => {
    set(() => ({ btnHelpLanding: value }));
  },
  setLocalHeader: (value) => {
    set(() => languageTextUpdates("localHeader", value));
  },
  setPartIdText: (value) => {
    set(() => languageTextUpdates("partIdText", value));
  },
  setUsercodeText: (value) => {
    set(() => languageTextUpdates("usercodeText", value));
  },
  setLocalStartButtonText: (value) => {
    set(() => languageTextUpdates("localStartButtonText", value));
  },
  setLocalDeleteButtonText: (value) => {
    set(() => languageTextUpdates("localDeleteButtonText", value));
  },
  setLocalDownloadButtonText: (value) => {
    set(() => languageTextUpdates("localDownloadButtonText", value));
  },
  setStoredQsortsHeaderText: (value) => {
    set(() => languageTextUpdates("storedQsortsHeaderText", value));
  },
  setLocalDeleteModalText: (value) => {
    set(() => languageTextUpdates("localDeleteModalText", value));
  },
  setLocalDeleteModalHead: (value) => {
    set(() => languageTextUpdates("localDeleteModalHead", value));
  },
  setLocalParticipantsText: (value) => {
    set(() => languageTextUpdates("localParticipantsText", value));
  },
  setLocalSaveDataButton: (value) => {
    set(() => languageTextUpdates("localSaveDataButton", value));
  },
  setLocalSubmitSuccessModalHeader: (value) => {
    set(() => languageTextUpdates("localSubmitSuccessModalHeader", value));
  },
  setLocalSubmitSuccessModalText: (value) => {
    set(() => languageTextUpdates("localSubmitSuccessModalText", value));
  },
  setReturnToLocalPanelButtonText: (value) => {
    set(() => languageTextUpdates("returnToLocalPanelButtonText", value));
  },
  setLocalSaveBeforeDeleteModalHeader: (value) => {
    set(() => languageTextUpdates("localSaveBeforeDeleteModalHeader", value));
  },
  setLocalSaveBeforeDeleteModalText: (value) => {
    set(() => languageTextUpdates("localSaveBeforeDeleteModalText", value));
  },
  setTitleBarText: (value) => {
    set(() => ({ titleBarText: value }));
  },
  setPresortAgreement: (value) => {
    set(() => ({ presortAgreement: value }));
  },
  setPresortStatements: (value) => {
    set(() => ({ presortStatements: value }));
  },
  setPresortNeutral: (value) => {
    set(() => ({ presortNeutral: value }));
  },
  setPresortDisagreement: (value) => {
    set(() => ({ presortDisagreement: value }));
  },
  setPresortImageSortInstructions: (value) => {
    set(() => ({ presortImageSortInstructions: value }));
  },
  setPresortModalHead: (value) => {
    set(() => ({ presortModalHead: value }));
  },
  setPresortModalText: (value) => {
    set(() => ({ presortModalText: value }));
  },
  setPresortPreventNavModalHead: (value) => {
    set(() => ({ presortPreventNavModalHead: value }));
  },
  setPresortPreventNavModalText: (value) => {
    set(() => ({ presortPreventNavModalText: value }));
  },
  setPresortFinishedModalHead: (value) => {
    set(() => ({ presortFinishedModalHead: value }));
  },
  setPresortFinishedModalText: (value) => {
    set(() => ({ presortFinishedModalText: value }));
  },
  setPresortOnPageInstructions: (value) => {
    set(() => ({ presortOnPageInstructions: value }));
  },
  setSortHelpModalHead: (value) => {
    set(() => ({ sortHelpModalHead: value }));
  },
  setSortHelpModalText: (value) => {
    set(() => ({ sortHelpModalText: value }));
  },
  setSortAgreement: (value) => {
    set(() => ({ sortAgreement: value }));
  },
  setSortDisagreement: (value) => {
    set(() => ({ sortDisagreement: value }));
  },
  setCondOfInst: (value) => {
    set(() => ({ condOfInst: value }));
  },
  setSortingCompleteModalHead: (value) => {
    set(() => ({ sortingCompleteModalHead: value }));
  },
  setSortingCompleteModalText: (value) => {
    set(() => ({ sortingCompleteModalText: value }));
  },
  setSortPreventNavModalHead: (value) => {
    set(() => ({ sortPreventNavModalHead: value }));
  },
  setSortPreventNavModalText: (value) => {
    set(() => ({ sortPreventNavModalText: value }));
  },
  setSortOverloadedColumnModalHead: (value) => {
    set(() => ({ sortOverloadedColumnModalHead: value }));
  },
  setSortOverloadedColumnModalText: (value) => {
    set(() => ({ sortOverloadedColumnModalText: value }));
  },
  setPostsortHeader: (value) => {
    set(() => ({ postsortHeader: value }));
  },
  setPostsortInstructions: (value) => {
    set(() => ({ postsortInstructions: value }));
  },
  setPlaceholder: (value) => {
    set(() => ({ placeholder: value }));
  },
  setPostsortAgreement: (value) => {
    set(() => ({ postsortAgreement: value }));
  },
  setPostsortDisagreement: (value) => {
    set(() => ({ postsortDisagreement: value }));
  },
  setPostsortModalHead: (value) => {
    set(() => ({ postsortModalHead: value }));
  },
  setPostsortModalText: (value) => {
    set(() => ({ postsortModalText: value }));
  },
  setPostsortPreventNavModalHead: (value) => {
    set(() => ({ postsortPreventNavModalHead: value }));
  },
  setPostsortPreventNavModalText: (value) => {
    set(() => ({ postsortPreventNavModalText: value }));
  },
  setPostsortBackButton: (value) => {
    set(() => ({ postsortBackButtonText: value }));
  },
  setSurveyHeader: (value) => {
    set(() => ({ surveyHeader: value }));
  },
  setSurveyModalHead: (value) => {
    set(() => ({ surveyModalHead: value }));
  },
  setSurveyModalText: (value) => {
    set(() => ({ surveyModalText: value }));
  },
  setSurveyPreventNavModalHead: (value) => {
    set(() => ({ surveyPreventNavModalHead: value }));
  },
  setSurveyPreventNavModalText: (value) => {
    set(() => ({ surveyPreventNavModalText: value }));
  },
  setBtnTransfer: (value) => {
    set(() => ({ btnTransfer: value }));
  },
  setTransferHead: (value) => {
    set(() => ({ transferHead: value }));
  },
  setTransferTextAbove: (value) => {
    set(() => ({ transferTextAbove: value }));
  },
  setTransferTextBelow: (value) => {
    set(() => ({ transferTextBelow: value }));
  },
  setTransferOkModalHeader: (value) => {
    set(() => ({ transferOkModalHeader: value }));
  },
  setTransferOkModalText: (value) => {
    set(() => ({ transferOkModalText: value }));
  },
  setTransferFailModalHeader: (value) => {
    set(() => ({ transferFailModalHeader: value }));
  },
  setTransferFailModalText: (value) => {
    set(() => ({ transferFailModalText: value }));
  },
  setBtnDownload: (value) => {
    set(() => ({ btnDownload: value }));
  },
  setGoodbyeMessage: (value) => {
    set(() => ({ goodbyeMessage: value }));
  },
  setEmailSubmitBtn: (value) => {
    set(() => ({ btnTransferEmail: value }));
  },
  setClipboardResults: (value) => {
    set(() => ({ clipboardResults: value }));
  },
  setClipboardEmail: (value) => {
    set(() => ({ clipboardEmail: value }));
  },
  setCopiedText: (value) => {
    set(() => ({ copiedText: value }));
  },
  setCopyFailMessage: (value) => {
    set(() => ({ copyFailMessage: value }));
  },
  setDefaultEmailClientFail: (value) => {
    set(() => ({ defaultEmailClientFail: value }));
  },
  setEmailBodyMessage: (value) => {
    set(() => ({ emailBodyMessage: value }));
  },
  setLinkingFallbackMessage: (value) => {
    set(() => languageTextUpdates("linkingFallbackMessage", value));
  },
  setLinkingBtnText: (value) => {
    set(() => languageTextUpdates("linkingBtnText", value));
  },
});

export default createLangXmlSlice;
