import { formatRawStatements } from "./formatRawStatements";
import { calcNewHeaderArray } from "./calcNewHeaderArray";
import { readParticipantSort } from "./extractStatementAnalysisData";
import { parseQSortRecord } from "./parseQsortRecords";
import { splitOptions, ratingScale } from "./surveyResponse";
import { makeUniqueDisplayNames } from "./participantDisplayNames";
import { WordExportError, isEnabled } from "./wordExportTypes";
import type { WordRecord, SurveyQuestion, ParticipantIdentifier } from "./wordExportTypes";

export interface WordExportInput {
  userData: unknown; rawData?: unknown; partNames?: readonly string[]; participantIdent?: string;
  studyTitle: unknown; currentStatements: unknown; numStatements?: unknown; mapInputQsortPattern: unknown;
  surveyQuestionsArray: unknown; showSurvey: unknown; showPostsort: unknown; version?: unknown;
}
export interface PreparedWordExport {
  data: WordRecord[]; names: string[]; statements: string[]; headers: number[]; pattern: number[];
  projectName: string; survey: SurveyQuestion[]; showSurvey: boolean; showPostsort: boolean; version:string;
  unforcedCount:number; legacySurveyText:boolean; now:Date;
}
const supported = new Set(["information","text","textarea","radio","select","checkbox","rating2","rating5","rating7","rating10"]);
const idFields = new Set(["randomId","partId","urlUsercode"]);
function sameScores(a:number[],b:number[]):boolean {return a.length===b.length&&a.every((v,i)=>v===b[i]);}
export function prepareWordExport(input:WordExportInput, now=new Date()):PreparedWordExport {
  let statements:string[];
  try {statements=formatRawStatements(input.currentStatements,input.numStatements);} catch {throw new WordExportError("statements");}
  if(typeof input.studyTitle!=="string"||!input.studyTitle.trim()||/[\x00-\x1f\x7f]/.test(input.studyTitle)) throw new WordExportError("project");
  const pattern = Array.isArray(input.mapInputQsortPattern)?Array.from(input.mapInputQsortPattern):[];
  let headers:number[];
  try {headers=calcNewHeaderArray(pattern);} catch {throw new WordExportError("map");}
  if(pattern.reduce((sum,v)=>sum+v,0)!==statements.length) throw new WordExportError("mapCount");
  if(!Array.isArray(input.userData)||!input.userData.length) throw new WordExportError("results");
  const raw = input.rawData;
  const hasRaw = raw!=null && raw!=="" && !(Array.isArray(raw)&&raw.length===0);
  if(hasRaw&&(!Array.isArray(raw)||raw.length!==input.userData.length)) throw new WordExportError("rawMismatch");
  let unforcedCount=0;
  const data=Array.from(input.userData,(value:unknown,index):WordRecord=>{
    const row=index+1;
    if(!value||typeof value!=="object"||Array.isArray(value)) throw new WordExportError("results",row);
    const original=value as WordRecord;
    let scores:number[];
    try {scores=readParticipantSort(original);} catch {throw new WordExportError("sort",row);}
    if(scores.length!==statements.length) throw new WordExportError("sort",row);
    if(scores.some(v=>v<headers[0]||v>headers[headers.length-1])) throw new WordExportError("range",row);
    const actual=pattern.map(()=>0); scores.forEach(v=>actual[v+6]++);
    if(actual.some((v,i)=>v!==pattern[i])) unforcedCount++;
    if(hasRaw){
      const source=(raw as unknown[])[index];
      if(!source||typeof source!=="object"||Array.isArray(source)||Object.values(source).some(v=>typeof v!=="string")) throw new WordExportError("rawMismatch",row);
      let parsed:WordRecord;
      try {parsed=parseQSortRecord(source as Record<string,string>);} catch {throw new WordExportError("rawMismatch",row);}
      if(!parsed.id||parsed.id!==original.id||!sameScores(parsed.sort,scores)) throw new WordExportError("rawMismatch",row);
      // Restore original text and multiline comments from the aligned raw result.
      return parsed;
    }
    // Read-only snapshot for all renderers. No invented missing scores.
    return {...original,sort:[...scores],timing:{...original.timing},counts:{...original.counts},
      items:{...original.items},columns:{...original.columns},itemNums:{...original.itemNums},
      ...(original.rawItemNums?{rawItemNums:{...original.rawItemNums}}:{})};
  });
  const showSurvey=isEnabled(input.showSurvey);
  const survey:SurveyQuestion[]=[];
  if(showSurvey){
    if(!Array.isArray(input.surveyQuestionsArray)||!input.surveyQuestionsArray.length) throw new WordExportError("survey");
    for(const q of input.surveyQuestionsArray){
      if(!q||typeof q!=="object"||!supported.has(q.surveyQuestionType)) throw new WordExportError("survey");
      survey.push({...q});
    }
    // The XML parser assigns itemNum explicitly. When supplied, require a
    // complete unique 1-based sequence and use that order.
    if(survey.some(q=>q.itemNum!==undefined)){
      if(survey.some(q=>!Number.isSafeInteger(q.itemNum)||q.itemNum!<1))throw new WordExportError("survey");
      survey.sort((a,b)=>a.itemNum!-b.itemNum!);
      if(survey.some((q,i)=>q.itemNum!==i+1))throw new WordExportError("survey");
    }
    try{
      for(const q of survey){
        if(["information","text","textarea"].includes(q.surveyQuestionType))continue;
        const options=splitOptions(q.options);
        if(!options.length||options.some(v=>!v))throw new Error("Invalid options");
        if(q.surveyQuestionType.startsWith("rating"))ratingScale(q);
      }
    }catch{throw new WordExportError("survey");
    }
    // An unknown item number strongly suggests a mismatched questionnaire.
    // Do not print plausible but potentially misattributed survey statistics.
    data.forEach((r,i)=>{
      const keys=Object.keys(r.rawItemNums??r.itemNums);
      if(keys.some(k=>!/^itemNum[1-9]\d*$/.test(k)||Number(k.slice(7))>survey.length))
        throw new WordExportError("surveyMismatch",i+1);
    });
  }
  const field = idFields.has(input.participantIdent??"") ? input.participantIdent as ParticipantIdentifier : undefined;
  const names=makeUniqueDisplayNames(data.map((r,i)=>field?r[field]:input.partNames?.[i]??r.randomId));
  return {data,names,statements,headers,pattern,projectName:input.studyTitle,
    survey,showSurvey,showPostsort:isEnabled(input.showPostsort),version:typeof input.version==="string"?input.version:"",
    unforcedCount,legacySurveyText:showSurvey&&data.some(r=>!r.rawItemNums&&Object.values(r.itemNums).some(v=>typeof v!=="string")),now};
}
