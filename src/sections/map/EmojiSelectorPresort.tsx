import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { applyMapPatch } from "./mapStoreActions";

interface EmojiSelectorProps {
  emojiArray?: ReactNode[];
  disabled?: boolean;
  presortEmojiPositiveIndex: number;
  presortEmojiNegativeIndex: number;
  presortEmojiNeutralIndex: number;
}
const EmojiSelectorRow = ({ title, emojiArray, selected, disabled, onSelect }: {
  title: string; emojiArray: ReactNode[]; selected: number; disabled: boolean; onSelect: (index: number) => void;
}) => <fieldset disabled={disabled} className="mb-2">
  <legend className="text-sm font-semibold mb-2 text-gray-800">{title}</legend>
  <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(28px, 36px))" }}>
    {emojiArray.map((emoji, index) => (
      <button key={index} type="button" aria-pressed={selected === index} aria-label={`${title}: ${index + 1}`}
        className={`flex h-8 items-center justify-center rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:cursor-not-allowed ${selected === index ? "border-blue-500 bg-blue-50 shadow-lg" : "border-gray-200 bg-white hover:border-gray-300"}`}
        onClick={() => onSelect(index)}>
        <span className="flex h-5 w-5 items-center justify-center">{emoji}</span>
      </button>
    ))}
  </div>
</fieldset>;

const EmojiSelector = ({ emojiArray = [], disabled = false, ...indexes }: EmojiSelectorProps) => {
  const { t } = useTranslation();
  const rows = [
    ["presortEmojiPositiveIndex", t("selectPositivePresortEmoji", { defaultValue: "Select positive presort emoji" })],
    ["presortEmojiNeutralIndex", t("selectNeutralPresortEmoji", { defaultValue: "Select neutral presort emoji" })],
    ["presortEmojiNegativeIndex", t("selectNegativePresortEmoji", { defaultValue: "Select negative presort emoji" })],
  ] as const;
  if (!emojiArray.length) return null;
  return <div className={`pt-2 pl-2 ml-8 mb-8 ${disabled ? "opacity-40" : ""}`}>
    {rows.map(([key,title]) => <EmojiSelectorRow key={key} title={title} emojiArray={emojiArray}
      selected={indexes[key]} disabled={disabled} onSelect={index => applyMapPatch({ [key]: index })}/>)}
  </div>;
};
export default EmojiSelector;
