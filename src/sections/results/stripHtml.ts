import { settingsText } from "./wordText";
/** Settings/labels only; don't use for participant responses. */
export function stripHtml(text:unknown):string{return settingsText(text).replace(/;;;/g,", ");}
