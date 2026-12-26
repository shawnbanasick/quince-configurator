import { Footer, Paragraph, TextRun, Tab, TabStopType } from "docx";
export function getSection1Footers(dateTime:string,version:string){
  return {default:new Footer({children:[new Paragraph({style:"bodyStyle1",tabStops:[{type:TabStopType.RIGHT,position:10000}],
    children:[new TextRun(`Quince Configurator${version?" v"+version:""}`),new TextRun({children:[new Tab(),dateTime]})]})]})};
}
