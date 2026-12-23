import encodeHTML from "../utils/encodeHTML.ts";
import { useStore } from "../../globalState/useStore";

const e = encodeHTML;

const isTrue = (value: unknown) => value === true || value === "true";

const isWebUrl = (text: string) => {
  try {
    return ["http:", "https:"].includes(new URL(text).protocol);
  } catch {
    return false;
  }
};

// A blank, zero or non-numeric limit means "no practical limit".
const toLimit = (value: unknown) => {
  const limit = Number(value);
  return Number.isInteger(limit) && limit > 0 ? limit : 99999;
};

const getTimestamp = () => {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}@${pad(now.getHours())}:${pad(now.getMinutes())}`;
};

const RATING_SCALES: Record<string, number> = { rating5: 5, rating7: 7, rating10: 10 };

const buildSurveyItem = (question: any) => {
  const type = question.surveyQuestionType;
  const required = e(question.required);
  const options = e(question.options);
  const label = `        <label>${e(question.label)}</label>\n`;
  const note = `        <note>${e(question.note)}</note>\n`;
  const wrap = (...parts: string[]) => `   <item id="survey">\n${parts.join("")}   </item>\n\n`;
  const input = (attributes: string, content = "") =>
    `        <input type="${type}" ${attributes}>${content}</input>\n`;

  switch (type) {
    case "text": {
      const limited = isTrue(question.limited);
      const limit = limited ? toLimit(question.limitLength) : 99999;
      const attributes = `required="${required}" limited="${limited}" limitLength="${limit}" restricted="${isTrue(question.restricted)}"`;
      return wrap(input(attributes), label, note);
    }
    case "textRestricted": {
      const restricted = isTrue(question.restricted) ? ` restricted="0-9"` : "";
      const attributes = `required="${required}" limitLength="${toLimit(question.limitLength)}"${restricted}`;
      return wrap(`        <input type="text" ${attributes}></input>\n`, label, note);
    }
    case "textarea":
      return wrap(
        input(`required="${required}"`),
        label,
        note,
        `        <placeholder>input comment here</placeholder>\n`,
      );
    case "radio":
    case "checkbox":
      return wrap(input(`required="${required}" other="${e(question.other)}"`, options), label, note);
    case "select":
      return wrap(input(`required="${required}"`, options), label, note);
    case "likert":
      return wrap(input(`required="${required}" scale="${e(question.scale)}"`, "."), label);
    case "rating2":
      return wrap(input(`required="${required}" scale="${e(question.scale)}"`, options), label, note);
    case "rating5":
    case "rating7":
    case "rating10": {
      const scale = Array.from({ length: RATING_SCALES[type] }, (_, i) => i + 1).join(";;;");
      return wrap(input(`required="${required}" scale="${scale}"`, options), label, note);
    }
    case "information":
      return wrap(
        `       <input type="information"></input>\n`,
        `       <note bg="${e(question.bg)}">${e(question.note)}</note>\n`,
      );
    default:
      throw new Error(`Unknown survey question type: ${type}`);
  }
};

// Throws an Error with a readable message if the settings can't be exported.
const generateConfigXml = () => {
  const state = useStore.getState();

  const needsCode = ["access", "partId-access"].includes(state.initialScreen);
  const accessCode = needsCode ? String(state.accessCode ?? "") : "";
  const secondProjectUrl = state.linkToSecondProject ? String(state.secondProjectUrl ?? "") : "";

  if (needsCode && accessCode.trim() === "") {
    throw new Error("Enter an access code, or choose an access mode that doesn't need one.");
  }
  if (state.linkToSecondProject && !isWebUrl(secondProjectUrl)) {
    throw new Error("Enter a second project address starting with http:// or https://");
  }

  const studyTitle = state.studyTitle ?? "my Q study";
  const xmlFileVersion = state.xmlFileVersion ?? state.configFileVersion;
  const xmlIterationDate = state.xmlIterationDate ?? state.iterationDate;
  const creationDate = getTimestamp();

  const settings = `<?xml version="1.0" encoding="UTF-8"?>

   <config version="${e(xmlFileVersion)}" htmlParse="false">\n
   <!-- HIDDEN OPTIONS - DO NOT DELETE OR CHANGE -->
   <item id="devMode">false</item> 
   <item id="traceSorts">true</item> 
   <item id="thinGuidanceModalMaxIterations">2</item>
   <item id="setDefaultFontSize">true</item>
   <item id="setDefaultFontSizePresort">true</item>
   <item id="setDefaultFontSizeSort">true</item>
   <item id="setDefaultFontSizePostsort">true</item>
   <item id="setMinCardHeightPostsort">true</item>
   <item id="useThinProcess">true</item> 
   <item id="useMobileMode">true</item> 
   <item id="emailSubjectLine">Quince Sort Results</item>  
   <item id="setupTarget">baserow</item>
   <item id="greenCardColor">#E1E1E1</item>
   <item id="yellowCardColor">#E1E1E1</item>
   <item id="pinkCardColor">#E1E1E1</item>
   <item id="sortDirection">positive</item> 

   <!-- 0. FILE INFORMATION -->
   <info order="0-a" id="configFileVersion">${e(xmlFileVersion)}</info>
   <info order="0-b" id="iterationDate">${e(xmlIterationDate)}</info>
   <info order="1--" id="creationDate">${creationDate}</info> 

   <!-- 1. STUDY TITLE -->
   <item order="1-a" id="studyTitle">${e(studyTitle)}</item> 

   <!-- 2. DATABASE SETUP -->
   <!-- "setupTarget" options: baserow or local -->
   <item order="2-a" id="baserowToken">${e(state.baserowToken)}</item>
   <item order="2-b" id="baserowDatabaseIdNumber">${e(state.baserowDatabaseIdNumber)}</item>
   <item order="2-c" id="emailAddress">${e(state.emailAddress)}</item>

   <!-- 3. PREVENT MOBILE ACCESS -->
   <item order="3-a" id="preventMobileAccess">${e(state.preventMobileAccess)}</item>

   <!-- 4. SECOND PROJECT LINKING -->
   <item order="4-a" id="linkToSecondProject">${e(state.linkToSecondProject)}</item> 
   <item order="4-b" id="secondProjectUrl">${e(secondProjectUrl)}</item> 

   <!-- 5. STATEMENT OR IMAGE SORT  (imageFormat: 169 or 43)-->
   <item order="5-a" id="useImages">false</item>
   <item order="5-b" id="numImages">30</item>
   <item order="5-c" id="imageFileType">jpg</item>
   <item order="5-d" id="imageFormat">postSortImageModal169</item>

   <!-- 6. CONSENT PAGE OPTIONS -->
   <item order="6-a" id="showConsentPage">${e(state.showConsentPage)}</item>
   <item order="6-b" id="showConsentPageHelpModal">${e(state.showConsentPageHelpModal)}</item>
   
   <!-- 7. PROJECT ACCESS OPTIONS -->
   <!-- options: anonymous, partId-access, partId, access -->
   <item order="7-a" id="initialScreen">${e(state.initialScreen)}</item>
   <item order="7-b" id="accessCode">${e(accessCode)}</item>
   
   <!-- 8. COLOR SETTINGS  -->
   <!-- defaults = #2a2a2a (font), #ccffcc (right), #e0e0e0 (center), #ffe0f0 (left) -->
   <item order="8-a" id="headerBarColor">${e(state.headerBarColor)}</item>
   <item order="8-b" id="defaultFontColor">${e(state.defaultFontColor)}</item>
   
   <!-- 9. PRESORT OPTIONS -->
   <item order="9-a" id="shuffleCards">${e(state.shuffleCards)}</item>
   <item order="9-b" id="defaultFontSizePresort">${e(state.defaultFontSizePresort)}</item>

   <!-- 10. SORT OPTIONS -->
   <item order="10-a" id="condOfInstFontSize">${e(state.condOfInstFontSize)}</item>
   <item order="10-b" id="allowUnforcedSorts">${e(state.allowUnforcedSorts)}</item>
   <item order="10-c" id="warnOverloadedColumn">${e(state.warnOverloadedColumn)}</item>
   <item order="10-d" id="defaultFontSizeSort">${e(state.defaultFontSizeSort)}</item>
   <item order="10-e" id="minCardHeightSort">${e(state.minCardHeightSort)}</item>

   <!-- 11. POSTSORT OPTIONS -->
   <item order="11-a" id="showPostsort">${e(state.showPostsort)}</item>
   <item order="11-b" id="showSecondPosColumn">${e(state.showSecondPosColumn)}</item>
   <item order="11-c" id="showSecondNegColumn">${e(state.showSecondNegColumn)}</item>
   <item order="11-d" id="showBackButton">${e(state.showBackButton)}</item>
   <item order="11-e" id="postsortCommentsRequired">${e(state.postsortCommentsRequired)}</item>
   <item order="11-f" id="requireMinCommentLength">${e(state.requireMinCommentLength)}</item>
   <item order="11-g" id="minWordCountValuePostsort">${e(state.minCommentLength)}</item>
   <item order="11-h" id="defaultFontSizePostsort">${e(state.defaultFontSizePostsort)}</item>
   <item order="11-i" id="minCardHeightPostsort">${e(state.minCardHeightPostsort)}</item>

   <!-- 12. SURVEY - Survey Questions -->
   <item order="12-a" id="showSurvey">${e(state.showSurvey)}</item>\n\n`;

  const survey = isTrue(state.showSurvey)
    ? state.surveyQuestionsArray.map(buildSurveyItem).join("")
    : "";

  return `${settings}${survey}\n
  </config>`;
};

export { generateConfigXml };
