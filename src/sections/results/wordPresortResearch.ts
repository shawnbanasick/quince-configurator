import { heading,paragraph,label } from "./wordText";
import { researchTable,percent } from "./wordResearchTable";
import { presortResearchStats } from "./presortResearchStats";
import type { WordBlock,WordRecord,WordLabels } from "./wordExportTypes";

export function wordPresortResearch(data:readonly WordRecord[],n:number,labels:WordLabels):WordBlock[]{
  const l=(k:string,f:string)=>label(labels,k,f);
  const stats=presortResearchStats(data,n);
  const cats=[l("researchNegative","Negative"),l("researchNeutral","Neutral"),l("researchPositive","Positive")];
  const out:WordBlock[]=[heading(l("researchPresort","Presort summary statistics"),1,true),
    paragraph(`${l("researchCompletePresorts","Complete presorts")}: ${stats.valid} / ${data.length}; ${l("researchExcludedPresorts","Missing or inconsistent presorts")}: ${stats.excluded}`),
    paragraph(l("researchPresortNote","Only complete, non-overlapping presort classifications are included. Percentages use the number of complete presorts."))];
  if(!stats.valid){out.push(paragraph(l("noEntries","No entries")));return out;}
  out.push(researchTable([l("researchStatementId","Statement"),...cats],stats.counts.map((row,i)=>[`s${i+1}`,...row.map(c=>`${c} (${percent(c,stats.valid)})`)]),[2,2,2,2]),
    heading(l("researchTransitions","Presort-to-final-sort comparison"),2),
    paragraph(l("researchTransitionNote","Counts pool statement placements from complete presorts. Percentages are calculated within each initial category. Final categories use the sign of the Q-sort score; movement does not establish a change in opinion.")),
    researchTable([l("researchInitial","Initial category"),...cats.map(c=>`${l("researchFinal","Final")} ${c}`)],
      stats.transitions.map((row,i)=>[cats[i],...row.map(c=>`${c} (${percent(c,row.reduce((a,b)=>a+b,0))})`)]),[2,2,2,2]));
  return out;
}
