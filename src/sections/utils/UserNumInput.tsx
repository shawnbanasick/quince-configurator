import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

interface UserNumInputProps {
  classNameNum: string;
  classNameLabel: string;
  upperLimit: number;
  lowerLimit: number;
  step: number;
  label: string;
  disabled?: boolean;
  placeholder?: string;
  name: string;
  value: number | string;
  onChange: (value: string) => void;
}

const UserNumInput: React.FC<UserNumInputProps> = ({
  classNameNum,
  classNameLabel,
  upperLimit,
  lowerLimit,
  step,
  label,
  disabled = false,
  placeholder = "",
  name,
  value,
  onChange,
}) => {
  const { t } = useTranslation();
  const [draft, setDraft] = useState(String(value));
  const [showWarning, setShowWarning] = useState(false);

  // Stay in sync if the store changes elsewhere (e.g. loading a config).
  useEffect(() => setDraft(String(value)), [value]);

  const inRange = (n: number) => n >= lowerLimit && n <= upperLimit;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setDraft(raw);
    setShowWarning(false);
    if (raw !== "" && inRange(Number(raw))) {
      onChange(raw);
    }
  };

  // Clamp only once the user has finished typing.
  const handleBlur = () => {
    if (draft === "") {
      setDraft(String(value));
      return;
    }
    const n = Number(draft);
    const next = String(Math.min(upperLimit, Math.max(lowerLimit, n)));
    if (!inRange(n)) {
      setShowWarning(true);
    }
    setDraft(next);
    if (next !== String(value)) {
      onChange(next);
    }
  };

  return (
    <div className="flex items-center w-[70vw]">
      <label htmlFor={name} className={classNameLabel}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        className={classNameNum}
        type="number"
        min={lowerLimit}
        max={upperLimit}
        step={step}
        disabled={disabled}
        placeholder={placeholder}
        value={draft}
        onChange={handleChange}
        onBlur={handleBlur}
        onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
      />
      {showWarning && (
        <div role="alert" className="ml-3">
          {`${t("lowerLimit")}: ${lowerLimit}, ${t("upperLimit")}: ${upperLimit}`}
        </div>
      )}
    </div>
  );
};

export { UserNumInput };
