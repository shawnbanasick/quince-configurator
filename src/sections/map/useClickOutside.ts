import { useEffect, useRef } from "react";

const useClickOutside = (
  ref: { current: HTMLElement | null },
  handler: (event: PointerEvent) => void,
  enabled = true,
) => {
  const latestHandler = useRef(handler);
  useEffect(() => { latestHandler.current = handler; }, [handler]);
  useEffect(() => {
    if (!enabled) return;
    let outsidePointer: number | null = null;
    const isInside = (event: PointerEvent) =>
      event.target instanceof Node && ref.current?.contains(event.target);
    const down = (event: PointerEvent) => {
      outsidePointer = ref.current && !isInside(event) ? event.pointerId : null;
    };
    const up = (event: PointerEvent) => {
      const outside = outsidePointer === event.pointerId;
      outsidePointer = null;
      if (outside && ref.current && !isInside(event)) latestHandler.current(event);
    };
    const cancel = () => { outsidePointer = null; };
    document.addEventListener("pointerdown", down, true);
    document.addEventListener("pointerup", up, true);
    document.addEventListener("pointercancel", cancel, true);
    return () => {
      document.removeEventListener("pointerdown", down, true);
      document.removeEventListener("pointerup", up, true);
      document.removeEventListener("pointercancel", cancel, true);
    };
  }, [ref, enabled]);
};
export { useClickOutside };
