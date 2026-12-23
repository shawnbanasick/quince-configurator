import React, { useState, useEffect, useRef } from "react";
// import { BlockPicker as Picker, ColorResult } from "react-color";
import { SketchPicker as Picker, ColorResult } from "react-color";
interface ColorPickerProps {
  baseColor: string;
  /** The parent should update `baseColor` in response to this. */
  onChange: (color: string) => void;
  disabled?: boolean;
}

const ColorPicker: React.FC<ColorPickerProps> = ({
  baseColor,
  onChange,
  disabled = false,
}) => {
  const [showPicker, setShowPicker] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Don't let the picker reappear when the control is re-enabled.
  useEffect(() => {
    if (disabled) setShowPicker(false);
  }, [disabled]);

  useEffect(() => {
    if (!showPicker) return;

    function handleClickOutside(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setShowPicker(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setShowPicker(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showPicker]);

  const handleColorChange = (color: ColorResult) => {
    onChange(color.hex);
  };

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        ref={triggerRef}
        type="button"
        aria-label={`Choose color, current color ${baseColor}`}
        aria-expanded={showPicker && !disabled}
        disabled={disabled}
        className="block h-5 w-10 rounded-md border border-slate-400 disabled:cursor-not-allowed disabled:opacity-50"
        style={{ backgroundColor: baseColor }}
        onClick={() => setShowPicker((open) => !open)}
      />
      {showPicker && !disabled && (
        <div className="absolute left-1/2 top-full z-10 mt-3 -translate-x-1/2">
          <Picker
            className="border border-slate-400"
            color={baseColor}
            onChangeComplete={handleColorChange}
          />
        </div>
      )}
    </div>
  );
};

export { ColorPicker };
