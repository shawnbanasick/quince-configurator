import React from "react";
import { useTranslation } from "react-i18next";
import { OptionButton } from "./OptionButton";
import type { Option, OutputFormat, ParticipantIdentifier } from "./results.types";

interface ExportOptionsProps {
  participantIdentifier: ParticipantIdentifier;
  onParticipantChange: (value: ParticipantIdentifier) => void;
  outputFormat: OutputFormat;
  onOutputChange: (value: OutputFormat) => void;
}

export const ExportOptions = ({
  participantIdentifier, onParticipantChange, outputFormat, onOutputChange,
}: ExportOptionsProps): React.ReactElement => {
  const { t } = useTranslation();

  const participantOptions: Option<ParticipantIdentifier>[] = [
    { value: "randomId", label: t("randomIdButtonLabel") },
    { value: "partId", label: t("partIdButtonLabel") },
    { value: "urlUsercode", label: t("urlUsercodeButtonLabel") },
  ];
  const outputOptions: Option<OutputFormat>[] = [
    { value: "kadeZip", label: t("kadeButtonLabel"), description: t("kadeButtonSubLabel") },
    { value: "pqMethod", label: t("pqmethodButtonLabel"), description: t("pqmethodButtonSubLabel") },
  ];

  return (
    <div className="grid md:grid-cols-2 gap-8 mb-8">
      <div className="min-w-0 bg-white rounded-2xl shadow-xl p-4 sm:p-8 border border-gray-100">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">{t("selectParticipantIdentifier")}</h2>
          <p className="text-gray-600">{t("identifierSelectionSubTitle")}</p>
        </div>
        <div className="flex flex-col gap-4" role="group" aria-label={t("selectParticipantIdentifier")}>
          {participantOptions.map((option) => (
            <OptionButton
              key={option.value}
              option={option}
              isSelected={participantIdentifier === option.value}
              onClick={() => onParticipantChange(option.value)}
            />
          ))}
        </div>
      </div>
      <div className="min-w-0 bg-white rounded-2xl shadow-xl p-4 sm:p-8 border border-gray-100">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">{t("outputFormat")}</h2>
          <p className="text-gray-600">{t("selectExportFormat")}</p>
        </div>
        <div className="flex flex-col gap-6" role="group" aria-label={t("outputFormat")}>
          {outputOptions.map((option) => (
            <OptionButton
              key={option.value}
              option={option}
              isSelected={outputFormat === option.value}
              onClick={() => onOutputChange(option.value)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
