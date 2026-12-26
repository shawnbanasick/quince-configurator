import type { Paragraph } from "docx";
import { heading, paragraph, settingsText,label, participantResponseParagraph } from "./wordText";
import type { SurveyQuestion,WordLabels,AnswerMap } from "./wordExportTypes";
import { answerText,isMissing,splitOptions,ratingScale,ratingSize,decodeChoice,decodeRatings,calculateChoiceSummary,calculateRatingSummary } from "./surveyResponse";
import type { SurveyValue } from "./surveyResponse";
const fallbackTypes={information:"Information",text:"Short text",textarea:"Long text",radio:"Radio",select:"Select",checkbox:"Checkbox",rating2:"Rating 2",rating5:"Rating 5",rating7:"Rating 7",rating10:"Rating 10"};
function typeName(q:SurveyQuestion,l:WordLabels):string{return label(l,q.surveyQuestionType==="text"?"shortText":q.surveyQuestionType==="textarea"?"longText":q.surveyQuestionType,fallbackTypes[q.surveyQuestionType]);}
function title(q:SurveyQuestion,index:number,l:WordLabels):string{return `${label(l,"item","Item")} ${index+1} — ${typeName(q,l)}: ${settingsText(q.label)}`;}
const missing=(l:WordLabels)=>label(l,"noResponse","No response");
const invalid=(l:WordLabels)=>label(l,"invalidResponse","Invalid response");
const isRating=(q:SurveyQuestion)=>q.surveyQuestionType.startsWith("rating");
const isText=(q:SurveyQuestion)=>q.surveyQuestionType==="text"||q.surveyQuestionType==="textarea";
function choiceOptions(q:SurveyQuestion):string[]{const opts=splitOptions(q.options);if(!opts.length||opts.some(v=>!v))throw new Error("Invalid survey options");return opts;}
export function renderIndividualSurvey(value:SurveyValue,q:SurveyQuestion,index:number,indent:number,l:WordLabels):Paragraph[]{
  const p=(text:string,bold=false)=>paragraph(text,{indent:{start:indent+200}},bold);
  const out=[paragraph(title(q,index,l),{indent:{start:indent},keepNext:true,spacing:{before:100}},true)];
  if(q.note)out.push(p(`${label(l,"note","Note")}: ${settingsText(q.note)}`));
  if(q.surveyQuestionType==="information")return out;
  const prefix=label(l,"response","Response")+": ";
  if(isText(q)){
    const raw=answerText(value);out.push(p(prefix+(isMissing(raw)?missing(l):raw)));return out;
  }
  const opts=choiceOptions(q);
  if(isRating(q)){
    const scale=ratingScale(q);const decoded=decodeRatings(value,opts.length,ratingSize(q));
    out.push(p(`${label(l,"scale","Scale")}: ${scale.join(" / ")}`));
    decoded.cells.forEach((cell,i)=>out.push(p(`${opts[i]} — ${prefix}${cell.kind==="valid"?scale[cell.choice!-1]:cell.kind==="missing"?missing(l):invalid(l)+": "+cell.raw}`)));
    if(decoded.extra.length)out.push(p(`${label(l,"extraResponses","Unmatched additional responses")}: ${decoded.extra.join(",")}`));
    return out;
  }
  out.push(p(`${label(l,"options","Options")}: ${opts.join(" / ")}`));
  const decoded=decodeChoice(value,opts.length,q.surveyQuestionType!=="radio");
  out.push(p(prefix+(decoded.kind==="valid"?decoded.choices.map(i=>opts[i-1]).join(", "):decoded.kind==="missing"?missing(l):invalid(l)+": "+decoded.raw)));
  if(decoded.writeIn!==undefined)out.push(p(`${label(l,"writeIn","Write-in")}: ${decoded.writeIn}`));
  return out;
}
export function renderSurveySummary(data:readonly AnswerMap[],names:readonly string[],q:SurveyQuestion,index:number,l:WordLabels):Paragraph[]{
  if(data.length!==names.length)throw new Error("Survey summary participant mismatch");
  const values=data.map(r=>r[`itemNum${index+1}`]);
  const response=(i:number,text:string,detail?:string)=>participantResponseParagraph(i,names[i],text,detail);
  const out=[heading(title(q,index,l),2)];
  const p=(text:string,bold=false)=>paragraph(text,{indent:{start:200}},bold);
  if(q.note)out.push(p(`${label(l,"note","Note")}: ${settingsText(q.note)}`));
  if(q.surveyQuestionType==="information")return out;
  if(isText(q)){
    const responders=values.map((v,i)=>({text:answerText(v),index:i}))
      .filter(({text})=>!isMissing(text));
    out.push(p(label(l,"surveyOnlyRespondents","Only participants who responded to the question are listed.")));
    if(!responders.length)out.push(p(label(l,"surveyNoRespondents","No participants responded to this question.")));
    responders.forEach(({text,index})=>out.push(response(index,text)));
    return out;
  }
  const opts=choiceOptions(q); const total=values.length;
  const count=(name:string,n:number)=>p(`${name}: ${total?(100*n/total).toFixed(1):"0.0"}% (${n})`);
  if(isRating(q)){
    const scale=ratingScale(q);
    const stats=calculateRatingSummary(values,opts.length,scale);
    stats.forEach((stat,i)=>{
      out.push(p(opts[i],true));
      if(scale.length>2)out.push(p(`${label(l,"average","Average")}: ${stat.average===null?"—":stat.average.toFixed(1)}`));
      stat.counts.forEach((n,j)=>out.push(count(scale[j],n)));
      out.push(count(missing(l),stat.missing),count(invalid(l),stat.invalid));
      stat.cells.forEach((cell,j)=>{if(cell.kind==="invalid")out.push(response(j,cell.raw,invalid(l)));});
    });
    values.forEach((v,i)=>{const extra=decodeRatings(v,opts.length,scale.length).extra;if(extra.length)out.push(response(i,extra.join(","),label(l,"extraResponses","Unmatched additional responses")));});
    return out;
  }
  if(q.surveyQuestionType!=="radio")out.push(p(label(l,"multipleResponsesPossible","Multiple responses possible")));
  const stat=calculateChoiceSummary(values,opts.length,q.surveyQuestionType!=="radio");
  opts.forEach((v,i)=>out.push(count(v,stat.counts[i])));
  out.push(count(missing(l),stat.missing),count(invalid(l),stat.invalid));
  stat.decoded.forEach((v,i)=>{
    if(v.kind==="invalid")out.push(response(i,v.raw,invalid(l)));
    if(v.writeIn!==undefined)out.push(response(i,v.writeIn,label(l,"writeIn","Write-in")));
  });
  return out;
}
