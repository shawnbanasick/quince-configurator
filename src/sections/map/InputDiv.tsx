import { useId, useRef, useState, type KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";
import { MapColorPicker } from "./MapColorPicker";
import { parseCount } from "./mapModel";

interface InputDivProps {
  label: string;
  name: string;
  value: string | number;
  stateDesig: string;
  default: string;
  backgroundCol?: string;
  onChangeCallback: (value: number, name: string) => void;
}
const InputDiv = (props: InputDivProps) => {
  const id = useId();
  const { t } = useTranslation();
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const colorTriggerRef = useRef<HTMLButtonElement>(null);
  const keyboardHint = t("mapColumnKeyboardHint", {
    defaultValue: "Up/Down: adjust count. Alt+Down: choose color.",
  });
  const updateCount = (value: number) => {
    props.onChangeCallback(value, props.name);
    setError("");
  };
  const showError = () =>
    setError(t("invalidMapCapacity", { defaultValue: "Enter a nonnegative whole number." }));
  const handleCountKey = (event: KeyboardEvent<HTMLInputElement>) => {
    // Open the color picker without adding a Tab stop between numeric inputs.
    if (event.altKey && !event.ctrlKey && !event.metaKey && event.key === "ArrowDown") {
      event.preventDefault();
      colorTriggerRef.current?.click();
      return;
    }
    if (event.altKey || event.ctrlKey || event.metaKey ||
        (event.key !== "ArrowUp" && event.key !== "ArrowDown")) return;
    event.preventDefault();
    try {
      const current = parseCount(event.currentTarget.value || "0");
      const next = event.key === "ArrowUp"
        ? Math.min(Number.MAX_SAFE_INTEGER, current + 1)
        : Math.max(0, current - 1);
      updateCount(next);
    } catch {
      showError();
    }
  };
  let ariaValue: number | undefined;
  try { ariaValue = parseCount(props.value ?? 0); } catch { /* Invalid restored value. */ }
  return <div className="flex flex-col justify-center items-center h-[120px] w-auto bg-gray-300 p-1 rounded-md">
    <label className="flex justify-center w-[40px] h-[20px] text-center mb-1" htmlFor={id}>{props.label}</label>
    <input ref={inputRef} id={id} name={props.name} type="text" inputMode="numeric"
      className="flex text-center w-[45px] outline outline-1 bg-yellow-100 outline-gray-600 focus:outline-2 rounded-sm focus:outline-orange-600"
      value={props.value ?? "0"} role="spinbutton"
      aria-valuemin={0} aria-valuemax={Number.MAX_SAFE_INTEGER} aria-valuenow={ariaValue}
      aria-invalid={Boolean(error)} aria-keyshortcuts="ArrowUp ArrowDown Alt+ArrowDown"
      aria-describedby={`${id}-keyboard`} title={error || keyboardHint}
      onKeyDown={handleCountKey}
      onFocus={event => event.currentTarget.select()}
      onBlur={() => setError("")}
      onChange={event => {
        try {
          const raw = event.target.value.trim();
          updateCount(raw === "" ? 0 : parseCount(raw));
        } catch {
          showError();
        }
      }} />
    <span className="sr-only" id={`${id}-keyboard`}>{keyboardHint}</span>
    {error && <span className="sr-only" role="alert">{error}</span>}
    <div className="flex justify-center mt-2">
      <MapColorPicker default={props.default} stateDesig={props.stateDesig}
        triggerTabIndex={-1} triggerRef={colorTriggerRef} returnFocusRef={inputRef} />
    </div>
  </div>;
};
export { InputDiv };
