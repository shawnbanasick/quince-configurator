import React, { useId } from "react";
import { radioClassName } from "./radioStyles";

export interface RadioProps {
  name: string;
  label: string;
  value: string;
  isChecked: boolean;
  disabled?: boolean;
  handleChange: (value: string) => void;
}

export const Radio: React.FC<RadioProps> = ({
  name,
  label,
  value,
  isChecked,
  disabled = false,
  handleChange,
}) => {
  const id = useId();

  return (
    <label htmlFor={id} className="relative">
      <input
        type="radio"
        className="sr-only peer"
        id={id}
        name={name}
        value={value}
        checked={isChecked}
        disabled={disabled}
        onChange={() => handleChange(value)}
      />
      <span className={radioClassName(isChecked, disabled)}>{label}</span>
    </label>
  );
};
