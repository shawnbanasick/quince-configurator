// Preserve former last-element interpretation without mutating the caller.
export function safeShiftToNumber(array:readonly unknown[]):number|null{
  if(!Array.isArray(array)||!array.length)return null;
  const value=array[array.length-1];
  if(value==null)return null;
  try{const text=String(value).trim();if(!text)return null;const n=Number(text);return Number.isFinite(n)?n:null;}catch{return null;}
}
