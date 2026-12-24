import encodeHTML, { escapeXmlText, assertXmlText } from "../utils/encodeHTML";
import { useStore } from "../../globalState/useStore.js";
import {
  englishLanguageDefaults,
  legacyLanguageIds,
  type LanguageFieldName,
} from "../../globalState/languageDefaults";

type LegacyId = (typeof legacyLanguageIds)[number];
type LanguageExportState = Partial<Record<LanguageFieldName | LegacyId, string>> & {
  studyTitle?: string | null;
  xmlFileVersion?: string | number | null;
  xmlIterationDate?: string | number | null;
};

type ExportEntry = {
  order: string;
  id: string;
  key: LanguageFieldName | LegacyId;
  // Historical IDs not initialized in the current slice.
  legacy?: true;
  // Export additional historical fields only if they were supplied/imported.
  optional?: true;
  fallback?: string;
};

type ExportSection = { heading: string; entries: readonly ExportEntry[] };

// Stable XML order values and on-wire IDs are retained for older KADE versions.
// The two historical linking IDs intentionally differ from their state keys.
export const languageExportSections = [
  { heading: "1. MULTIPLE SCREENS AND FOOTER", entries: [
    { order: "1-1", id: "btnHelp", key: "btnHelp" },
    { order: "1-2", id: "fontSizeText", key: "fontSizeText" },
    { order: "1-3", id: "cardHeightText", key: "cardHeightText" },
    { order: "1-4", id: "btnNext", key: "btnNext" },
    { order: "1-5", id: "stepCompletedMessage", key: "stepCompletedMessage" },
    { order: "1-6", id: "screenOrientationText", key: "screenOrientationText" },
    { order: "1-7", id: "mobileTextSize", key: "mobileTextSize" },
    { order: "1-8", id: "mobileViewSize", key: "mobileViewSize" },
    { order: "1-9", id: "mobileModalButtonCancel", key: "mobileModalButtonCancel" },
    { order: "1-10", id: "expandViewMessage", key: "expandViewMessage" },
  ] },
  { heading: "2. PREVENT MOBILE ACCESS SCREEN", entries: [
    { order: "2-1", id: "preventMobileTitle", key: "preventMobileTitle" },
    { order: "2-2", id: "preventMobileMessage", key: "preventMobileMessage" },
  ] },
  { heading: "3. CONSENT SCREEN", entries: [
    { order: "3-1", id: "consentTitleBarText", key: "consentTitleBarText" },
    { order: "3-2", id: "consentText", key: "consentText" },
    { order: "3-3", id: "consentHelpModalHead", key: "consentHelpModalHead" },
    { order: "3-4", id: "consentHelpModalText", key: "consentHelpModalText" },
    { order: "3-5", id: "btnHelpConsent", key: "btnHelpConsent" },
    { order: "3-6", id: "btnNextConsent", key: "btnNextConsent" },
  ] },
  { heading: "4. ACCESS CONTROL - only displayed if access is restricted", entries: [
    { order: "4-1", id: "loginWelcomeText", key: "loginWelcomeText" },
    { order: "4-2", id: "loginHeaderText", key: "loginHeaderText" },
    { order: "4-3", id: "loginPartIdText", key: "loginPartIdText" },
    { order: "4-4", id: "accessCodeText", key: "accessCodeText" },
    { order: "4-5", id: "accessInputText", key: "accessInputText" },
    { order: "4-6", id: "partIdWarning", key: "partIdWarning" },
    { order: "4-7", id: "accessCodeWarning", key: "accessCodeWarning" },
    { order: "4-8", id: "loginSubmitButtonText", key: "loginSubmitButtonText" },
  ] },
  { heading: "5. WELCOME (LANDING) SCREEN", entries: [
    { order: "5-1", id: "landingHead", key: "landingHead" },
    { order: "5-2", id: "welcomeText", key: "welcomeText" },
    { order: "5-3", id: "landingHelpModalHead", key: "landingHelpModalHead" },
    { order: "5-4", id: "landingHelpModalText", key: "landingHelpModalText" },
    { order: "5-5", id: "btnHelpLanding", key: "btnHelpLanding" },
    { order: "5-6", id: "btnNextLanding", key: "btnNextLanding" },
  ] },
  { heading: "6. MOBILE WELCOME (LANDING) SCREEN", entries: [
    { order: "6-1", id: "mobileWelcomeText", key: "mobileWelcomeText" },
    { order: "6-2", id: "mobileWelcomeHelpModalHead", key: "mobileWelcomeHelpModalHead" },
    { order: "6-3", id: "mobileWelcomeHelpModalText", key: "mobileWelcomeHelpModalText" },
    { order: "6-4", id: "btnNextMobileWelcome", key: "btnNextMobileWelcome" },
    { order: "6-5", id: "btnHelpMobileWelcome", key: "btnHelpMobileWelcome" },
  ] },
  { heading: "7. PRESORT: rough sorting into three piles", entries: [
    { order: "7-1", id: "logInFirst", key: "logInFirst" },
    { order: "7-2", id: "titleBarText", key: "titleBarText" },
    { order: "7-3", id: "presortAgreement", key: "presortAgreement" },
    { order: "7-3b", id: "press3", key: "press3" },
    { order: "7-4", id: "presortNeutral", key: "presortNeutral" },
    { order: "7-4b", id: "press2", key: "press2" },
    { order: "7-5", id: "presortDisagreement", key: "presortDisagreement" },
    { order: "7-5b", id: "press1", key: "press1" },
    { order: "7-6", id: "presortStatements", key: "presortStatements" },
    { order: "7-7", id: "presortOnPageInstructions", key: "presortOnPageInstructions" },
    { order: "7-8", id: "presortModalHead", key: "presortModalHead" },
    { order: "7-9", id: "presortModalText", key: "presortModalText" },
    { order: "7-10", id: "presortPreventNavModalHead", key: "presortPreventNavModalHead" },
    { order: "7-11", id: "presortPreventNavModalText", key: "presortPreventNavModalText" },
    { order: "7-12", id: "presortFinishedModalHead", key: "presortFinishedModalHead" },
    { order: "7-13", id: "presortFinishedModalText", key: "presortFinishedModalText" },
    { order: "7-14", id: "presortImageSortInstructions", key: "presortImageSortInstructions" },
  ] },
  { heading: "8. MOBILE PRESORT", entries: [
    { order: "8-1", id: "mobilePresortHelpModalHead", key: "mobilePresortHelpModalHead" },
    { order: "8-2", id: "mobilePresortHelpModalText", key: "mobilePresortHelpModalText" },
    { order: "8-3", id: "mobilePresortConditionsOfInstruction", key: "mobilePresortConditionsOfInstruction" },
    { order: "8-4", id: "mobilePresortCompletedLabel", key: "mobilePresortCompletedLabel" },
    { order: "8-5", id: "mobilePresortAssignLeft", key: "mobilePresortAssignLeft" },
    { order: "8-6", id: "mobilePresortAssignRight", key: "mobilePresortAssignRight" },
    { order: "8-7", id: "mobilePresortRedoModalHead", key: "mobilePresortRedoModalHead" },
    { order: "8-8", id: "mobilePresortRedoModalConfirmButton", key: "mobilePresortRedoModalConfirmButton" },
    { order: "8-9", id: "mobilePresortEvaluationsComplete", key: "mobilePresortEvaluationsComplete" },
    { order: "8-10", id: "mobilePresortFinishedModalHead", key: "mobilePresortFinishedModalHead" },
    { order: "8-11", id: "mobilePresortFinishedModalText", key: "mobilePresortFinishedModalText" },
    { order: "8-12", id: "mobilePresortPreventNavModalHead", key: "mobilePresortPreventNavModalHead" },
    { order: "8-13", id: "mobilePresortPreventNavModalText", key: "mobilePresortPreventNavModalText" },
    { order: "8-14", id: "mobilePresortProcessCompleteMessage", key: "mobilePresortProcessCompleteMessage" },
    { order: "8-15", id: "mobilePresortRedoModalText", key: "mobilePresortRedoModalText" },
  ] },
  { heading: "9. THINNING", entries: [
    { order: "9-1", id: "thinningHelpModalHead", key: "thinningHelpModalHead" },
    { order: "9-2", id: "thinningHelpModalText", key: "thinningHelpModalText" },
    { order: "9-3", id: "thinPageTitle", key: "thinPageTitle" },
    { order: "9-4", id: "thinPageSubmitButton", key: "thinPageSubmitButton" },
    { order: "9-5", id: "numStatementsToSelect", key: "numStatementsToSelect" },
    { order: "9-6", id: "currentlySelectedNumber", key: "currentlySelectedNumber" },
    { order: "9-7", id: "initialInstructionPart1", key: "initialInstructionPart1" },
    { order: "9-8", id: "initialInstructionPart2", key: "initialInstructionPart2" },
    { order: "9-9", id: "initialInstructionPart3", key: "initialInstructionPart3" },
    { order: "9-10", id: "initialInstructionPartNeg1", key: "initialInstructionPartNeg1" },
    { order: "9-11", id: "initialInstructionPartNeg2", key: "initialInstructionPartNeg2" },
    { order: "9-12", id: "finalInstructions", key: "finalInstructions" },
    { order: "9-13", id: "thinningPreventNavModalHead", key: "thinningPreventNavModalHead" },
    { order: "9-14", id: "thinningPreventNavModalText", key: "thinningPreventNavModalText" },
    { order: "9-15", id: "thinningConfirmModalHead", key: "thinningConfirmModalHead", legacy: true, optional: true },
    { order: "9-16", id: "thinningConfirmModalText", key: "thinningConfirmModalText", legacy: true, optional: true },
    { order: "9-17", id: "agreeMostText", key: "agreeMostText", legacy: true, optional: true },
    { order: "9-18", id: "agreeLeastText", key: "agreeLeastText", legacy: true, optional: true },
  ] },
  { heading: "10. MOBILE THINNING", entries: [
    { order: "10-1", id: "mobileThinHelpModalHead", key: "mobileThinHelpModalHead" },
    { order: "10-2", id: "mobileThinHelpModalText", key: "mobileThinHelpModalText" },
    { order: "10-3", id: "mobileThinConditionsOfInstruction", key: "mobileThinConditionsOfInstruction" },
    { order: "10-4", id: "mobileThinSelectedText", key: "mobileThinSelectedText" },
    { order: "10-5", id: "mobileThinSubmitButtonText", key: "mobileThinSubmitButtonText" },
    { order: "10-6", id: "mobileGuidanceModalRight1Header", key: "mobileGuidanceModalRight1Header" },
    { order: "10-7", id: "mobileGuidanceModalRight1Text", key: "mobileGuidanceModalRight1Text" },
    { order: "10-8", id: "mobileGuidanceModalLeft1Header", key: "mobileGuidanceModalLeft1Header" },
    { order: "10-9", id: "mobileGuidanceModalLeft1Text", key: "mobileGuidanceModalLeft1Text" },
    { order: "10-10", id: "mobileGuidanceModalRight2Header", key: "mobileGuidanceModalRight2Header" },
    { order: "10-11", id: "mobileGuidanceModalRight2Text", key: "mobileGuidanceModalRight2Text" },
    { order: "10-12", id: "mobileGuidanceModalLeft2Header", key: "mobileGuidanceModalLeft2Header" },
    { order: "10-13", id: "mobileGuidanceModalLeft2Text", key: "mobileGuidanceModalLeft2Text" },
    { order: "10-14", id: "mobileThinScrollBottomModalHead", key: "mobileThinScrollBottomModalHead" },
    { order: "10-15", id: "mobileThinScrollBottomModalText", key: "mobileThinScrollBottomModalText" },
    { order: "10-16", id: "moveTopMobileHead", key: "moveTopMobileHead" },
    { order: "10-17", id: "moveAllTopMobileText", key: "moveAllTopMobileText" },
    { order: "10-18", id: "moveTopMobileButtonOK", key: "moveTopMobileButtonOK" },
    { order: "10-19", id: "mobileThinPreventNavModalHead", key: "mobileThinPreventNavModalHead" },
    { order: "10-20", id: "mobileThinPreventNavModalText", key: "mobileThinPreventNavModalText" },
    { order: "10-21", id: "mobileThinProcessCompleteMessage", key: "mobileThinProcessCompleteMessage" },
    { order: "10-22", id: "moveTopMobileText", key: "moveTopMobileText" },
  ] },
  { heading: "11. SORT", entries: [
    { order: "11-1", id: "sortHelpModalHead", key: "sortHelpModalHead" },
    { order: "11-2", id: "sortHelpModalText", key: "sortHelpModalText" },
    { order: "11-3", id: "sortAgreement", key: "sortAgreement" },
    { order: "11-4", id: "sortDisagreement", key: "sortDisagreement" },
    { order: "11-5", id: "condOfInst", key: "condOfInst" },
    { order: "11-6", id: "sortOverloadedColumnModalHead", key: "sortOverloadedColumnModalHead" },
    { order: "11-7", id: "sortOverloadedColumnModalText", key: "sortOverloadedColumnModalText" },
    { order: "11-8", id: "sortingCompleteModalHead", key: "sortingCompleteModalHead", legacy: true, optional: true },
    { order: "11-9", id: "sortingCompleteModalText", key: "sortingCompleteModalText", legacy: true, optional: true },
    { order: "11-10", id: "sortPreventNavModalHead", key: "sortPreventNavModalHead", legacy: true, optional: true },
    { order: "11-11", id: "sortPreventNavModalText", key: "sortPreventNavModalText", legacy: true, optional: true },
  ] },
  { heading: "12. MOBILE SORT", entries: [
    { order: "12-1", id: "mobileSortHelpModalHead", key: "mobileSortHelpModalHead" },
    { order: "12-2", id: "mobileSortHelpModalText", key: "mobileSortHelpModalText" },
    { order: "12-3", id: "mobileSortConditionsOfInstruction", key: "mobileSortConditionsOfInstruction" },
    { order: "12-4", id: "mobileSortScrollBottomModalHead", key: "mobileSortScrollBottomModalHead" },
    { order: "12-5", id: "mobileSortScrollBottomModalText", key: "mobileSortScrollBottomModalText" },
    { order: "12-6", id: "mobileSortSwapModalHead", key: "mobileSortSwapModalHead" },
    { order: "12-7", id: "mobileSortSwapModalConfirmButton", key: "mobileSortSwapModalConfirmButton" },
    { order: "12-8", id: "mobileSortSwapModalSuccessMessage", key: "mobileSortSwapModalSuccessMessage" },
    { order: "12-9", id: "mobileSortSwapModalText", key: "mobileSortSwapModalText" },
  ] },
  { heading: "13. POSTSORT: comments - only displayed if showStep3 = TRUE in config.xml", entries: [
    { order: "13-1", id: "postsortModalHead", key: "postsortModalHead" },
    { order: "13-2", id: "postsortModalText", key: "postsortModalText" },
    { order: "13-3", id: "postsortHeader", key: "postsortHeader" },
    { order: "13-4", id: "postsortInstructions", key: "postsortInstructions" },
    { order: "13-5", id: "placeholder", key: "placeholder" },
    { order: "13-6", id: "postsortPlacedOn", key: "postsortPlacedOn" },
    { order: "13-7", id: "postsortAgreement", key: "postsortAgreement" },
    { order: "13-8", id: "postsortDisagreement", key: "postsortDisagreement" },
    { order: "13-9", id: "postsortBackButtonText", key: "postsortBackButtonText" },
    { order: "13-10", id: "postsortPreventNavModalHead", key: "postsortPreventNavModalHead" },
    { order: "13-11", id: "postsortPreventNavModalText", key: "postsortPreventNavModalText" },
  ] },
  { heading: "14. MOBILE POSTSORT: comments - only displayed if showStep3 = TRUE in config.xml", entries: [
    { order: "14-1", id: "mobilePostsortHelpModalHead", key: "mobilePostsortHelpModalHead" },
    { order: "14-2", id: "mobilePostsortHelpModalText", key: "mobilePostsortHelpModalText" },
    { order: "14-3", id: "mobilePostsortSortbarText", key: "mobilePostsortSortbarText" },
    { order: "14-4", id: "mobilePostsortPlaceholder", key: "mobilePostsortPlaceholder" },
    { order: "14-5", id: "mobilePostsortPreventNavModalHead", key: "mobilePostsortPreventNavModalHead" },
    { order: "14-6", id: "mobilePostsortPreventNavModalText", key: "mobilePostsortPreventNavModalText" },
  ] },
  { heading: "15. SURVEY: Additional questions, only displayed if showStep4 == TRUE", entries: [
    { order: "15-1", id: "surveyModalHead", key: "surveyModalHead" },
    { order: "15-2", id: "surveyModalText", key: "surveyModalText" },
    { order: "15-3", id: "surveyHeader", key: "surveyHeader" },
    { order: "15-4", id: "surveyPreventNavModalHead", key: "surveyPreventNavModalHead" },
    { order: "15-5", id: "surveyPreventNavModalText", key: "surveyPreventNavModalText" },
  ] },
  { heading: "16. MOBILE SURVEY: Additional questions, only displayed if showStep4 == true", entries: [
    { order: "16-1", id: "mobileSurveyHelpModalHead", key: "mobileSurveyHelpModalHead" },
    { order: "16-2", id: "mobileSurveyHelpModalText", key: "mobileSurveyHelpModalText" },
  ] },
  { heading: "17. SUBMIT", entries: [
    { order: "17-1", id: "btnTransfer", key: "btnTransfer" },
    { order: "17-2", id: "transferHead", key: "transferHead" },
    { order: "17-3", id: "transferTextAbove", key: "transferTextAbove" },
    { order: "17-4", id: "transferTextBelow", key: "transferTextBelow" },
    { order: "17-5", id: "transferOkModalHeader", key: "transferOkModalHeader", legacy: true },
    { order: "17-6", id: "transferOkModalText", key: "transferOkModalText", legacy: true },
    { order: "17-7", id: "transferFailModalHeader", key: "transferFailModalHeader", legacy: true },
    { order: "17-8", id: "transferFailModalText", key: "transferFailModalText", legacy: true },
    { order: "17-9", id: "fallbackMessage", key: "fallbackMessage", legacy: true, fallback: "Fallback Message" },
    { order: "17-10", id: "btnDownload", key: "btnDownload", legacy: true, fallback: "Download Results" },
    { order: "17-11", id: "goodbyeMessage", key: "goodbyeMessage" },
    { order: "17-12", id: "fallbackMessage1", key: "fallbackMessage1" },
    { order: "17-13", id: "fallbackMessage2", key: "fallbackMessage2" },
  ] },
  { heading: "18. MOBILE SUBMIT", entries: [
    { order: "18-1", id: "mobileSortTitleBar", key: "mobileSortTitleBar" },
  ] },
  { heading: "19. EMAIL", entries: [
    { order: "19-1", id: "checkInternetMessage", key: "checkInternetMessage" },
    { order: "19-2", id: "unableToConnect", key: "unableToConnect" },
    { order: "19-3", id: "submitFailMessage2", key: "submitFailMessage2" },
    { order: "19-4", id: "clipboardResults", key: "clipboardResults" },
    { order: "19-5", id: "copiedText", key: "copiedText" },
    { order: "19-6", id: "submitFailMessage", key: "submitFailMessage" },
    { order: "19-7", id: "btnTransferEmail", key: "btnTransferEmail" },
    { order: "19-8", id: "submitFailMessage3", key: "submitFailMessage3" },
    { order: "19-9", id: "downloadResultsButtonText", key: "downloadResultsButtonText" },
    { order: "19-10", id: "emailSubjectText", key: "emailSubjectText" },
    { order: "19-11", id: "defaultEmailClientFail", key: "defaultEmailClientFail" },
    { order: "19-12", id: "clipboardEmail", key: "clipboardEmail" },
    { order: "19-13", id: "emailBodyMessage", key: "emailBodyMessage" },
    { order: "19-14", id: "copyFailMessage", key: "copyFailMessage", legacy: true, optional: true },
  ] },
  { heading: "20. LINKING", entries: [
    { order: "20-1", id: "linkedProjectMessage", key: "linkingFallbackMessage" },
    { order: "20-2", id: "linkedProjectBtnMessage", key: "linkingBtnText" },
  ] },
  { heading: "21. LOCAL DATA COLLECTION", entries: [
    { order: "21-1", id: "localHeader", key: "localHeader" },
    { order: "21-2", id: "partIdText", key: "partIdText" },
    { order: "21-3", id: "usercodeText", key: "usercodeText" },
    { order: "21-4", id: "localStartButtonText", key: "localStartButtonText" },
    { order: "21-5", id: "localDeleteButtonText", key: "localDeleteButtonText" },
    { order: "21-6", id: "localDownloadButtonText", key: "localDownloadButtonText" },
    { order: "21-7", id: "storedQsortsHeaderText", key: "storedQsortsHeaderText" },
    { order: "21-8", id: "localDeleteModalHead", key: "localDeleteModalHead" },
    { order: "21-9", id: "localDeleteModalText", key: "localDeleteModalText" },
    { order: "21-10", id: "localParticipantsText", key: "localParticipantsText" },
    { order: "21-11", id: "localSaveDataButton", key: "localSaveDataButton" },
    { order: "21-12", id: "localSubmitSuccessModalHeader", key: "localSubmitSuccessModalHeader" },
    { order: "21-13", id: "localSubmitSuccessModalText", key: "localSubmitSuccessModalText" },
    { order: "21-14", id: "localSaveBeforeDeleteModalHeader", key: "localSaveBeforeDeleteModalHeader" },
    { order: "21-15", id: "localSaveBeforeDeleteModalText", key: "localSaveBeforeDeleteModalText" },
    { order: "21-16", id: "returnToLocalPanelButtonText", key: "returnToLocalPanelButtonText" },
  ] },
 ] as const satisfies readonly ExportSection[];

function getCurrentTimestamp(now: Date): string {
  const minutes = String(now.getMinutes()).padStart(2, "0");
  // Preserve the existing KADE local timestamp format.
  return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}@${now.getHours()}:${minutes}`;
}

export class LanguageExportError extends Error {
  constructor(public readonly fieldId: string, message: string) {
    super(message);
    this.name = "LanguageExportError";
  }
}

function encodeMetadata(value: string | number, id: string): string {
  try {
    return escapeXmlText(assertXmlText(String(value)));
  } catch {
    throw new LanguageExportError(id, "Metadata contains a character that XML 1.0 cannot represent.");
  }
}

function encodeLanguageValue(value: string, id: string): string {
  try {
    assertXmlText(value);
  } catch {
    throw new LanguageExportError(id, "Language text contains a character that XML 1.0 cannot represent.");
  }
  // The legacy markup convention is not reversible for every literal brace
  // sequence. Reject ambiguous text rather than silently exporting altered text.
  const markers = value.replace(/</g, "{{{").replace(/>/g, "}}}");
  if (markers.replace(/{{{/g, "<").replace(/}}}/g, ">") !== value) {
    throw new LanguageExportError(id, "This text contains braces that conflict with KADE's legacy HTML encoding.");
  }
  // A numeric CR reference prevents XML parsers from normalizing CR to LF.
  return encodeHTML(value).replace(/\r/g, "&#13;");
}

/** Pure serialization for one coherent Zustand snapshot (also testable in Node). */
export function serializeLanguageXml(state: LanguageExportState, now = new Date()): string {
  const version = encodeMetadata(state.xmlFileVersion ?? "", "languageFileVersion");
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<language version="${version}" htmlParse="true">`,
    "",
    "    <!-- 0. FILE INFORMATION -->",
    `    <info order="0-1" id="languageFileVersion">${version}</info>`,
    `    <info order="0-2" id="iterationDate">${encodeMetadata(state.xmlIterationDate ?? "", "iterationDate")}</info>`,
    `    <info order="0-3" id="studyTitle">${encodeMetadata(state.studyTitle ?? "my Q study", "studyTitle")}</info>`,
    `    <info order="0-4" id="creationDate">${getCurrentTimestamp(now)}</info>`,
  ];

  for (const section of languageExportSections as readonly ExportSection[]) {
    lines.push("", `    <!-- ${section.heading} -->`);
    for (const entry of section.entries) {
      const value = state[entry.key];
      if (entry.optional && value == null) continue;
      // Existing canonical text is preferred; empty strings remain empty.
      // Legacy entries that predate the schema retain their original fallbacks.
      const fallback = entry.legacy ? entry.fallback ?? "" :
        englishLanguageDefaults[entry.key as LanguageFieldName];
      const text = value ?? fallback;
      if (typeof text !== "string") {
        throw new LanguageExportError(entry.id, "Language text must be a string.");
      }
      lines.push(`    <item order="${entry.order}" id="${entry.id}">${encodeLanguageValue(text, entry.id)}</item>`);
    }
  }
  lines.push("", "</language>", "");
  return lines.join("\n");
}

export function generateLanguageXml(): string {
  return serializeLanguageXml(useStore.getState());
}
