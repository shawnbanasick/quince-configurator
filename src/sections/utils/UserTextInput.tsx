import React, { useState } from "react";
import { useTranslation } from "react-i18next";

interface UserTextInputProps {
  classNameText: string;
  classNameContainer?: string;
  classNameLabel: string;
  highlight?: boolean;
  label: string;
  disabled?: boolean;
  placeholder: string;
  name: string;
  id?: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  type?: "text" | "email" | "password" | "url";
  inputMode?: React.InputHTMLAttributes<HTMLInputElement>["inputMode"];
  autoComplete?: string;
}

const UserTextInput: React.FC<UserTextInputProps> = ({
  classNameText,
  classNameContainer = "flex flex-row w-full focus-within:font-bold",
  classNameLabel,
  highlight = false,
  label,
  disabled = false,
  placeholder,
  name,
  id = name,
  value,
  onChange,
  type = "text",
  inputMode,
  autoComplete,
}) => {
  const { t } = useTranslation();
  const [isRevealed, setIsRevealed] = useState(false);
  const isSecret = type === "password";

  return (
    <div className={classNameContainer}>
      <label htmlFor={id} className={classNameLabel}>
        {highlight && !disabled ? <mark>{label}</mark> : label}
      </label>
      <input
        className={classNameText}
        type={isSecret && isRevealed ? "text" : type}
        id={id}
        name={name}
        disabled={disabled}
        placeholder={placeholder}
        value={value ?? ""}
        onChange={onChange}
        inputMode={inputMode}
        autoComplete={autoComplete}
        spellCheck={isSecret ? false : undefined}
      />
      {isSecret && (
        <button
          type="button"
          className="ml-2 self-center text-sm underline disabled:opacity-50"
          disabled={disabled}
          aria-controls={id}
          onClick={() => setIsRevealed((revealed) => !revealed)}
        >
          {isRevealed ? t("hide", "Hide") : t("show", "Show")}
        </button>
      )}
    </div>
  );
};

export { UserTextInput };
