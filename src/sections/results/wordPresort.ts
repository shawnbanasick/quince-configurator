import type { Paragraph } from "docx";
import { paragraph,label } from "./wordText";
import type { WordRecord,WordLabels } from "./wordExportTypes";
export function wordPresort(data:WordRecord[],labels:WordLabels):Paragraph[][]{
  return data.map(record=>{
    const lines=[paragraph(label(labels,"presortValues","Presort values"),{indent:{start:200},keepNext:true},true)];
    const missing=label(labels,"notCollected","Not collected");
    const categories=[["pos","Positively"],["neu","Neutral"],["neg","Negatively"]] as const;
    for(const [key,suffix] of categories){
      const value=record.counts?.[key];
      lines.push(paragraph(`${label(labels,"numberOfStatementsViewed"+suffix,"Count "+suffix)}: ${typeof value==="number"&&Number.isSafeInteger(value)&&value>=0?value:missing}`,{indent:{start:400}}));
    }
    for(const [key,suffix] of categories){
      const values=record.items?.[key];
      const valid=Array.isArray(values)&&values.every(v=>Number.isSafeInteger(v)&&v>0&&v<=record.sort.length);
      lines.push(paragraph(`${label(labels,"statementsViewed"+suffix,"Statements "+suffix)}: ${valid?values!.join(", "):missing}`,{indent:{start:400}}));
      if(valid&&record.counts?.[key]!==undefined&&record.counts[key]!==values!.length)lines.push(paragraph(label(labels,"presortMismatch","Presort count and list differ."),{indent:{start:400}}));
    }
    return lines;
  });
}
