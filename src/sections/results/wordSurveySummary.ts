import type { Paragraph } from "docx";
import { heading,label } from "./wordText";
import { getAnswers } from "./surveyResponse";
import { renderSurveySummary } from "./renderSurvey";
import { isEnabled } from "./wordExportTypes";
import type { WordRecord,SurveyQuestion,WordLabels } from "./wordExportTypes";
export function wordSurveySummary(data:WordRecord[],survey:SurveyQuestion[],names:string[],showSurvey:unknown,labels:WordLabels):Paragraph[]{
  if(!isEnabled(showSurvey))return [];
  const answers=data.map(getAnswers);
  return [heading(label(labels,"questionnaireSummaryResults","Questionnaire summary results"),1,true),
    ...survey.flatMap((q,i)=>renderSurveySummary(answers,names,q,i,labels))];
}
