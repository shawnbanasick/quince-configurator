import type { RefObject } from "react";
import { useStore } from "../../globalState/useStore";
import PopoverPicker from "./PopoverPicker";
import { pickerColor } from "./mapModel";
import { setColumnColor } from "./mapStoreActions";

interface MapColorPickerProps {
  default?: string;
  stateDesig: string;
  left?: boolean;
  triggerTabIndex?: number;
  // React 18 RefObject already allows null in current; use the shared ref shape.
  triggerRef?: { readonly current: HTMLButtonElement | null };
  returnFocusRef?: RefObject<HTMLElement | null>;
  onChange?: unknown; // Kept for compatibility with existing callers.
}
const MapColorPicker = (props: MapColorPickerProps) => {
  const color = useStore(state => state[props.stateDesig]);
  return <PopoverPicker color={pickerColor(color ?? props.default)}
    onChange={value => setColumnColor(props.stateDesig, value)} left={props.left}
    triggerTabIndex={props.triggerTabIndex} triggerRef={props.triggerRef}
    returnFocusRef={props.returnFocusRef} />;
};
export { MapColorPicker };
