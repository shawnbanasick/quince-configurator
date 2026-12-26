import type { Paragraph } from "docx";
import { paragraph,label } from "./wordText";
import type { WordRecord,WordLabels } from "./wordExportTypes";
import { formatRawStatements } from "./formatRawStatements";
export function wordPostsort(data:WordRecord[],statements:string|readonly string[],labels:WordLabels):Paragraph[][]{
  const items=typeof statements==="string"?formatRawStatements(statements):statements;
  return data.map(record=>{
    const output:Paragraph[]=[];
    const groups=Object.entries(record.columns??{}).map(([key,entries])=>({
      key,score:/^columnN\d+$/.test(key)?-Number(key.slice(7)):/^column\d+$/.test(key)?Number(key.slice(6)):NaN,entries,
    }));
    for(const negative of [false,true]){
      output.push(paragraph(negative?label(labels,"negativePostsortComments","Negative postsort comments"):label(labels,"positivePostsortComments","Positive postsort comments"),{indent:{start:200},keepNext:true},true));
      const selected=groups.filter(g=>Number.isFinite(g.score)&&(negative?g.score<0:g.score>=0)).sort((a,b)=>negative?a.score-b.score:b.score-a.score);
      for(const g of selected)for(const entry of g.entries){
        const recovered=entry.slot==null&&typeof entry.value==="string"?/^\(s([1-9]\d*)\):[ \t]?([\s\S]*)$/i.exec(entry.value):null;
        const match=typeof entry.slot==="string"?/^s([1-9]\d*)$/i.exec(entry.slot):null;
        const num=match?Number(match[1]):recovered?Number(recovered[1]):0;
        const statement=num>0&&num<=items.length?items[num-1]:label(labels,"unmatchedComment","Unmatched statement — comment retained");
        const signed=g.score>0?`+${g.score}`:String(g.score);
        output.push(paragraph(`(${label(labels,"columnAbr","Col.")} ${signed}) ${num>0&&num<=items.length?`s${num}: `:""}${statement}`,{indent:{start:400},keepNext:true},true),
          paragraph((recovered?recovered[2]:entry.value)||label(labels,"noResponse","No response"),{indent:{start:400}}));
      }
      if(!selected.some(g=>g.entries.length))output.push(paragraph(label(labels,"noEntries","No entries"),{indent:{start:400}}));
    }
    for(const g of groups.filter(g=>!Number.isFinite(g.score)))for(const entry of g.entries)output.push(paragraph(`${label(labels,"unmatchedComment","Unmatched statement — comment retained")} (${g.key}): ${entry.value}`));
    return output;
  });
}
