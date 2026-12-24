import React from "react";
import { useTranslation } from "react-i18next";
import clsx from "clsx";

interface BooleanToggleProps {
  label: string;
  name: string;
  value: boolean;
  onChange: (value: boolean) => void;
  className?: string;
}

const BooleanToggle: React.FC<BooleanToggleProps> = ({
  label,
  name,
  value,
  onChange,
  className,
}) => {
  const { t } = useTranslation();

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={clsx("flex flex-row h-[60px] items-center gap-5", className)}
    >
      <span>{label}</span>
      {[true, false].map((option) => (
        <label
          key={String(option)}
          className={clsx(
            "px-4 py-2 rounded-md select-none cursor-pointer",
            "focus-within:ring-2 focus-within:ring-blue-700 focus-within:ring-offset-2",
            value === option
              ? "bg-blue-500 text-white hover:bg-opacity-50"
              : "text-zinc-600 outline outline-1 outline-zinc-600 hover:bg-blue-500 hover:text-white hover:opacity-70",
          )}
        >
          <input
            type="radio"
            className="sr-only"
            name={name}
            checked={value === option}
            onChange={() => onChange(option)}
          />
          {t(String(option))}
        </label>
      ))}
    </div>
  );
};

export { BooleanToggle };
