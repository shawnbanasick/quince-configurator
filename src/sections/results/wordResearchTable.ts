import { Paragraph, Table, TableCell, TableRow, TableLayoutType, WidthType } from "docx";
import { textRuns } from "./wordText";

/** Fixed, readable tables with repeatable headers and no split rows. */
export function researchTable(headers: readonly string[], rows: readonly (readonly string[])[], weights?: readonly number[]): Table {
  const ratios=weights??headers.map(()=>1);
  if(ratios.length!==headers.length || rows.some(row=>row.length!==headers.length))throw new Error("Research table column mismatch");
  const total=ratios.reduce((a,b)=>a+b,0);
  const widths=ratios.map(w=>Math.floor(10000*w/total));
  const makeRow=(values:readonly string[],header=false)=>new TableRow({
    tableHeader:header,cantSplit:true,
    children:values.map((value,i)=>new TableCell({
      width:{size:widths[i],type:WidthType.DXA},
      margins:{top:40,bottom:40,left:65,right:65},
      ...(header?{shading:{fill:"E5E7EB"}}:{}),
      children:[new Paragraph({alignment:i===0?"left":"center",spacing:{before:0,after:0},children:textRuns(value,header)})],
    })),
  });
  return new Table({width:{size:100,type:WidthType.PERCENTAGE},layout:TableLayoutType.FIXED,columnWidths:widths,
    rows:[makeRow(headers,true),...rows.map(row=>makeRow(row))]});
}
export const signedScore=(score:number)=>score>0?`+${score}`:String(score);
export const percent=(count:number,total:number)=>total>0?`${(100*count/total).toFixed(1)}%`:"—";
export function quantile(values:readonly number[],p:number):number|null{
  if(!values.length)return null;
  const sorted=[...values].sort((a,b)=>a-b);
  const position=(sorted.length-1)*p, lower=Math.floor(position),upper=Math.ceil(position);
  return sorted[lower]+(sorted[upper]-sorted[lower])*(position-lower);
}
