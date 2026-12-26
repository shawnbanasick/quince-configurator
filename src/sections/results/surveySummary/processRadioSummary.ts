import { renderSurveySummary } from "../renderSurvey";
import type { SurveyQuestion, AnswerMap, WordLabels } from "../wordExportTypes";
export function processRadioSummary(data:AnswerMap[],names:string[],question:Partial<SurveyQuestion>,index:number,text:string,itemText:string,_delimiter=",") {
  const labels:WordLabels={item:itemText,"radio":text};
  return renderSurveySummary(data,names,{...question,surveyQuestionType:"radio"},index,labels);
}
