import { renderIndividualSurvey } from "./renderSurvey";
import type { SurveyQuestion, WordLabels } from "./wordExportTypes";
export function processInformationQuestion(question: Partial<SurveyQuestion>,index:number,indent:number,labels:WordLabels) {
  return renderIndividualSurvey(undefined,{...question,surveyQuestionType:"information"},index,indent,labels);
}
