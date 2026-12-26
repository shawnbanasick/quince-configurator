import type {DataObject} from "./extractStatementAnalysisData";
import {readParticipantSort} from "./extractStatementAnalysisData";
export function createRespondentArray(data: DataObject[]|null|undefined):number[][] {
  if(!data) return [];
  return data.map(readParticipantSort);
}
