import { useStore } from "../../globalState/useStore";
import { countUpdate, MAP_COLUMNS } from "./mapModel";
import { applyMapPatch } from "./mapStoreActions";

const setClearAllColNumbers = () =>
  applyMapPatch(countUpdate(MAP_COLUMNS.map(() => 0), useStore.getState().numStatements));

export { setClearAllColNumbers };
