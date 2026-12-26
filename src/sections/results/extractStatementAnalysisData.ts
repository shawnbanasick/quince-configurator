export interface DataObject { sort?: number[]; r20?: string; }
export interface ExtractR20Options { filterInvalid?: boolean; defaultValue?: number; }
/** Reject invalid/ragged matrices: zero is a real score, never a filler. */
export function readParticipantSort(record: DataObject): number[] {
  let values:unknown[];
  if(Array.isArray(record.sort)) values=Array.from(record.sort);
  else if(typeof record.r20==="string"&&record.r20.startsWith("sort:")) {
    const tokens=record.r20.slice(5).split("|").map(v=>v.trim());
    if(tokens.some(v=>! /^[+-]?\d+$/.test(v))) throw new Error("Invalid sort token");
    values=tokens.map(Number);
  } else throw new Error("Missing Q-sort");
  if(!values.length||values.some(v=>typeof v!=="number"||!Number.isSafeInteger(v))) throw new Error("Invalid Q-sort");
  return values as number[];
}
export function extractStatementAnalysisData(data: DataObject[], _options: ExtractR20Options={}):number[][] {
  if(!Array.isArray(data)||!data.length) throw new Error("No Q-sorts");
  const rows=data.map(readParticipantSort); const count=rows[0].length;
  if(rows.some(row=>row.length!==count)) throw new Error("Inconsistent statement counts");
  return Array.from({length:count},(_,i)=>rows.map(row=>row[i]));
}
