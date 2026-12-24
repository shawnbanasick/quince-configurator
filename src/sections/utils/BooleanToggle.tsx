import React from "react";
import { useTranslation } from "react-i18next";
import clsx from "clsx";

interface BooleanToggleProps {
  label: string;
  name: string;
  value: boolean;
  onChange: (value: boolean) => void;
  className?: string;
  disabled?: boolean;
}

const OPTIONS = [true, false] as const;

const BooleanToggle: React.FC<BooleanToggleProps> = ({
  label,
  name,
  value,
  onChange,
  className,
  disabled = false,
}) => {
  const { t } = useTranslation();

  return (
    <div
      role="radiogroup"
      aria-label={label}
      aria-disabled={disabled}
      className={clsx(
        "flex min-h-[60px] flex-row flex-wrap items-center gap-5",
        className,
      )}
    >
      <span className={clsx(disabled && "text-slate-400")}>{label}</span>
      {OPTIONS.map((option) => {
        const selected = value === option;

        return (
          <label
            key={String(option)}
            className={clsx(
              "px-4 py-2 rounded-md select-none",
              "focus-within:ring-2 focus-within:ring-blue-700 focus-within:ring-offset-2",
              selected
                ? "bg-blue-500 text-white"
                : "text-zinc-600 outline outline-1 outline-zinc-600",
              disabled
                ? "cursor-not-allowed opacity-50"
                : selected
                  ? "cursor-pointer hover:bg-opacity-50"
                  : "cursor-pointer hover:bg-blue-500 hover:text-white hover:opacity-70",
            )}
          >
            <input
              type="radio"
              className="sr-only"
              name={name}
              value={String(option)}
              checked={selected}
              disabled={disabled}
              onChange={() => {
                if (!disabled) {
                  onChange(option);
                }
              }}
            />
            {t(String(option))}
          </label>
        );
      })}
    </div>
  );
};

export { BooleanToggle };
