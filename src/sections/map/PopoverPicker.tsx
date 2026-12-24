import { useCallback, useEffect, useId, useRef, useState, type RefObject } from "react";
import { createPortal } from "react-dom";
import { HexColorPicker, HexColorInput } from "react-colorful";
import { useTranslation } from "react-i18next";
import { useClickOutside } from "./useClickOutside";

interface PickerProps {
  color: string;
  onChange: (color: string) => void;
  left?: boolean;
  triggerTabIndex?: number;
  triggerRef?: RefObject<HTMLButtonElement | null>;
  returnFocusRef?: RefObject<HTMLElement | null>;
}
const PopoverPicker = ({ color, onChange, triggerTabIndex = 0, triggerRef, returnFocusRef }: PickerProps) => {
  const { t } = useTranslation();
  const id = useId();
  const internalTrigger = useRef<HTMLButtonElement>(null);
  const trigger = triggerRef ?? internalTrigger;
  const openedWithKeyboard = useRef(false);
  const popover = useRef<HTMLDivElement>(null);
  const [isOpen, toggle] = useState(false);
  const [position, setPosition] = useState({ left: 0, top: 0 });
  const close = useCallback(() => toggle(false), []);
  // The popover is portalled, so both trigger and popup must count as inside.
  useClickOutside(popover, event => {
    if (event.target instanceof Node && trigger.current?.contains(event.target)) return;
    close();
  }, isOpen);
  useEffect(() => {
    if (!isOpen) return;
    const update = () => {
      const rect = trigger.current?.getBoundingClientRect();
      if (!rect) return;
      const width = Math.min(240, window.innerWidth - 16);
      const height = popover.current?.offsetHeight ?? 280;
      setPosition({
        left: Math.max(8, Math.min(rect.left, window.innerWidth - width - 8)),
        top: Math.max(8, rect.bottom + height + 8 <= window.innerHeight ? rect.bottom + 8 : rect.top - height - 8),
      });
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        const target = openedWithKeyboard.current ? returnFocusRef?.current ?? trigger.current : trigger.current;
        target?.focus();
      }
    };
    update();
    if (openedWithKeyboard.current) popover.current?.querySelector("input")?.focus();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    document.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
      document.removeEventListener("keydown", escape);
    };
  }, [isOpen, close, trigger, returnFocusRef]);
  const label = t("chooseColumnColor", { defaultValue: "Choose column color" });
  return <div className="relative">
    <button ref={trigger} type="button" tabIndex={triggerTabIndex} className={`flex w-8 h-8 rounded-lg outline outline-gray-600 ${isOpen ? "outline-4" : "outline-1"}`}
      style={{ backgroundColor: color }} aria-label={label} aria-expanded={isOpen}
      aria-controls={isOpen ? id : undefined}
      onClick={event => {
        if (!isOpen) openedWithKeyboard.current = event.detail === 0;
        toggle(open => !open);
      }} />
    {isOpen && createPortal(
      <div ref={popover} id={id} role="group" aria-label={label}
        className="fixed flex flex-col items-center overflow-auto rounded-lg shadow-lg z-[1000] p-4 bg-slate-300 outline outline-1 outline-gray-600"
        style={{ ...position, width: "min(240px, calc(100vw - 16px))", maxHeight: "calc(100vh - 16px)" }}>
        <HexColorPicker color={color} onChange={onChange} />
        <HexColorInput prefixed color={color} onChange={onChange} aria-label={t("hexColor", { defaultValue: "Hexadecimal color" })}
          className="pl-3 mt-3 rounded-md p-1 w-full" />
      </div>, document.body)}
  </div>;
};
export default PopoverPicker;
