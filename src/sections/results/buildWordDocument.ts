import { Document, Paragraph, TextRun, ImageRun, AlignmentType } from "docx";
import { wordId } from "./wordId";
import { wordTime } from "./wordTime";
import { wordPresort } from "./wordPresort";
import { wordSorts } from "./wordSorts";
import { wordPostsort } from "./wordPostsort";
import { wordPostsortSummary } from "./wordPostsortSummary";
import { wordSurvey } from "./wordSurvey";
import { wordPartStatements } from "./wordPartStatements";
import { wordStatementResearch } from "./wordStatementResearch";
import { wordPresortResearch } from "./wordPresortResearch";
import { wordTimingResearch } from "./wordTimingResearch";
import { wordPostsortResearch } from "./wordPostsortResearch";
import { wordStatementAnalysis } from "./wordStatementAnalysis";
import { wordSurveySummary } from "./wordSurveySummary";
import { getDocParagraphStyles } from "./getDocParagraphStyles";
import { getDocNumberingStyles } from "./getDocNumberingStyles";
import { getSection1Headers } from "./getSection1Headers";
import { getSection1Footers } from "./getSectionFooters";
import { getSection1Properties } from "./getSection1Properties";
import { getCurrentDateTime } from "./getCurrentDateTime";
import { logoBase64 } from "./logoBase64";
import { paragraph,label } from "./wordText";
import type { PreparedWordExport } from "./prepareWordExport";
import type { WordLabels } from "./wordExportTypes";
export function buildWordDocument(prepared:PreparedWordExport,labels:WordLabels):Document{
  const {data,names,statements,headers,pattern,projectName,survey,showSurvey,showPostsort,version,now}=prepared;
  const time=wordTime(data,labels),presort=wordPresort(data,labels);
  const sorts=wordSorts(data,names,statements.map((_,i)=>i+1),data.map(r=>r.sort),headers,pattern,labels);
  const postsort=showPostsort?wordPostsort(data,statements,labels):[];
  const individual=showSurvey?wordSurvey(data,survey,labels):[];
  const image=new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:300},children:[
    new ImageRun({data:logoBase64(),transformation:{width:30,height:43},type:"png"}),
    new TextRun({text:` Quince - ${label(labels,"qSortResults","Q-sort results")}`,bold:true,size:52}),
  ]});
  const advisories:Paragraph[]=[];
  if(prepared.unforcedCount)advisories.push(paragraph(`${label(labels,"unforcedReport","Unforced Q-sorts (all scores retained)")}: ${prepared.unforcedCount}`));
  if(prepared.legacySurveyText)advisories.push(paragraph(label(labels,"legacyTextWarning","Original survey text is unavailable for some records. Re-import the original CSV to recover any previously coerced text.")));
  return new Document({
    compatibility:{growAutofit:false,doNotAutofitConstrainedTables:true},
    styles:getDocParagraphStyles(),numbering:getDocNumberingStyles(),
    sections:[{properties:getSection1Properties(),headers:getSection1Headers(projectName,label(labels,"pageAbbreviation","pg."),label(labels,"pageOf","of")),
      footers:getSection1Footers(getCurrentDateTime(now),version),children:[
        image,...advisories,...wordId(data,time,presort,sorts,postsort,individual,names,statements.length,showSurvey,showPostsort,labels,projectName),
        ...wordTimingResearch(data,labels),
        ...wordPresortResearch(data,statements.length,labels),
        ...wordPartStatements(data,headers,statements,names,labels),
        ...wordStatementAnalysis(data,statements,headers,labels),
        ...wordStatementResearch(data,statements,headers,labels),
        ...(showPostsort?wordPostsortResearch(data,statements,labels):[]),
        ...wordPostsortSummary(data,statements,names,showPostsort,labels),
        ...wordSurveySummary(data,survey,names,showSurvey,labels),
        paragraph(`*** ${label(labels,"endOfReport","End of report")} ***`,{spacing:{before:300}}),
      ]}]
  });
}
