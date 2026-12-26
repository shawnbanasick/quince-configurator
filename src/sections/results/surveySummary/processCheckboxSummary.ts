import { renderSurveySummary } from "../renderSurvey";
import type { SurveyQuestion, AnswerMap, WordLabels } from "../wordExportTypes";
export function processCheckboxSummary(data:AnswerMap[],names:string[],question:Partial<SurveyQuestion>,index:number,text:string,itemText:string,_delimiter=",") {
  const labels:WordLabels={item:itemText,"checkbox":text};
  return renderSurveySummary(data,names,{...question,surveyQuestionType:"checkbox"},index,labels);
}
