import { heading,paragraph,label } from "./wordText";
import type { WordBlock,WordLabels,WordRecord } from "./wordExportTypes";
import { isEnabled } from "./wordExportTypes";
export function wordId(data:WordRecord[],timeText:WordBlock[][],presortText:WordBlock[][],sortsText:WordBlock[][],
  postsortText:WordBlock[][],surveyText:WordBlock[][],displayNames:readonly string[],numStatements:number,
  showSurvey:unknown,showPostsort:unknown,labels:WordLabels,projectName:string):WordBlock[]{
  if(!data.length||displayNames.length!==data.length||[timeText,presortText,sortsText].some(v=>v.length!==data.length)
    ||(isEnabled(showSurvey)&&surveyText.length!==data.length)||(isEnabled(showPostsort)&&postsortText.length!==data.length))throw new Error("Participant report mismatch");
  const missing=label(labels,"notCollected","Not collected");
  const out:WordBlock[]=[
    heading(projectName,1),
    paragraph(`${numStatements} ${label(labels,"statements","Statements")} / ${data.length} ${label(labels,"participants","Participants")}`,{spacing:{after:300}},true),
    paragraph(label(labels,"navigationInstructions","Use the navigation pane to find document sections."),{spacing:{after:200}}),
    heading(label(labels,"qSortData","Q-sort data"),1),
  ];
  data.forEach((record,index)=>{
    const p=(key:string,title:string,value:string|null|undefined)=>paragraph(`${label(labels,key,title)}: ${value??missing}`,{indent:{start:400}});
    out.push(heading(`${label(labels,"participant","Participant")}: ${index+1} — ${displayNames[index]}`,2),
      paragraph(label(labels,"sessionMetadata","Session metadata"),{indent:{start:200},keepNext:true},true),
      p("projectName","Project",record.projectName??projectName),
      p("randomId","Random ID",record.randomId),
      p("participantId","Participant ID",record.partId??label(labels,"noPartId","No participant ID")),
      p("urlUsercode","URL usercode",record.urlUsercode??label(labels,"noUrlUsercode","No URL usercode")),
      p("dateAndTime","Date and time",record.dateTime),
      p("desktopOrMobile","Device",record.device==="desktop"?label(labels,"desktop","Desktop"):record.device==="mobile"?label(labels,"mobile","Mobile"):record.device),
      ...timeText[index],...presortText[index],...sortsText[index]);
    if(isEnabled(showPostsort))out.push(...postsortText[index]);
    if(isEnabled(showSurvey))out.push(...surveyText[index]);
  });
  return out;
}
