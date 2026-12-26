import { renderSurveySummary } from "../renderSurvey";
import type { SurveyQuestion, AnswerMap, WordLabels } from "../wordExportTypes";
export function processRating5Summary(data:AnswerMap[],names:string[],question:Partial<SurveyQuestion>,index:number,text:string,itemText:string,_delimiter=",") {
  const labels:WordLabels={item:itemText,"rating5":text};
  return renderSurveySummary(data,names,{...question,surveyQuestionType:"rating5"},index,labels);
}
