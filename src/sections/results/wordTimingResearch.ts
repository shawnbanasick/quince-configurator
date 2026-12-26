import { heading, paragraph,label } from "./wordText";
import { researchTable,quantile } from "./wordResearchTable";
import type { WordBlock,WordRecord,WordLabels } from "./wordExportTypes";

const pages=["consent","welcome","presort","refine","sort","postsort","survey"];
export function parseRecordedTime(input:unknown):number|null{
  if(typeof input!=="string")return null;
  const m=/^(\d+):([0-5]\d):([0-5]\d)$/.exec(input.trim());
  if(!m)return null;
  const seconds=Number(m[1])*3600+Number(m[2])*60+Number(m[3]);
  return Number.isSafeInteger(seconds)?seconds:null;
}
function summarize(values:number[]){
  return {count:values.length,mean:values.length?values.reduce((a,b)=>a+b,0)/values.length:null,
    median:quantile(values,.5),q1:quantile(values,.25),q3:quantile(values,.75),
    min:values.length?Math.min(...values):null,max:values.length?Math.max(...values):null};
}
export function timingResearchStats(data:readonly WordRecord[]){
  const observed=pages.filter(p=>data.some(r=>Object.prototype.hasOwnProperty.call(r.timing??{},p)));
  const rows=observed.map(key=>{
    const parsed=data.map(r=>parseRecordedTime(r.timing?.[key]));
    return {key,...summarize(parsed.filter((x):x is number=>x!==null))};
  });
  const totals:number[]=[];
  if(observed.length)data.forEach(r=>{
    const values=observed.map(p=>parseRecordedTime(r.timing?.[p]));
    if(values.every((v):v is number=>v!==null)){
      const sum=values.reduce((a,b)=>a+b,0);
      if(Number.isSafeInteger(sum))totals.push(sum);
    }
  });
  return {rows,total:summarize(totals)};
}
function duration(value:number|null):string{
  if(value===null)return "—";
  const rounded=Math.round(value),h=Math.floor(rounded/3600),m=Math.floor(rounded/60)%60,s=rounded%60;
  return [h,m,s].map(v=>String(v).padStart(2,"0")).join(":");
}
export function wordTimingResearch(data:readonly WordRecord[],labels:WordLabels):WordBlock[]{
  const l=(k:string,f:string)=>label(labels,k,f);
  const {rows,total}=timingResearchStats(data);
  const out:WordBlock[]=[heading(l("researchTiming","Time-on-task summary"),1,true),
    paragraph(l("researchTimingNote","Recorded page times (HH:MM:SS), not necessarily active task time. Blank or invalid durations are excluded, recorded zero is retained. Total recorded time uses only participants with valid times for every page represented in the data. Quartiles use linear interpolation."))];
  if(!rows.length){out.push(paragraph(l("noEntries","No entries")));return out;}
  out.push(researchTable([l("researchStage","Stage"),"n",l("researchMedian","Median"),"Q1–Q3",l("average","Average"),l("researchMin","Min"),l("researchMax","Max")],
    [...rows.map(row=>({...row,title:l(row.key+"Page",row.key)})),{...total,title:l("researchTotalRecordedTime","Total recorded time")}].map(r=>[r.title,`${r.count}/${data.length}`,duration(r.median),`${duration(r.q1)}–${duration(r.q3)}`,duration(r.mean),duration(r.min),duration(r.max)]),[2,1,2,3,2,2,2]));
  return out;
}
