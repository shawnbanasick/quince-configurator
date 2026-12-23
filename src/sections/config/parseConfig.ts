import { decodeHTML } from "../utils/decodeHTML";

export interface QuestObjType {
  surveyQuestionType?: string;
  required?: string;
  other?: string;
  label?: string;
  note?: string;
  itemNum?: number;
  bg?: string;
  limited?: string;
  limitLength?: string;
  restricted?: string;
  placeholder?: string;
  options?: string;
  scale?: string;
}

type Kind = "string" | "number" | "boolean";

// XML item id -> [store setter name, value type]
const SETTINGS: Record<string, [string, Kind]> = {
  studyTitle: ["setStudyTitle", "string"],
  setupTarget: ["setSetupTarget", "string"],
  emailAddress: ["setEmailAddress", "string"],
  emailSubjectLine: ["setEmailSubjectLine", "string"],
  baserowToken: ["setBaserowToken", "string"],
  baserowDatabaseIdNumber: ["setBaserowDatabaseIdNumber", "string"],
  preventMobileAccess: ["setPreventMobileAccess", "boolean"],
  linkToSecondProject: ["setLinkToSecondProject", "boolean"],
  secondProjectUrl: ["setSecondProjectUrl", "string"],
  useImages: ["setUseImages", "boolean"],
  numImages: ["setNumImages", "number"],
  imageFileType: ["setImageFileType", "string"],
  imageFormat: ["setImageFormat", "string"],
  showConsentPage: ["setShowConsentPage", "boolean"],
  showConsentPageHelpModal: ["setShowConsentPageHelpModal", "boolean"],
  initialScreen: ["setInitialScreen", "string"],
  accessCode: ["setAccessCode", "string"],
  headerBarColor: ["setHeaderBarColor", "string"],
  greenCardColor: ["setGreenCardColor", "string"],
  pinkCardColor: ["setPinkCardColor", "string"],
  yellowCardColor: ["setYellowCardColor", "string"],
  defaultFontColor: ["setDefaultFontColor", "string"],
  shuffleCards: ["setShuffleCards", "boolean"],
  defaultFontSizePresort: ["setDefaultFontSizePresort", "number"],
  condOfInstFontSize: ["setCondOfInstFontSize", "number"],
  sortDirection: ["setSortDirection", "string"],
  allowUnforcedSorts: ["setAllowUnforcedSorts", "boolean"],
  warnOverloadedColumn: ["setWarnOverloadedColumn", "boolean"],
  showPostsort: ["setShowPostsort", "boolean"],
  showSecondPosColumn: ["setShowSecondPosColumn", "boolean"],
  showSecondNegColumn: ["setShowSecondNegColumn", "boolean"],
  showBackButton: ["setShowBackButton", "boolean"],
  postsortCommentsRequired: ["setPostsortCommentsRequired", "boolean"],
  requireMinCommentLength: ["setRequireMinCommentLength", "boolean"],
  minWordCountValuePostsort: ["setMinCommentLength", "number"],
  defaultFontSizePostsort: ["setDefaultFontSizePostsort", "number"],
  minCardHeightPostsort: ["setMinCardHeightPostsort", "number"],
  showSurvey: ["setShowSurvey", "boolean"],
};

const text = (el?: Element | null): string => el?.textContent?.trim() ?? "";
const decode = (value: string): string => decodeHTML(value, true) ?? "";

function convert(id: string, raw: string, kind: Kind) {
  if (kind === "string") return raw;
  if (kind === "boolean") {
    const lower = raw.toLowerCase();
    if (lower === "true" || lower === "false") return lower === "true";
  } else {
    const num = Number(raw);
    if (raw !== "" && Number.isFinite(num)) return num;
  }
  throw new Error(`"${id}" needs a ${kind} value, but has "${raw}"`);
}

function parseQuestion(el: Element, itemNum: number): QuestObjType {
  const child = (tag: string) =>
    Array.from(el.children).find((c) => c.tagName === tag);
  const input = child("input");
  const type = input?.getAttribute("type");
  if (!input || !type) {
    throw new Error(`Survey question ${itemNum} has no input type`);
  }

  const attr = (name: string) => input.getAttribute(name) ?? undefined;
  const note = decode(text(child("note")));
  const q: QuestObjType = {
    itemNum,
    surveyQuestionType: type,
    required: attr("required"),
  };

  if (type === "information") {
    q.note = note;
    q.bg = decode(child("note")?.getAttribute("bg") ?? "");
    return q;
  }

  q.label = decode(text(child("label")));
  q.note = note;

  if (type === "likert") {
    q.surveyQuestionType = "radio";
    q.options = decode(attr("scale") ?? "");
  } else if (type === "text") {
    q.limited = attr("limited");
    q.limitLength = attr("limitLength");
    q.restricted = attr("restricted");
  } else if (type === "textarea") {
    q.placeholder = decode(text(child("placeholder")));
  } else {
    q.options = decode(text(input));
    if (type === "radio" || type === "checkbox") {
      q.other = attr("other") === "true" ? "true" : "false";
    }
    if (type.startsWith("rating")) q.scale = decode(attr("scale") ?? "");
  }
  return q;
}

/** Reads and validates the whole file. Throws before anything reaches the store. */
export function parseConfig(xml: string) {
  const doc = new DOMParser().parseFromString(xml, "application/xml");
  if (doc.getElementsByTagName("parsererror").length > 0) {
    throw new Error("The file is not valid XML");
  }

  const settings: [string, string | number | boolean][] = [];
  const questions: QuestObjType[] = [];
  let questionsJson: unknown[] = [];
  const items = Array.from(doc.getElementsByTagName("item"));
  if (items.length === 0) throw new Error("No <item> entries found");

  for (const item of items) {
    const id = item.getAttribute("id") ?? "";
    if (id === "survey") {
      questions.push(parseQuestion(item, questions.length + 1));
    } else if (id === "surveyQuestionsArray") {
      questionsJson = JSON.parse(text(item));
    } else if (Object.prototype.hasOwnProperty.call(SETTINGS, id)) {
      const [setter, kind] = SETTINGS[id];
      settings.push([setter, convert(id, text(item), kind)]);
    }
  }

  return {
    settings,
    surveyQuestions: questions.length > 0 ? questions : questionsJson,
  };
}
