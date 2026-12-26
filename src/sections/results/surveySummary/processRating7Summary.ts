import { renderSurveySummary } from "../renderSurvey";
import type { SurveyQuestion, AnswerMap, WordLabels } from "../wordExportTypes";
export function processRating7Summary(data:AnswerMap[],names:string[],question:Partial<SurveyQuestion>,index:number,text:string,itemText:string,_delimiter=",") {
  const labels:WordLabels={item:itemText,"rating7":text};
  return renderSurveySummary(data,names,{...question,surveyQuestionType:"rating7"},index,labels);
}
