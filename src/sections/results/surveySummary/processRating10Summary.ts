import { renderSurveySummary } from "../renderSurvey";
import type { SurveyQuestion, AnswerMap, WordLabels } from "../wordExportTypes";
export function processRating10Summary(data:AnswerMap[],names:string[],question:Partial<SurveyQuestion>,index:number,text:string,itemText:string,_delimiter=",") {
  const labels:WordLabels={item:itemText,"rating10":text};
  return renderSurveySummary(data,names,{...question,surveyQuestionType:"rating10"},index,labels);
}
