import React from "react";
import { useTranslation } from "react-i18next";
import { useStore } from "../../globalState/useStore";
import { UserTextInput } from "../utils/UserTextInput";
import { ConfigSection } from "./ConfigSection";
import type { ConfigState } from "./configState";

const inputClass =
  "mt-1 block min-w-[400px] px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-blue-500 focus:outline-2 sm:text-sm disabled:opacity-50";
const labelClass = "min-w-[170px] content-center pt-1 mr-1 select-none";

const getEmailAddress = (state: ConfigState) => state.emailAddress;
const getSetEmailAddress = (state: ConfigState) => state.setEmailAddress;
const getBaserowToken = (state: ConfigState) => state.baserowToken;
const getSetBaserowToken = (state: ConfigState) => state.setBaserowToken;
const getBaserowDatabaseIdNumber = (state: ConfigState) => state.baserowDatabaseIdNumber;
const getSetBaserowDatabaseIdNumber = (state: ConfigState) => state.setBaserowDatabaseIdNumber;

const Config2SetupTarget: React.FC = () => {
  const emailAddress = useStore(getEmailAddress);
  const setEmailAddress = useStore(getSetEmailAddress);
  const baserowToken = useStore(getBaserowToken);
  const setBaserowToken = useStore(getSetBaserowToken);
  const baserowDatabaseIdNumber = useStore(getBaserowDatabaseIdNumber);
  const setBaserowDatabaseIdNumber = useStore(getSetBaserowDatabaseIdNumber);
  const { t } = useTranslation();

  return (
    <ConfigSection title={`2. ${t("baserowSetup")}`}>
      <UserTextInput
        classNameText={inputClass}
        classNameLabel={labelClass}
        highlight
        type="password"
        autoComplete="new-password"
        label={`2a. ${t("baserowToken")}:`}
        placeholder={t("enterBaserowToken")}
        name="baserowToken"
        value={baserowToken}
        onChange={(event) => setBaserowToken(event.target.value.trim())}
      />
      <UserTextInput
        classNameText={inputClass}
        classNameLabel={labelClass}
        highlight
        inputMode="numeric"
        label={`2b. ${t("baserowDatabaseIdNumber")}:`}
        placeholder={t("enterBaserowDatabaseIdNumber")}
        name="baserowDatabaseIdNumber"
        value={baserowDatabaseIdNumber}
        onChange={(event) => setBaserowDatabaseIdNumber(event.target.value.trim())}
      />
      <UserTextInput
        classNameText={inputClass}
        classNameLabel={labelClass}
        highlight
        type="email"
        label={`2c. ${t("emailAddress")}:`}
        placeholder={t("enterEmailAddress")}
        name="emailInput"
        value={emailAddress}
        onChange={(event) => setEmailAddress(event.target.value.trim())}
      />
    </ConfigSection>
  );
};

export { Config2SetupTarget };
