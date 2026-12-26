import type { Paragraph } from "docx";
import { heading, paragraph, label } from "./wordText";
import { extractStatementAnalysisData } from "./extractStatementAnalysisData";
import type { DataObject } from "./extractStatementAnalysisData";
import { calcStatementAnalysisStats } from "./calcStatementAnalysisStats";
import type { ArrayStatistics } from "./calcStatementAnalysisStats";
import { formatRawStatements } from "./formatRawStatements";
import type { WordLabels } from "./wordExportTypes";
export function wordStatementAnalysis(data:DataObject[],statements:string|readonly string[],qSortHeaderNumbers:readonly (string|number)[],labels:WordLabels):Paragraph[]{
  const items=typeof statements==="string"?formatRawStatements(statements):statements;
  const headers=qSortHeaderNumbers.map(Number); if(!headers.length||headers.some(v=>!Number.isSafeInteger(v)))throw new Error("Invalid headers");
  const min=Math.min(...headers),max=Math.max(...headers);
  const values=extractStatementAnalysisData(data);
  if(values.length!==items.length||values.some(col=>col.some(v=>v<min||v>max)))throw new Error("Invalid statement scores");
  const stats=calcStatementAnalysisStats(values,max,min);
  const output=[heading(label(labels,"statementStatistics","Statement statistics"),1,true)];
  const display=(s:ArrayStatistics)=>`s${String(s.order).padStart(2,"0")}`;
  output.push(heading(label(labels,"highestToLowestAverage","Highest to lowest average"),2));
  [...stats].sort((a,b)=>b.average-a.average).forEach(s=>output.push(paragraph(`${display(s)} (${s.average.toFixed(2)}): ${items[s.order-1]}`)));
  output.push(heading(label(labels,"researchScoreVariability","Statement score variability")+` (${label(labels,"populationSd","population SD")})`,2));
  [...stats].sort((a,b)=>a.standardDeviation-b.standardDeviation).forEach(s=>output.push(paragraph(`${display(s)} (${s.standardDeviation.toFixed(2)}): ${items[s.order-1]}`)));
  const counts=(key:"maxCount"|"minCount"|"zeroCount",title:string,skipEmpty=false)=>{
    const ranked=stats.filter(s=>s[key]>0).sort((a,b)=>b[key]-a[key]);
    if(skipEmpty&&!ranked.length)return;
    output.push(heading(title+` (${label(labels,"countPercent","Count / percent")})`,2));
    if(!ranked.length){output.push(paragraph(label(labels,"noEntries","No entries")));return;}
    const limit=ranked[Math.min(9,ranked.length-1)][key]; // exact count, include ties
    ranked.filter(s=>s[key]>=limit).forEach((s,i)=>output.push(paragraph(`${i+1}. ${display(s)} (${s[key]}, ${(100*s[key]/s.count).toFixed(1)}%): ${items[s.order-1]}`)));
  };
  counts("maxCount",label(labels,"statementsWithAHighCountOfMax","Statements with a high count of maximum scores")+` "${max}"`);
  counts("minCount",label(labels,"statementsWithAHighCountOfMin","Statements with a high count of minimum scores")+` "${min}"`);
  counts("zeroCount",label(labels,"statementsWithAHighCountOfZero","Statements with a high count of zero scores"),true);
  return output;
}
