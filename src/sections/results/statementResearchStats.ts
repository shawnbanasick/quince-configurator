import { calcStatementAnalysisStats } from "./calcStatementAnalysisStats";
import { extractStatementAnalysisData } from "./extractStatementAnalysisData";
import { quantile } from "./wordResearchTable";
import type { WordRecord } from "./wordExportTypes";

export function statementResearchStats(data:readonly WordRecord[],headers:readonly number[]){
  const values=extractStatementAnalysisData([...data]);
  if(!headers.length||new Set(headers).size!==headers.length)throw new Error("Invalid score headers");
  const defined=new Set(headers);
  if(values.some(row=>row.some(v=>!defined.has(v))))throw new Error("Invalid statement score range");
  const stats=calcStatementAnalysisStats(values,Math.max(...headers),Math.min(...headers));
  return stats.map((stat,i)=>{
    const scores=values[i],freq=new Map(headers.map(s=>[s,0]));
    scores.forEach(v=>freq.set(v,freq.get(v)!+1));
    return {...stat,median:quantile(scores,0.5)!,observedMin:Math.min(...scores),observedMax:Math.max(...scores),
      frequencies:headers.map(h=>freq.get(h)!),bothExtremes:Math.min(...headers)<0&&Math.max(...headers)>0?Math.min(stat.minCount,stat.maxCount):0};
  });
}
