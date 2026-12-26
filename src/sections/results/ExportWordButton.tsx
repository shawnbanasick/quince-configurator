import React, { useEffect, useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Packer } from "docx";
import * as FileSaver from "file-saver";
import { useStore } from "../../globalState/useStore";
import { prepareWordExport } from "./prepareWordExport";
import { buildWordDocument } from "./buildWordDocument";
import { getWordFilename } from "./wordFilename";
import { makeWordLabels } from "./wordExportLabels";
import { WordExportError } from "./wordExportTypes";
import type { WordErrorCode } from "./wordExportTypes";

interface ExportWordButtonProps { userData?:unknown; participantIdent?:string; partNames?:string[]; }
interface StoreState {
  studyTitle:unknown; currentStatements:unknown; numStatements:unknown; mapInputQsortPattern:unknown;
  surveyQuestionsArray:unknown; showSurvey:unknown; showPostsort:unknown; version?:unknown; rawData?:unknown;
}
const messages:Record<WordErrorCode,string>={
  project:"Load config.xml and provide a valid project name.",statements:"Load valid statements.xml; statement count and text must match.",
  map:"Load a valid Q-sort map.",mapCount:"The Q-sort map and statement count do not match.",results:"Load valid results first.",
  sort:"A participant has missing, invalid or incomplete Q-sort scores.",range:"A participant has a score outside the allowed map range.",
  rawMismatch:"The original CSV does not match the parsed response data. Re-import your results.",
  survey:"The questionnaire settings are missing or invalid.",surveyMismatch:"The results contain item numbers not defined in the loaded questionnaire. Check config.xml and the results file.",
  save:"Unable to create or start downloading the Word document. Please try again.",
};
type Status={kind:"error";code:WordErrorCode;row?:number}|{kind:"requested";filename:string};
export const ExportWordButton=({userData,participantIdent,partNames}:ExportWordButtonProps):React.ReactElement=>{
  const {t}=useTranslation();
  const studyTitle=useStore((s:StoreState)=>s.studyTitle);
  const currentStatements=useStore((s:StoreState)=>s.currentStatements);
  const numStatements=useStore((s:StoreState)=>s.numStatements);
  const mapInputQsortPattern=useStore((s:StoreState)=>s.mapInputQsortPattern);
  const surveyQuestionsArray=useStore((s:StoreState)=>s.surveyQuestionsArray);
  const showSurvey=useStore((s:StoreState)=>s.showSurvey);
  const showPostsort=useStore((s:StoreState)=>s.showPostsort);
  const version=useStore((s:StoreState)=>s.version);
  const rawData=useStore((s:StoreState)=>s.rawData);
  const [isExporting,setIsExporting]=useState(false);
  const [status,setStatus]=useState<Status|null>(null);
  const busy=useRef(false),request=useRef(0),statusId=useId();
  // partNames may be a freshly allocated array each render; equivalent strings
  // should not cancel in-flight work.
  const namesKey=JSON.stringify(partNames??[]);
  useEffect(()=>{setStatus(null);setIsExporting(false);busy.current=false;
    return()=>{request.current++;};
  },[userData,participantIdent,namesKey,studyTitle,currentStatements,numStatements,mapInputQsortPattern,surveyQuestionsArray,showSurvey,showPostsort,version,rawData]);
  const handleExport=async()=>{
    if(busy.current)return;
    busy.current=true;const id=++request.current;setStatus(null);setIsExporting(true);
    try{
      // Yield a browser paint before document construction, which is synchronous.
      await new Promise<void>(resolve=>setTimeout(resolve,0));
      if(id!==request.current)return;
      const prepared=prepareWordExport({userData,participantIdent,partNames,studyTitle,currentStatements,numStatements,mapInputQsortPattern,surveyQuestionsArray,showSurvey,showPostsort,version,rawData});
      const labels=makeWordLabels((key,fallback)=>t(key,{defaultValue:fallback}));
      const filename=getWordFilename(prepared.projectName,prepared.now);
      const blob=await Packer.toBlob(buildWordDocument(prepared,labels));
      if(id!==request.current)return;
      FileSaver.saveAs(blob,filename);setStatus({kind:"requested",filename});
    }catch(error){if(id===request.current)setStatus(error instanceof WordExportError?{kind:"error",code:error.code,row:error.row}:{kind:"error",code:"save"});}
    finally{if(id===request.current){busy.current=false;setIsExporting(false);}}
  };
  if(!Array.isArray(userData)||!userData.length)return <></>;
  return <div className="flex w-full min-w-0 max-w-[240px] flex-col items-center gap-2">
    <button id="export-word-button" type="button" disabled={isExporting} aria-busy={isExporting} aria-describedby={status?statusId:undefined} onClick={handleExport}
      className="flex w-full min-w-0 sm:min-w-[180px] items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 disabled:cursor-wait disabled:opacity-60">
      {isExporting?<svg className="h-5 w-5 shrink-0 animate-spin motion-reduce:animate-none" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" opacity=".3"/><path d="M12 3a9 9 0 0 1 9 9" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg>:<svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M5 15v5h14v-5"/></svg>}
      <span className="min-w-0 break-words">{isExporting?t("exportWordPreparing",{defaultValue:"Preparing Word document…"}):t("downloadWordButton",{defaultValue:"Download Word file"})}</span>
    </button>
    {status?.kind==="error"&&<div id={statusId} role="alert" className="w-full rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800 break-words"><p className="font-semibold mb-1">{t("exportWordErrorTitle",{defaultValue:"Unable to export Word document"})}</p><p>{t("exportWordError_"+status.code,{defaultValue:messages[status.code]})}</p>{status.row!==undefined&&<p>{t("exportWordRow",{defaultValue:"Participant: {{row}}",row:status.row})}</p>}</div>}
    {status?.kind==="requested"&&<p id={statusId} role="status" className="w-full text-center text-xs text-slate-600 break-words">{t("exportWordRequested",{defaultValue:"Download requested: {{filename}}",filename:status.filename})}</p>}
  </div>;
};
