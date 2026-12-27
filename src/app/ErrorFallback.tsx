import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { FallbackProps } from "react-error-boundary";

const BUTTON_CLASS =
  "rounded bg-blue-700 px-4 py-2 text-white hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700";

export function ErrorFallback({ error, resetErrorBoundary }: FallbackProps) {
  const { t } = useTranslation(undefined, { useSuspense: false });
  const [editedReport, setEditedReport] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const name = error instanceof Error ? error.name : "Error";
  const message = error instanceof Error ? error.message : String(error);
  const stack = error instanceof Error ? error.stack ?? "" : "";

  const report = [
    `${t("PleaseProvideAnEmailAddress", { defaultValue: "Please provide an email address" })}:\n`,
    `${t("PleaseDescribeTheEventsPriorToTheError", { defaultValue: "Please describe the events prior to the error" })}:\n`,
    t("errorReportPrivacy", {
      defaultValue: "Review this report before sharing. Remove any confidential or identifying research data. Attach relevant files only if they have been anonymized and you have permission to share them.",
    }),
    "** Start Error Info **",
    `Error Name:\n${name}`,
    `Error Message:\n${message}`,
    `Error Stack:\n${stack}`,
    "** End Error Info **",
  ].join("\n\n");

  const reportToShare = editedReport ?? report;

  const copyReport = async () => {
    try {
      await navigator.clipboard.writeText(reportToShare);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  };

  const emailReport = () => {
    const subject = encodeURIComponent("Quince Configurator Error");
    const body = encodeURIComponent(reportToShare);
    window.location.href = `mailto:ken.q.tools@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="mx-auto max-w-3xl p-5 text-center" role="alert">
      <h2 className="my-8 text-2xl font-semibold">
        {t("SomethingWentWrong", { defaultValue: "Something went wrong" })}
      </h2>
      <p className="my-4">
        {t("errorReportPrivacy", {
          defaultValue: "Review this report before sharing. Remove any confidential or identifying research data. Attach relevant files only if they have been anonymized and you have permission to share them.",
        })}
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" className={BUTTON_CLASS} onClick={() => resetErrorBoundary()}>
          {t("appRetry", { defaultValue: "Retry" })}
        </button>
        <button type="button" className={BUTTON_CLASS} onClick={() => window.location.reload()}>
          {t("appReload", { defaultValue: "Reload App" })}
        </button>
        <button type="button" className={BUTTON_CLASS} onClick={() => void copyReport()}>
          {t("appCopyErrorReport", { defaultValue: "Copy Error Report" })}
        </button>
        <button type="button" className={BUTTON_CLASS} onClick={emailReport}>
          {t("ClickToSendErrorReportEmailToDeveloper", { defaultValue: "Open Error Report Email" })}
        </button>
      </div>
      <p className="my-2 min-h-6 text-sm" role="status">
        {copyStatus === "copied" && t("appErrorReportCopied", { defaultValue: "Error report copied." })}
        {copyStatus === "failed" && t("appCopyErrorReportFailed", { defaultValue: "Unable to copy automatically. Select and copy the report below." })}
      </p>
      <textarea
        aria-label={t("appErrorReport", { defaultValue: "Error report" })}
        value={reportToShare}
        rows={12}
        className="mt-4 w-full rounded border border-gray-300 p-3 text-left font-mono text-sm"
        onChange={(event) => setEditedReport(event.currentTarget.value)}
      />
    </div>
  );
}
