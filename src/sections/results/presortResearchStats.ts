import type { WordRecord } from "./wordExportTypes";
export const presortCategories=["neg","neu","pos"] as const;
type Category=typeof presortCategories[number];

/** Accept only complete, mutually exclusive presort partitions. A zero count
 * permits an omitted list or the legacy [0] placeholder; no other gaps guessed. */
export function readPresort(record:WordRecord,n:number):Category[]|null{
  const result:Array<Category|undefined>=Array(n).fill(undefined);
  for(const key of presortCategories){
    const count=record.counts?.[key];
    let items=record.items?.[key];
    if(count===0&&(!items?.length||(items.length===1&&items[0]===0)))items=[];
    if(!Array.isArray(items)||count!==undefined&&count!==items.length)return null;
    for(const id of items){
      if(!Number.isSafeInteger(id)||id<1||id>n||result[id-1]!==undefined)return null;
      result[id-1]=key;
    }
  }
  return result.every(x=>x!==undefined)?result as Category[]:null;
}
export function presortResearchStats(data:readonly WordRecord[],n:number){
  const counts=Array.from({length:n},()=>[0,0,0]);
  const transitions=presortCategories.map(()=>[0,0,0]);
  let valid=0;
  data.forEach(r=>{
    const categories=readPresort(r,n);
    if(!categories)return;
    valid++;
    categories.forEach((c,i)=>{
      const index=presortCategories.indexOf(c);
      counts[i][index]++;
      const final=r.sort[i];
      transitions[index][final<0?0:final===0?1:2]++;
    });
  });
  return {valid,excluded:data.length-valid,counts,transitions};
}
