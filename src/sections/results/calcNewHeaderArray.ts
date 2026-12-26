/** Full interior range, including zero-capacity columns usable in unforced sorts. */
export function calcNewHeaderArray(pattern: readonly number[]):number[] {
  if(!Array.isArray(pattern)||!pattern.length||pattern.length>20||Array.from(pattern).some(v=>!Number.isSafeInteger(v)||v<0)) throw new Error("Invalid map");
  const first=pattern.findIndex(v=>v>0);
  if(first<0) throw new Error("Empty Q-sort map");
  let last=pattern.length-1; while(pattern[last]===0)last--;
  return Array.from({length:last-first+1},(_,i)=>i+first-6);
}
