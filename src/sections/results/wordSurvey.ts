import type { Paragraph } from "docx";
import { paragraph,label } from "./wordText";
import { renderIndividualSurvey } from "./renderSurvey";
import { getAnswers } from "./surveyResponse";
import type { WordRecord, SurveyQuestion, WordLabels } from "./wordExportTypes";
export function wordSurvey(data:WordRecord[],survey:SurveyQuestion[],labels:WordLabels):Paragraph[][]{
  return data.map(record=>[
    paragraph(label(labels,"questionnaireResults","Questionnaire results"),{indent:{start:200},spacing:{before:200},keepNext:true},true),
    ...survey.flatMap((q,index)=>renderIndividualSurvey(getAnswers(record)[`itemNum${index+1}`],q,index,400,labels)),
  ]);
}
