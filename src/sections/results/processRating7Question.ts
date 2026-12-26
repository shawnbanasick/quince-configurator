import { renderIndividualSurvey } from "./renderSurvey";
import type { SurveyQuestion, WordLabels } from "./wordExportTypes";
import { stripLegacyAnswer } from "./surveyResponse";
import type { SurveyValue } from "./surveyResponse";
export function processRating7Question(entry:SurveyValue,question:Partial<SurveyQuestion>,index:number,indent:number,labels:WordLabels) {
  return renderIndividualSurvey(stripLegacyAnswer(entry),{...question,surveyQuestionType:"rating7"},index,indent,labels);
}
