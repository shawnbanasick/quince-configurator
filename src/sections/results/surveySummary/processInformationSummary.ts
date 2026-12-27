import { renderSurveySummary } from "../renderSurvey";
import type { SurveyQuestion } from "../wordExportTypes";
export function processInformationSummary(question:Partial<SurveyQuestion>,index:number,text:string,itemText:string) {
  return renderSurveySummary([],[],{...question,surveyQuestionType:"information"},index,{item:itemText,"information":text});
}
