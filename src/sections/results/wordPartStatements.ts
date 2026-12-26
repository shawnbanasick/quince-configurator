import type { Paragraph } from "docx";
import { heading, paragraph, label } from "./wordText";
import { formatRawStatements } from "./formatRawStatements";
import { readParticipantSort } from "./extractStatementAnalysisData";
import type { DataObject } from "./extractStatementAnalysisData";
import type { WordLabels } from "./wordExportTypes";
export function wordPartStatements(data:DataObject[],sortHeaders:readonly number[],statements:string|readonly string[],participantIds:readonly string[],labels:WordLabels):Paragraph[] {
  const items=typeof statements==="string"?formatRawStatements(statements):statements;
  if(data.length!==participantIds.length)throw new Error("Participant count mismatch");
  const output=[heading(label(labels,"statementQsortValues","Statement Q-sort values"),1,true)];
  data.forEach((record,i)=>{
    const scores=readParticipantSort(record);
    if(scores.length!==items.length||scores.some(v=>!sortHeaders.includes(v)))throw new Error("Invalid sort");
    output.push(heading(`${label(labels,"participant","Participant")} ${i+1}. ${participantIds[i]}`,2));
    [...sortHeaders].sort((a,b)=>b-a).forEach(score=>{
      const indexes=scores.flatMap((v,index)=>v===score?[index]:[]);
      if(!indexes.length)return;
      output.push(paragraph(`${label(labels,"sortValue","Sort value")} ${score}`,{keepNext:true,indent:{start:200}},true));
      indexes.forEach(index=>output.push(paragraph(`(s${index+1}) ${items[index]}`,{indent:{left:600,hanging:200}})));
    });
  });
  return output;
}
