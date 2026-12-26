import { Header, Paragraph, TextRun, Tab, TabStopType, PageNumber } from "docx";
export function getSection1Headers(name:string,page="pg.",of="of"){
  return {default:new Header({children:[new Paragraph({style:"bodyStyle1",
    tabStops:[{type:TabStopType.RIGHT,position:10000}],
    children:[new TextRun(name),new TextRun({children:[new Tab(),page+" ",PageNumber.CURRENT," "+of+" ",PageNumber.TOTAL_PAGES]})]})]})};
}
