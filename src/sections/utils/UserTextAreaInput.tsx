import React, { useId } from "react";
import { useStore } from "../../globalState/useStore.js";
import { languageTextUpdates } from "../../globalState/createLanguageXmlSlice";

interface UserTextAreaInputProps {
  tabIndex: string | number;
  classNameText: string;
  classNameContainer?: string;
  classNameLabel: string;
  highlight: boolean;
  label: string;
  placeholder: string;
  name: string;
  value: string;
  height: number;
  disabled: boolean;
  onChange?: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
}
const UserTextAreaInput: React.FC<UserTextAreaInputProps> = ({
  classNameText, classNameLabel, highlight, label, placeholder, name, value,
  disabled, tabIndex, height, onChange, classNameContainer,
}) => {
  const id = useId();
  const setText = useStore(state => state.setText);
  const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const next = event.currentTarget.value;
    setText(name, next);
    try { for (const [key, text] of Object.entries(languageTextUpdates(name, next))) localStorage.setItem(key, text); }
    catch (error) { console.warn("Text updated in memory, but persistence failed.", error); }
    onChange?.(event);
  };
  return <div className={classNameContainer ?? `flex flex-row w-full focus-within:font-bold ${highlight ? "" : "items-center"}`}>
    <label htmlFor={id} className={classNameLabel}>{highlight ? <mark>{label}</mark> : label}</label>
    <textarea id={id} name={name} className={classNameText} placeholder={placeholder}
      aria-label={label || placeholder || name} onChange={handleChange} value={value ?? ""}
      disabled={disabled} tabIndex={Number.isFinite(Number(tabIndex)) ? Number(tabIndex) : undefined}
      style={height > 0 ? { minHeight: height } : undefined} />
  </div>;
};
export { UserTextAreaInput };
