import type { ItemNumValue } from "./parseQsortRecords";
import type { SurveyQuestion, WordRecord, AnswerMap } from "./wordExportTypes";
import { settingsText } from "./wordText";
export type SurveyValue=ItemNumValue|null|undefined;
export type ChoiceResponse={kind:"missing"|"invalid"|"valid"; choices:number[]; raw:string; writeIn?:string};
export type RatingCell={kind:"missing"|"invalid"|"valid"; raw:string; choice?:number};
export function answerText(value:SurveyValue):string{return value==null?"":Array.isArray(value)?value.join(","):String(value);}
export function isMissing(value:string):boolean{return !value.trim()||/^(?:no response|nr)$/i.test(value.trim());}
export function stripLegacyAnswer(value:SurveyValue):string {
  return answerText(value).replace(/^itemNum\d+:[ \t]?/,"");
}
export function getAnswers(record:WordRecord):AnswerMap{return record.rawItemNums??record.itemNums??{};}
// Split before cleaning display labels; literal commas inside labels are not delimiters.
export function splitOptions(value:unknown):string[]{
  if(typeof value!=="string"||!value.trim())return [];
  const parts=value.split(";;;");
  // The config XML uses a final ;;; after groups of questions.
  while(parts.length&& !parts[parts.length-1].trim())parts.pop();
  return parts.map(settingsText);
}
export function ratingSize(question:SurveyQuestion):number{return Number(question.surveyQuestionType.slice(6));}
export function ratingScale(question:SurveyQuestion):string[]{
  const size=ratingSize(question);
  let labels=splitOptions(question.scale);
  // Older two-choice configuration used comma-separated scale labels.
  if(labels.length===1&&typeof question.scale==="string"&&!question.scale.includes(";;;"))labels=question.scale.split(",").map(settingsText);
  if(!labels.length)return Array.from({length:size},(_,i)=>String(i+1));
  if(labels.length!==size||labels.some(v=>!v))throw new Error("Rating scale does not match question type");
  return labels;
}
export function decodeChoice(value:SurveyValue,optionCount:number,multiple:boolean):ChoiceResponse {
  const raw=answerText(value); if(isMissing(raw))return {kind:"missing",raw,choices:[]};
  const match=/^\s*(\d+(?:\s*,\s*\d+)*)\s*(?:-([\s\S]*))?$/.exec(raw);
  if(!match)return {kind:"invalid",raw,choices:[]};
  const tokens=match[1].split(",").map(v=>Number(v.trim()));
  if(tokens.some(v=>!Number.isSafeInteger(v)||v<1||v>optionCount)||(!multiple&&tokens.length!==1))return {kind:"invalid",raw,choices:[]};
  return {kind:"valid",raw,choices:[...new Set(tokens)],...(match[2]!==undefined?{writeIn:match[2].replace(/^[ \t]/,"")}:{})};
}
export function decodeRatings(value:SurveyValue,questionCount:number,size:number):{cells:RatingCell[]; extra:string[]}{
  const raw=answerText(value);
  const tokens=isMissing(raw)?[]:raw.split(",");
  const cells:RatingCell[]=Array.from({length:questionCount},(_,i)=>{
    const token=tokens[i]??"";
    if(isMissing(token))return {kind:"missing",raw:token};
    const choice=Number(token.trim());
    return /^\d+$/.test(token.trim())&&Number.isSafeInteger(choice)&&choice>=1&&choice<=size
      ?{kind:"valid",raw:token,choice}:{kind:"invalid",raw:token};
  });
  return {cells,extra:tokens.slice(questionCount)};
}
export function calculateChoiceSummary(values:readonly SurveyValue[],optionCount:number,multiple:boolean){
  const decoded=values.map(v=>decodeChoice(v,optionCount,multiple));
  const counts=Array.from({length:optionCount},(_,i)=>decoded.filter(v=>v.kind==="valid"&&v.choices.includes(i+1)).length);
  return {counts,missing:decoded.filter(v=>v.kind==="missing").length,invalid:decoded.filter(v=>v.kind==="invalid").length,decoded,total:values.length};
}
export function calculateRatingSummary(values:readonly SurveyValue[],questionCount:number,scale:readonly string[]){
  const decoded=values.map(v=>decodeRatings(v,questionCount,scale.length));
  return Array.from({length:questionCount},(_,i)=>{
    const cells=decoded.map(v=>v.cells[i]);
    const counts=scale.map((_,j)=>cells.filter(v=>v.kind==="valid"&&v.choice===j+1).length);
    const valid=counts.reduce((a,b)=>a+b,0);
    const numeric=scale.map(v=>Number(v.trim()));
    const average=valid>0&&scale.length>2&&scale.every(v=>v.trim()!=="")&&numeric.every(Number.isFinite)?counts.reduce((a,c,j)=>a+c*numeric[j],0)/valid:null;
    return {counts,missing:cells.filter(v=>v.kind==="missing").length,invalid:cells.filter(v=>v.kind==="invalid").length,average,total:values.length,cells};
  });
}
