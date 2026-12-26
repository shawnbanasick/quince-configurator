interface SplitOptions {maxParts?:number;trim?:boolean;filterEmpty?:boolean;defaultValue?:string[];}
function safeSplit(input:unknown,delimiter=":",options:SplitOptions={}):string[]{
  if(input==null||typeof delimiter!=="string"||!delimiter.length)return options.defaultValue??[];
  let remaining:string;try{remaining=String(input);}catch{return options.defaultValue??[];}
  const parts:string[]=[];
  const limit=options.maxParts;
  if(limit!==undefined&&Number.isSafeInteger(limit)&&limit>0){
    for(let i=0;i<limit-1;i++){const index=remaining.indexOf(delimiter);if(index<0)break;parts.push(remaining.slice(0,index));remaining=remaining.slice(index+delimiter.length);}
    parts.push(remaining);
  }else parts.push(...remaining.split(delimiter));
  const result=options.trim?parts.map(v=>v.trim()):parts;
  return options.filterEmpty?result.filter(Boolean):result;
}
export {safeSplit};export type {SplitOptions};
