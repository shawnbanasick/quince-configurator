import type { Paragraph } from "docx";
import { paragraph,label } from "./wordText";
import type { WordRecord,WordLabels } from "./wordExportTypes";
export function wordTime(data:WordRecord[],labels:WordLabels):Paragraph[][]{
  return data.map(record=>{
    const lines=[paragraph(label(labels,"timeOnPage","Time on page"),{indent:{start:200},keepNext:true},true)];
    const entries=Object.entries(record.timing??{});
    if(!entries.length)lines.push(paragraph(label(labels,"notCollected","Not collected"),{indent:{start:400}}));
    for(const [key,value] of entries)lines.push(paragraph(`${label(labels,key+"Page",key)}: ${value??label(labels,"notCollected","Not collected")}`,{indent:{start:400}}));
    return lines;
  });
}
