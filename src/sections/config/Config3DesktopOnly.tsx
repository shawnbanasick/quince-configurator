import React from "react";
import { useTranslation } from "react-i18next";
import clsx from "clsx";
import { useStore } from "../../globalState/useStore";
import { ConfigSection } from "./ConfigSection";
import type { ConfigState } from "./configState";

const getPreventMobileAccess = (state: ConfigState) => state.preventMobileAccess;
const getSetPreventMobileAccess = (state: ConfigState) => state.setPreventMobileAccess;

const Config3DesktopOnly: React.FC = () => {
  const { t } = useTranslation();
  const preventMobileAccess = useStore(getPreventMobileAccess);
  const setPreventMobileAccess = useStore(getSetPreventMobileAccess);

  const options = [
    { value: true, label: t("yes", "Yes") },
    { value: false, label: t("no", "No") },
  ];

  return (
    <ConfigSection title={`3. ${t("restrictedToDesktop")}`}>
      <fieldset className="flex h-[60px] items-center gap-5 mt-3">
        <legend className="sr-only">{t("desktopOnly")}</legend>
        <mark aria-hidden="true">{`3a. ${t("desktopOnly")}:`}</mark>
        {options.map(({ value, label }) => (
          <label
            key={String(value)}
            className={clsx(
              "px-4 py-2 rounded-md select-none cursor-pointer focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500",
              preventMobileAccess === value
                ? "bg-blue-500 text-white hover:bg-blue-500/50"
                : "text-zinc-600 outline outline-1 outline-zinc-600 hover:bg-blue-500/70 hover:text-white",
            )}
          >
            <input
              type="radio"
              className="sr-only"
              name="preventMobileAccess"
              checked={preventMobileAccess === value}
              onChange={() => setPreventMobileAccess(value)}
            />
            {label}
          </label>
        ))}
      </fieldset>
    </ConfigSection>
  );
};

export { Config3DesktopOnly };
