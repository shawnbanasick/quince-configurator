import { heading,paragraph,label } from "./wordText";
import { researchTable,percent } from "./wordResearchTable";
import { postsortResearchStats } from "./postsortResearchData";
import type { WordBlock,WordRecord,WordLabels } from "./wordExportTypes";
export function wordPostsortResearch(data:readonly WordRecord[],statements:readonly string[],labels:WordLabels):WordBlock[]{
  const l=(k:string,f:string)=>label(labels,k,f);
  const s=postsortResearchStats(data,statements.length);
  const out:WordBlock[]=[heading(l("researchPostsortStats","Post-sort comment statistics"),1,true),
    paragraph(l("researchPostsortNote","Counts use recorded comment entries, including comments with unknown columns or unmatched statements. Completion is based only on recorded slots, not assumed opportunities. Blank and no-response entries are excluded from comment counts.")),
    researchTable([l("researchMetric","Statistic"),l("researchValue","Value")],[
      [l("researchTotalComments","Total post-sort comments"),String(s.comments)],
      [l("researchCommentParticipants","Participants with comments"),`${s.participants}/${data.length} (${percent(s.participants,data.length)})`],
      [l("researchSlotParticipants","Participants with recorded comment slots"),`${s.participantsWithSlots}/${data.length}`],
      [l("researchMeanComments","Mean comments per participant"),data.length?(s.comments/data.length).toFixed(2):"—"],
      [l("researchSlotCompletion","Recorded slot completion"),`${s.comments}/${s.recordedSlots} (${percent(s.comments,s.recordedSlots)})`],
      [l("researchPositiveComments","Positive-column comments"),String(s.positive)],
      [l("researchNegativeComments","Negative-column comments"),String(s.negative)],
      [l("researchNeutralComments","Zero-column comments"),String(s.neutral)],
      [l("researchUnknownComments","Unknown-column comments"),String(s.unknown)],
      [l("researchCommentStatements","Statements with matched comments"),`${s.statements}/${statements.length}`],
      [l("researchUnmatchedComments","Unmatched comments"),String(s.unmatched)],
      [l("researchCommentLength","Mean comment length (Unicode characters)"),s.meanCharacters===null?"—":s.meanCharacters.toFixed(1)],
    ],[3,2])];
  const ranked=s.perStatement.filter(r=>r.total>0).sort((a,b)=>b.total-a.total||a.statement-b.statement);
  if(ranked.length){
    const top=(score:(row:typeof ranked[number])=>number)=>{
      const sorted=ranked.filter(r=>score(r)>0).sort((a,b)=>score(b)-score(a)||a.statement-b.statement);
      if(!sorted.length)return "—";
      const cutoff=score(sorted[Math.min(4,sorted.length-1)]);
      return sorted.filter(r=>score(r)>=cutoff).map(r=>`s${r.statement} (${score(r)})`).join(", ");
    };
    out.push(heading(l("researchCommentHighlights","Comment highlights (top five plus ties)"),2),
      researchTable([l("researchMetric","Statistic"),l("researchStatementId","Statement")],[
        [l("researchPositiveComments","Positive-column comments"),top(r=>r.positive)],
        [l("researchNegativeComments","Negative-column comments"),top(r=>r.negative)],
        [l("researchBothSides","Comments on both sides (smaller count)"),top(r=>Math.min(r.positive,r.negative))],
      ],[2,5]));
    out.push(heading(l("researchCommentRanking","Statement comment counts (ranked)"),2),
      paragraph(l("researchCommentRankingNote","Positive, negative, neutral and unknown refer to the recorded column, not sentiment. Both positive and negative counts greater than zero identify statements with comments from opposite sides of the grid.")),
      researchTable([l("researchStatementId","Statement"),l("researchPositive","Positive"),l("researchNegative","Negative"),l("researchNeutral","Neutral"),l("researchUnknownValues","Unknown"),l("researchTotal","Total")],
      ranked.map(r=>[`s${r.statement}: ${statements[r.statement-1]}`,String(r.positive),String(r.negative),String(r.neutral),String(r.unknown),String(r.total)]),[5,1.5,1.5,1.5,1.5,1]));
  }
  return out;
}
