import React, { useId } from "react";
import { useTranslation } from "react-i18next";
import { Radio } from "./RadioButtons";

interface BooleanToggleProps {
  label: React.ReactNode;
  value: boolean;
  onChange: (value: boolean) => void;
}

export const BooleanToggle: React.FC<BooleanToggleProps> = ({ label, value, onChange }) => {
  const id = useId();
  const { t } = useTranslation();

  return (
    <div role="radiogroup" aria-labelledby={id} className="flex flex-row h-[60px] items-center gap-5 mt-3">
      <span id={id}>{label}</span>
      {[true, false].map((option) => (
        <Radio
          key={String(option)}
          name={id}
          value={String(option)}
          label={t(String(option))}
          isChecked={value === option}
          handleChange={() => onChange(option)}
        />
      ))}
    </div>
  );
};
