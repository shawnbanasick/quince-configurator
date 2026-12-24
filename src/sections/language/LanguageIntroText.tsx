import { Fragment, type ReactNode } from "react";
import { useStore } from "../../globalState/useStore.js";
import { useTranslation } from "react-i18next";
import parse from "html-react-parser";

type IconKind = "information" | "success";

function IntroIcon({ kind }: { kind: IconKind }) {
  return (
    <svg aria-hidden="true" focusable="false" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d={kind === "success"
          ? "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          : "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"}
      />
    </svg>
  );
}

function InfoCard({ children, icon }: { children: ReactNode; icon: IconKind }) {
  return (
    <div className="flex w-full max-w-[1200px] items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 sm:p-6">
      <div className="h-6 w-6 shrink-0 text-blue-600"><IntroIcon kind={icon} /></div>
      <div className="min-w-0 break-words leading-relaxed text-blue-800">{children}</div>
    </div>
  );
}

const cards: readonly { icon: IconKind; keys: readonly string[] }[] = [
  { icon: "information", keys: ["languageIntroText1"] },
  { icon: "information", keys: ["customizations", "languageIntroText19"] },
  { icon: "information", keys: ["sectionButtons", "languageIntroText3"] },
  { icon: "success", keys: ["languageIntroText20"] },
];

const codePenExamples = [
  { key: "languageIntroText12", pen: "gOxOQrr" },
  { key: "languageIntroText13", pen: "QWMWJEM" },
  { key: "languageIntroText14", pen: "WNENYNp" },
  { key: "languageIntroText15", pen: "vYJYQxN" },
  { key: "languageIntroText16", pen: "NWvWGMY" },
  { key: "languageIntroText17", pen: "mdMdQby" },
  { key: "languageIntroText18", pen: "WNEqVJM" },
] as const;

// These are fixed UI translation-resource keys, not imported survey text.
// html-react-parser is NOT a sanitizer. If the UI translation resources are
// externally editable/untrusted, sanitize their HTML before calling parse.
function trustedIntroHtml(text: string): ReactNode {
  return parse(text);
}

function LanguageIntroText() {
  const { t } = useTranslation();
  const isBeginnerMode = useStore((state) => state.displayMode === "beginner");
  if (!isBeginnerMode) return null;

  return (
    <div className="flex flex-col items-center gap-3 px-2 sm:px-4">
      {cards.map(({ icon, keys }) => (
        <InfoCard key={keys[0]} icon={icon}>
          {keys.map((key, index) => (
            <Fragment key={key}>{index > 0 ? " " : null}{trustedIntroHtml(t(key))}</Fragment>
          ))}
        </InfoCard>
      ))}

      <section className="my-5 w-full max-w-[1200px] space-y-4 rounded border-2 border-black bg-[whitesmoke] p-4 text-base leading-relaxed sm:p-6 sm:text-lg">
        <h2>{t("htmlCustomFormatting")}</h2>
        <h3 className="font-bold">{t("simpleHtmlFormatting")}</h3>
        <p>{t("languageIntroText4")}</p>
        <div>
          <p>{t("forExample")}</p>
          <ul className="list-disc space-y-1 pl-6 break-words">
            <li><code>{"<b>bold</b>"}</code> = <b>bold</b></li>
            <li><code>{"<u>underlined</u>"}</code> = <u>underlined</u></li>
            <li><code>{"<mark>highlighted</mark>"}</code> = <mark>highlighted</mark></li>
            <li><code>{"<i>italicized</i>"}</code> = <i>italicized</i></li>
            <li>
              <code>{"<mark><b><u><i>all tags nested</i></u></b></mark>"}</code>
              {" = "}<mark><b><u><i>all tags nested</i></u></b></mark>
            </li>
          </ul>
        </div>
        <p>{t("languageIntroText5")}</p>
        <div>{t("languageIntroText6")}<br />{t("languageIntroText7")}</div>
        <div>{t("languageIntroText8")}<br />{t("languageIntroText9")}</div>

        <h3 className="font-bold">{t("complexHtmlLayouts")}</h3>
        <p>{t("languageIntroText10")}</p>
        <div>{trustedIntroHtml(t("languageIntroText11"))}</div>
        <div>
          <h4 className="font-bold">{t("codePenExamples", { defaultValue: "CodePen Examples:" })}</h4>
          <ul className="mt-1 list-disc space-y-1 pl-6">
            {codePenExamples.map(({ key, pen }) => (
              <li key={key}>
                <a
                  href={`https://codepen.io/shawnbanasick/pen/${pen}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-words text-blue-600 underline hover:text-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  {t(key)}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p>{t("languageIntroText18b")}</p>
      </section>
    </div>
  );
}

export { LanguageIntroText };
