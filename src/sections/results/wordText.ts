import { Paragraph, TextRun, HeadingLevel } from "docx";
import type { IParagraphOptions } from "docx";
import type { WordLabels } from "./wordExportTypes";
// Decode formatting only in researcher-supplied question labels; do not strip
// or normalize participant comments, free text, or write-in answers.
export function settingsText(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/\{\{\{\/?(?:b|i|u|mark|center|strong|div|p)\}\}\}/gi,"")
    .replace(/\{\{\{br\s*\/?\}\}\}|<br\s*\/?\s*>|<\/?p\b[^>]*>/gi,"\n")
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,"")
    .replace(/<\/?[a-z][^>]*>/gi,"")
    .replace(/&(nbsp|quot|apos|lt|gt|rt|amp|#x27|#x2f);/gi,(_,k:string)=>({
      nbsp:" ",quot:'"',apos:"'",lt:"<",gt:">",rt:">",amp:"&","#x27":"'","#x2f":"/",
    } as Record<string,string>)[k.toLowerCase()] ?? "")
    .trim();
}
export function textRuns(text: string, bold=false): TextRun[] {
  // Explicit Word line breaks preserve multiline text. XML 1.0 cannot contain
  // most C0 control characters; represent them visibly rather than emit bad XML.
  const safe=text.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]/g,c=>"\\u"+c.charCodeAt(0).toString(16).padStart(4,"0"));
  return safe.split(/\r\n|\n|\r/).map((line,index)=>new TextRun({text:line,bold,...(index?{break:1}:{})}));
}
export function paragraph(text:string, options: Omit<IParagraphOptions,"children"|"text">={}, bold=false): Paragraph {
  return new Paragraph({...options,children:textRuns(text,bold)});
}
export function heading(text:string, level:1|2, pageBreakBefore=false): Paragraph {
  return paragraph(text,{heading:level===1?HeadingLevel.HEADING_1:HeadingLevel.HEADING_2,
    pageBreakBefore,spacing:{before:200,after:80},keepNext:true},true);
}
export function label(labels:WordLabels,key:string,fallback:string):string { return labels[key] || fallback; }

/** A participant's original report number stays stable even in sorted summaries.
 * A real Word hanging indent applies to both automatic wrapping and line breaks.
 */
export function participantResponseParagraph(
  participantIndex: number,
  name: string,
  response: string,
  detail?: string,
): Paragraph {
  const prefix = `${participantIndex + 1}. ${name}${detail ? ` (${detail})` : ""}: `;
  return new Paragraph({
    indent: { start: 600, hanging: 360 },
    spacing: { before: 0, after: 40 },
    children: [...textRuns(prefix, true), ...textRuns(response)],
  });
}
