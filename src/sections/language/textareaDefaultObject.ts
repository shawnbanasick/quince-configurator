import { englishLanguageDefaults, withLanguageAliases, type LegacyLanguageDefaults } from "../../globalState/languageDefaults";

const legacyDefaults = {
  "sortPreventNavModalHead": "Navigation Disabled",
  "sortPreventNavModalText": "Please finish the grid sorting before going to the next step.",
  "sortingCompleteModalHead": "Sorting Complete",
  "sortingCompleteModalText": "You have completed the initial sorting. Please take a moment to confirm your placement of the cards.<br/><br/>When you are satisfied with their placement, please click on the <b>blue \"Continue\" button</b> at the bottom right-side of your screen to go to the next step.",
  "thinningConfirmModalHead": "Incomplete Selection",
  "thinningConfirmModalText": "Please select the required number of statements.",
  "transferFailModalHeader": "Connection to server failed",
  "transferFailModalText": "Please try again in a few moments.",
  "transferOkModalHeader": "Success - The data have been sent to the server.",
  "transferOkModalText": "Thank you for using Quince!<br/><br/>You can now close your browser tab."
} satisfies LegacyLanguageDefaults;

const showSectionDefaults = () => ({ ...withLanguageAliases(englishLanguageDefaults), ...legacyDefaults });
export default showSectionDefaults;
