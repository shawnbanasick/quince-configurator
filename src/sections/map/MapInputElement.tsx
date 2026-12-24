import { useEffect } from "react";
import { useStore } from "../../globalState/useStore";
import { InputDiv } from "./InputDiv";
import { useTranslation } from "react-i18next";
import { MAP_COLUMNS, countUpdate, readCounts } from "./mapModel";
import { setColumnCount } from "./mapStoreActions";

type Column = typeof MAP_COLUMNS[number];
const MapColumnInput = ({ column }: { column: Column }) => {
  const value = useStore(state => state[column.countKey]);
  const color = useStore(state => state[column.colorKey]);
  return <InputDiv label={String(column.score)} name={column.name}
    value={value} stateDesig={column.colorKey} default={color}
    onChangeCallback={setColumnCountFromInput} />;
};
const setColumnCountFromInput = (value: number, name: string) => setColumnCount(name, value);

const MapInputElement = ({ numStatements }: { numStatements: number }) => {
  const { t } = useTranslation();
  // A primitive selector avoids returning a fresh array on every store notification.
  const countSignature = useStore(state => MAP_COLUMNS.map(c => String(state[c.countKey] ?? "0")).join(","));
  let counts: number[] | undefined;
  try { counts = readCounts(useStore.getState()); } catch { /* Show invalid data instead of crashing. */ }
  const total = counts?.reduce((sum, count) => sum + count, 0);
  const difference = total === undefined ? undefined : numStatements - total;
  useEffect(() => {
    const state = useStore.getState();
    try {
      const patch = countUpdate(readCounts(state), numStatements);
      if (Object.keys(patch).some(key => JSON.stringify(state[key]) !== JSON.stringify(patch[key]))) {
        useStore.setState(patch);
      }
    } catch {
      if (state.allStatementsAllocated) useStore.setState({ allStatementsAllocated: false });
    }
  }, [countSignature, numStatements]);
  const color = difference === 0 ? "bg-green-200" : difference === undefined || difference < 0 ? "bg-red-100" : "bg-white";
  const title = numStatements <= 0 ? t("noStatementsLoaded") :
    difference === undefined ? t("invalidMapCapacity", { defaultValue: "Column capacities must be nonnegative whole numbers." }) :
    difference === 0 ? t("allStatementsAssigned") :
    difference > 0 ? `${t("statementsLeft")}: ${difference}` :
    `${t("overAllocatedStatements")} ${-difference}`;
  return (
    <div className="flex flex-col items-center justify-center mt-4 mb-1 w-auto">
      <div className="flex flex-row w-[94%] items-center gap-4">
        <div className="flex items-center min-h-[50px] pr-4">{t("qSortPattern")} &gt;&gt;&gt;</div>
        <div className={`flex p-2 rounded-sm items-center ${color}`} role="status">{title}</div>
      </div>
      <div className="flex flex-row gap-1 w-auto flex-wrap items-center justify-center">
        {MAP_COLUMNS.map(column => <MapColumnInput key={column.score} column={column} />)}
      </div>
    </div>
  );
};
export { MapInputElement };
