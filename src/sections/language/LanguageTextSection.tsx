import { memo, useId, type ChangeEvent } from "react";
import { useTranslation } from "react-i18next";
import { useStore } from "../../globalState/useStore";
import { languageTextUpdates, type LanguageFieldName } from "../../globalState/createLanguageXmlSlice";
import { UserTextInput } from "../utils/UserTextInput";
import { UserTextAreaInput } from "../utils/UserTextAreaInput";
import showSectionDefaults from "./showSectionDefaults";
import clearSection from "./clearSection";

export interface LanguageField {
  name: LanguageFieldName;
  labelKey: string;
  labelFallback?: string;
  highlight?: boolean;
  /** Complete display number, e.g. "7-3b". Defaults to section-index. */
  fieldNumber?: string;
  /** If defined, render a textarea with this minimum height in pixels. */
  height?: number;
}

interface ReferenceImage {
  src: string;
  height?: number;
}

interface SectionProps {
  sectionNumber: number;
  titleKey: string;
  titleFallback?: string;
  defaultsId: string;
  clearId: string;
  fields: readonly LanguageField[];
  referenceImages?: readonly ReferenceImage[];
  alternateBackground?: boolean;
}

// The supplied Zustand root is JavaScript, without an explicit store type.
type LanguageEditorState = Partial<Record<LanguageFieldName, string>> & {
  setText: (name: LanguageFieldName, value: string) => void;
};

const fieldClass =
  "w-full min-w-0 flex-1 mt-1 px-3 py-2 border border-gray-300 rounded-md " +
  "shadow-sm focus:outline-blue-500 focus:outline-2 sm:text-sm font-normal disabled:opacity-50";
const labelClass = "w-auto max-w-full break-words pt-1 mr-1 select-none";
const containerClass = "flex flex-col md:flex-row md:items-center gap-1 w-full min-w-0 focus-within:font-bold";
const buttonClass =
  "bg-slate-300 px-3 py-2 rounded-md min-h-[44px] hover:bg-slate-400 " +
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600";

const LanguageTextField = memo(function LanguageTextField({
  field,
  number,
}: {
  field: LanguageField;
  number: string;
}) {
  const { t } = useTranslation();
  const inputId = useId();
  const value = useStore((state) => (state as LanguageEditorState)[field.name]);
  const setText = useStore((state) => (state as LanguageEditorState).setText);
  const label = `${number}. ${t(field.labelKey, { defaultValue: field.labelFallback ?? field.labelKey })}`;

  const common = {
    name: field.name,
    value: value ?? "",
    label,
    highlight: field.highlight ?? false,
    disabled: false,
    placeholder: "",
    classNameText: fieldClass,
    classNameLabel: labelClass,
    classNameContainer: containerClass,
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const next = event.currentTarget.value;
    setText(field.name, next);
    // Match the existing textarea's persistence behavior.
    try {
      for (const [name, text] of Object.entries(languageTextUpdates(field.name, next))) {
        localStorage.setItem(name, text);
      }
    } catch (error) {
      console.warn("Text updated in memory, but persistence failed.", error);
    }
  };

  if (field.height !== undefined) {
    // UserTextAreaInput already updates Zustand and localStorage itself.
    // Passing handleChange here would cause a duplicate store write.
    return <UserTextAreaInput {...common} height={field.height} tabIndex={0} />;
  }

  return <UserTextInput {...common} id={inputId} onChange={handleChange} />;
});

function openReferenceImage(image: ReferenceImage) {
  window.open(image.src, "_blank", `noopener,noreferrer,width=800,height=${image.height ?? 600}`);
}

export function LanguageTextSection({
  sectionNumber,
  titleKey,
  titleFallback,
  defaultsId,
  clearId,
  fields,
  referenceImages = [],
  alternateBackground = false,
}: SectionProps) {
  const { t } = useTranslation();
  const instanceId = useId();
  const title = t(titleKey, { defaultValue: titleFallback ?? titleKey });

  return (
    <section className={`outline outline-2 outline-slate-500 p-2 w-full min-w-0 rounded-sm ${alternateBackground ? "bg-gray-100" : ""}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h2>{sectionNumber}. {title}</h2>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" id={`${defaultsId}-${instanceId}`} data-section-action={defaultsId} className={buttonClass}
            onClick={() => showSectionDefaults(defaultsId)}>
            {t("useDefaults")}
          </button>
          <button type="button" id={`${clearId}-${instanceId}`} data-section-action={clearId} className={buttonClass}
            onClick={() => clearSection(clearId)}>
            {t("clearSection")}
          </button>
          {referenceImages.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span>{t("images")}:</span>
              {referenceImages.map((image, index) => (
                <button key={image.src} type="button" className={`${buttonClass} min-w-[44px]`}
                  aria-label={`${title} — ${t("images")} ${index + 1}`}
                  onClick={() => openReferenceImage(image)}>
                  {index + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-1 md:pl-10">
        {fields.map((field, index) => (
          <LanguageTextField key={field.name} field={field} number={field.fieldNumber ?? `${sectionNumber}-${index + 1}`} />
        ))}
      </div>
    </section>
  );
}
