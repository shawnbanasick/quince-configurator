import {getCurrentDateTime} from "./getCurrentDateTime";
export function getWordFilename(project:string,now:Date):string{
  const safe=project.replace(/[<>:"/\\|?*\x00-\x1f\x7f]/g,"_").trim().replace(/[. ]+$/,"");
  const encoder=new TextEncoder();let title="",size=0;
  for(const ch of safe){const n=encoder.encode(ch).length;if(size+n>150)break;title+=ch;size+=n;}
  title=title.replace(/[. ]+$/,"")||"project";
  return `Quince_Results_${title}_${getCurrentDateTime(now).replace(" @ ","_").replace(/:/g,"-")}.docx`;
}
