import { Paragraph, TextRun, Table, TableCell, TableRow, WidthType, TableLayoutType } from "docx";
import { paragraph, label } from "./wordText";
import type { WordBlock, WordLabels } from "./wordExportTypes";
export function groupSortStatements(scores:readonly number[],headers:readonly number[],numbers:readonly number[]):number[][] {
  if(scores.length!==numbers.length)throw new Error("Q-sort length mismatch");
  const columns=headers.map(()=>[] as number[]);
  const lookup=new Map(headers.map((v,i)=>[v,i]));
  scores.forEach((score,i)=>{const index=lookup.get(score);if(index===undefined)throw new Error("Score outside grid");columns[index].push(numbers[i]);});
  return columns;
}
export function wordSorts(data:readonly unknown[], _partNames:readonly string[]|undefined, statementNumArray:readonly number[],
  respondentArray:readonly number[][], newHeaderArray:readonly number[], mapInputQsortPattern:readonly number[], labels:WordLabels):WordBlock[][] {
  if(data.length!==respondentArray.length)throw new Error("Q-sort row mismatch");
  return respondentArray.map(scores=>{
    const cols=groupSortStatements(scores,newHeaderArray,statementNumArray);
    const height=Math.max(...mapInputQsortPattern,...cols.map(c=>c.length));
    const cellWidth=Math.floor(10000/newHeaderArray.length);
    const makeCell=(text:string,header=false)=>new TableCell({width:{size:cellWidth,type:WidthType.DXA},margins:{top:30,bottom:30,left:30,right:30},
      children:[new Paragraph({alignment:"center",spacing:{after:0},children:[new TextRun({text,bold:header,size:18})]})],
      ...(header?{shading:{fill:"E5E7EB"}}:{})});
    const rows=[new TableRow({tableHeader:true,cantSplit:true,children:newHeaderArray.map(v=>makeCell(v>0?`+${v}`:String(v),true))})];
    for(let i=0;i<height;i++) rows.push(new TableRow({cantSplit:true,children:cols.map(col=>makeCell(col[i]===undefined?"":String(col[i])))}));
    return [paragraph(label(labels,"qSortGrid","Q-sort grid"),{keepNext:true,spacing:{before:100,after:50}},true),
      new Table({width:{size:100,type:WidthType.PERCENTAGE},layout:TableLayoutType.FIXED,columnWidths:newHeaderArray.map(()=>cellWidth),rows})];
  });
}
