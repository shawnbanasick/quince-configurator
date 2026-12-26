import type { WordRecord } from "./wordExportTypes";
export interface PostsortEntry {
  participantIndex:number;
  score:number|null;
  column:string;
  slot:string|null;
  statementNumber:number|null;
  text:string;
  responded:boolean;
}
export function collectPostsortEntries(data:readonly WordRecord[],statementCount:number):PostsortEntry[]{
  return data.flatMap((record,participantIndex)=>Object.entries(record.columns??{}).flatMap(([column,entries])=>{
    const match=/^column(N)?(\d+)$/.exec(column);
    const score=match&&Number.isSafeInteger(Number(match[2]))?Number(match[2])*(match[1]?-1:1):null;
    return entries.map(entry=>{
      const recovered=entry.slot==null?/^\((s[1-9]\d*)\):[ \t]?([\s\S]*)$/i.exec(entry.value):null;
      const slot=recovered?recovered[1]:entry.slot;
      const text=recovered?recovered[2]:entry.value;
      const id=typeof slot==="string"?/^s([1-9]\d*)$/i.exec(slot):null;
      const n=id?Number(id[1]):0;
      return {participantIndex,score,column,slot,statementNumber:n>=1&&n<=statementCount?n:null,text,
        responded:!!text.trim()&&!/^no response$/i.test(text.trim())};
    });
  }));
}
export function postsortResearchStats(data:readonly WordRecord[],statementCount:number){
  const entries=collectPostsortEntries(data,statementCount);
  const responded=entries.filter(e=>e.responded);
  const perStatement=Array.from({length:statementCount},(_,i)=>({statement:i+1,positive:0,negative:0,neutral:0,unknown:0,total:0}));
  responded.forEach(e=>{
    if(e.statementNumber===null)return;
    const row=perStatement[e.statementNumber-1];row.total++;
    row[e.score===null?"unknown":e.score>0?"positive":e.score<0?"negative":"neutral"]++;
  });
  return {recordedSlots:entries.length,comments:responded.length,participants:new Set(responded.map(e=>e.participantIndex)).size,
    participantsWithSlots:new Set(entries.map(e=>e.participantIndex)).size,
    positive:responded.filter(e=>e.score!==null&&e.score>0).length,negative:responded.filter(e=>e.score!==null&&e.score<0).length,
    neutral:responded.filter(e=>e.score===0).length,unknown:responded.filter(e=>e.score===null).length,
    unmatched:responded.filter(e=>e.statementNumber===null).length,
    statements:perStatement.filter(s=>s.total>0).length,
    meanCharacters:responded.length?responded.reduce((a,e)=>a+Array.from(e.text.trim()).length,0)/responded.length:null,
    perStatement};
}
