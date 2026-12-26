import { heading, paragraph, label } from "./wordText";
import { researchTable, signedScore, percent } from "./wordResearchTable";
import { statementResearchStats } from "./statementResearchStats";
import type { WordBlock,WordLabels,WordRecord } from "./wordExportTypes";

export function wordStatementResearch(data:readonly WordRecord[],statements:readonly string[],headers:readonly number[],labels:WordLabels):WordBlock[]{
  const l=(key:string,fallback:string)=>label(labels,key,fallback);
  const stats=statementResearchStats(data,headers);
  if(stats.length!==statements.length)throw new Error("Statement statistics mismatch");
  const id=(i:number)=>`s${i}`;
  const out:WordBlock[]=[
    heading(l("researchStatementTable","Complete statement statistics"),2),
    paragraph(l("researchDescriptiveNote","Descriptive statistics for the collected Q-sorts. Percentages use all valid Q-sorts; SD is population SD. Minimum and maximum are observed scores.")),
    researchTable([l("researchStatementId","Statement"),l("average","Average"),l("researchMedian","Median"),"SD",l("researchMin","Min"),l("researchMax","Max"),"− %","0 %","+ %"],
      stats.map(s=>[id(s.order),s.average.toFixed(2),s.median.toFixed(2),s.standardDeviation.toFixed(2),signedScore(s.observedMin),signedScore(s.observedMax),percent(s.negativeCount,s.count),percent(s.zeroCount,s.count),percent(s.positiveCount,s.count)])),
    heading(l("researchScoreDistributions","Statement score distributions"),2),
    paragraph(l("researchFrequencyNote","Each cell is a participant count. Statement numbers refer to the statement text in the report. Wide score ranges are split into column blocks.")),
  ];
  // Limit columns so even an unusually wide map remains readable.
  for(let start=0;start<headers.length;start+=10){
    const block=headers.slice(start,start+10);
    out.push(researchTable([l("researchStatementId","Statement"),...block.map(signedScore)],
      stats.map(s=>[id(s.order),...s.frequencies.slice(start,start+10).map(String)]),[2,...block.map(()=>1)]));
  }
  out.push(heading(l("researchPolarized","Polarized statements"),2),
    paragraph(l("researchPolarizedNote","Exploratory listing: statements placed at both the configured negative and positive extreme by at least one participant each. Ranked by the smaller extreme count, then the total extreme count. This is not a test of distinguishing statements.")));
  const ranked=stats.filter(s=>s.bothExtremes>0).sort((a,b)=>b.bothExtremes-a.bothExtremes||(b.minCount+b.maxCount)-(a.minCount+a.maxCount)||a.order-b.order);
  if(!ranked.length)out.push(paragraph(l("noEntries","No entries")));
  else out.push(researchTable([l("researchStatementId","Statement"),signedScore(Math.min(...headers)),signedScore(Math.max(...headers)),l("researchMedian","Median"),"SD"],
    ranked.map(s=>[`${id(s.order)}: ${statements[s.order-1]}`,`${s.minCount} (${percent(s.minCount,s.count)})`,`${s.maxCount} (${percent(s.maxCount,s.count)})`,s.median.toFixed(2),s.standardDeviation.toFixed(2)]),[5,2,2,1,1]));
  return out;
}
