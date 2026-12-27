import { useLayoutEffect, useRef } from "react";
import type { ReactNode } from "react";
import HeroImage from "../../assets/images/HeroImage.svg?react";
import dropZoneViz from "../../assets/images/dropFilesViz.png";
import newSetupFilesViz from "../../assets/images/newSetupFilesViz.png";
import editFilesViz from "../../assets/images/editFilesViz.png";
import settingsFolder from "../../assets/images/settingsFolder.png";
import quinceTemplate from "../../assets/images/quinceTemplate.png";
import qrCodeEnglish from "../../assets/images/qr-code-english.png";
import qrCodeJapanese from "../../assets/images/qr-code-japanese.png";
import { useTranslation } from "react-i18next";
import ReactHTMLParser from "html-react-parser";
import { useStore } from "../../GlobalState/useStore";
import { VersionHistory } from "./VersionHistory";
import {
  CITATIONS,
  LATEST_RELEASE_VERSION,
  TEMPLATE_DOWNLOAD_URL,
} from "./releaseMetadata";

interface GlobalState {
  version: string;
}

const getVersion = (state: GlobalState) => state.version;

const LINK_CLASSES =
  "break-words text-blue-600 underline underline-offset-2 decoration-4 decoration-blue-300 hover:decoration-blue-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

const SIMPLE_FEATURE_KEYS = [
  "features1",
  "features2",
  "features3",
  "features4",
  "features5",
] as const;

const DEMOS = [
  {
    titleKey: "demo1",
    url: "https://quince-sort.netlify.app/#/",
    qrCode: qrCodeEnglish,
    qrAltKey: "startEnglishDemoQrAlt",
    qrAlt: "QR code for English demo",
    linkLabelKey: "startEnglishDemoLink",
    linkLabel: "Open the English demo",
  },
  {
    titleKey: "demo3",
    url: "https://quince-sort-japanese.netlify.app/",
    qrCode: qrCodeJapanese,
    qrAltKey: "startJapaneseDemoQrAlt",
    qrAlt: "QR code for Japanese demo",
    linkLabelKey: "startJapaneseDemoLink",
    linkLabel: "Open the Japanese demo",
  },
] as const;

const SectionHeading = ({
  children,
  centered = false,
}: {
  children: ReactNode;
  centered?: boolean;
}) => (
  <h2 className={`mt-8 mb-2 text-2xl font-semibold sm:text-3xl ${centered ? "text-center" : ""}`}>
    {children}
  </h2>
);

const ExternalLink = ({
  href,
  children,
  label,
}: {
  href: string;
  children: ReactNode;
  label?: string;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={LINK_CLASSES}
    aria-label={label}
  >
    {children}
  </a>
);

const FeatureItem = ({ children }: { children: ReactNode }) => (
  <li className="flex items-start gap-3 py-1">
    <span
      aria-hidden="true"
      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-500"
    />
    <div className="min-w-0 flex-1 break-words">{children}</div>
  </li>
);

const InstructionImage = ({
  src,
  alt,
  large = false,
}: {
  src: string;
  alt: string;
  large?: boolean;
}) => (
  <img
    src={src}
    alt={alt}
    loading="lazy"
    className={`mx-auto my-8 block h-auto w-auto max-w-full object-contain ${large ? "max-h-[700px]" : "max-h-[500px]"}`}
  />
);

const DemoCard = ({
  title,
  linkText,
  url,
  qrCode,
  qrAlt,
  linkLabel,
}: {
  title: ReactNode;
  linkText: ReactNode;
  url: string;
  qrCode: string;
  qrAlt: string;
  linkLabel: string;
}) => (
  <div className="flex min-w-0 flex-col items-center rounded-xl border border-gray-200 bg-white p-6 text-center shadow-lg transition-shadow hover:shadow-xl">
    <h3 className="mb-5 text-lg font-semibold">{title}</h3>
    <div className="mb-4">
      <ExternalLink href={url} label={linkLabel}>{linkText}</ExternalLink>
    </div>
    <img
      src={qrCode}
      className="h-auto w-[100px] max-w-full object-contain"
      alt={qrAlt}
      loading="lazy"
    />
  </div>
);

const CitationEntry = ({
  citation,
}: {
  citation: (typeof CITATIONS)[number];
}) => (
  <div className="break-words pl-6 -indent-6">
    {`${citation.authors}. “${citation.title}${citation.publishedVersion ? ` V${citation.publishedVersion}` : ""}”. Zenodo, ${citation.publicationDate}. `}
    <ExternalLink href={citation.doiUrl}>{citation.doiUrl}</ExternalLink>
  </div>
);

const InstructionList = ({ children }: { children: ReactNode }) => (
  <ol className="mt-4 list-decimal space-y-8 pl-6 text-base leading-relaxed sm:text-xl lg:text-2xl">
    {children}
  </ol>
);

const Start = () => {
  const { t } = useTranslation();
  const pageRef = useRef<HTMLDivElement>(null);
  const version = useStore(getVersion);

  // Reset scroll on entry/reload, even when the app uses a nested scroll area.
  useLayoutEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    const resetScroll = () => {
      // Reset the start page's scrolling ancestors as well as the window.
      let element = pageRef.current?.parentElement;
      while (element) {
        if (element.scrollTop !== 0) {
          element.scrollTop = 0;
        }
        element = element.parentElement;
      }
      window.scrollTo(0, 0);
    };

    resetScroll();
    // Retry once after the layout settles, not on subsequent state changes.
    const frame = window.requestAnimationFrame(resetScroll);

    return () => {
      window.cancelAnimationFrame(frame);
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  const frontPageVersion =
    (typeof version === "string"
      ? version.trim().replace(/^Quince\s+/i, "").trim()
      : "") || LATEST_RELEASE_VERSION;

  // Existing bundled translations contain HTML. Preserve their formatting.
  // Do not use this helper with user-provided or otherwise untrusted strings.
  const translatedHtml = (key: string) => ReactHTMLParser(t(key));

  return (
    <div ref={pageRef} className="flex w-full flex-col items-center bg-[#f5f5f5] text-gray-900">
      <HeroImage
        className="h-auto w-[min(60vw,560px)] max-w-full"
        role="img"
        aria-label="Quince"
      />
      <h1 className="mt-8 px-4 text-center text-2xl font-semibold sm:text-3xl">
        {t("startVersion", {
          version: frontPageVersion,
          defaultValue: "Version: {{version}}",
        })}
      </h1>
      <VersionHistory />

      <div className="w-full max-w-6xl px-4 pb-12 sm:px-8 lg:w-9/12">
        <section>
          <SectionHeading centered>{translatedHtml("what0")}</SectionHeading>
          <div className="mt-2 text-base">{translatedHtml("what1")}</div>
          <div className="mt-5 text-base">
            {translatedHtml("what2")}{" "}
            <ExternalLink href="https://github.com/shawnbanasick/quince">
              {t("startRepositoryLink", { defaultValue: "(GitHub repository)" })}
            </ExternalLink>{" "}
            {translatedHtml("what3")}
          </div>
        </section>

        <section>
          <SectionHeading>{translatedHtml("features0")}</SectionHeading>
          <ul className="space-y-1">
            {SIMPLE_FEATURE_KEYS.map((key) => (
              <FeatureItem key={key}>{translatedHtml(key)}</FeatureItem>
            ))}
            <FeatureItem>
              {translatedHtml("features6")} (
              <ExternalLink href="https://drive.google.com/file/d/1C3ppvAEKJmaQH6jqbI0qMtM_W5FO7C2g/view?usp=sharing">
                {translatedHtml("features7")}
              </ExternalLink>
              )
            </FeatureItem>
            <FeatureItem>
              {translatedHtml("features8")} (
              <ExternalLink href="https://github.com/shawnbanasick/kade">
                KADE
              </ExternalLink>
              {" / "}
              <ExternalLink href="https://qmethod.org/pqmethod-software/">
                PQMethod
              </ExternalLink>
              )
            </FeatureItem>
          </ul>
        </section>

        <section>
          <SectionHeading>{translatedHtml("demo4")}</SectionHeading>
          <div className="grid w-full max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2">
            {DEMOS.map((demo) => (
              <DemoCard
                key={demo.titleKey}
                title={translatedHtml(demo.titleKey)}
                linkText={translatedHtml("demo2")}
                url={demo.url}
                qrCode={demo.qrCode}
                qrAlt={t(demo.qrAltKey, { defaultValue: demo.qrAlt })}
                linkLabel={t(demo.linkLabelKey, { defaultValue: demo.linkLabel })}
              />
            ))}
          </div>
        </section>

        <section className="mt-10">
          <SectionHeading>{t("startCitations", { defaultValue: "Citations" })}</SectionHeading>
          <div className="mx-auto mt-4 max-w-4xl space-y-8 text-base sm:text-xl lg:text-2xl">
            {CITATIONS.map((citation) => (
              <CitationEntry key={citation.doiUrl} citation={citation} />
            ))}
          </div>
        </section>

        <section className="mt-10">
          <SectionHeading>{t("startContact", { defaultValue: "Contact" })}</SectionHeading>
          <div className="mx-auto max-w-4xl break-words text-base sm:text-xl lg:text-2xl">
            {t("startContactMessage", {
              email: "ken.q.tools@gmail.com",
              defaultValue: "Send comments or suggestions to {{email}}",
            })}
          </div>
        </section>

        <section className="mt-12">
          <SectionHeading>{translatedHtml("setup1")}</SectionHeading>
          <InstructionList>
            <li>{translatedHtml("setup2")}</li>
            <li>
              {translatedHtml("setup3")}{" "}
              <ExternalLink href={TEMPLATE_DOWNLOAD_URL}>
                {t("startTemplateLink", { defaultValue: "(template download)" })}
              </ExternalLink>{" "}
              {translatedHtml("setup4")}{" "}
              <ExternalLink href="https://drive.google.com/file/d/1lVHtw2vfbOLClSJSEynjQCgVrjOVFBAx/view?usp=sharing">
                {t("startSetupResourceLink", { defaultValue: "(additional resource)" })}
              </ExternalLink>
              <div className="mt-8">{translatedHtml("setup5")}</div>
              <InstructionImage
                src={quinceTemplate}
                alt={t("startTemplateImageAlt", { defaultValue: "Template files" })}
                large
              />
              <div>{translatedHtml("setup6")}</div>
              <InstructionImage
                src={settingsFolder}
                alt={t("startSettingsImageAlt", { defaultValue: "Settings folder" })}
              />
            </li>
            <li>
              {translatedHtml("setup7")}
              <InstructionImage
                src={newSetupFilesViz}
                alt={t("startNewFilesImageAlt", { defaultValue: "Editing new setup files" })}
              />
              <div>{translatedHtml("setup8")}</div>
            </li>
            <li>
              {translatedHtml("setup9")}
              <InstructionImage
                src={dropZoneViz}
                alt={t("startDropZoneImageAlt", { defaultValue: "Dropping files into the configurator" })}
              />
            </li>
            <li>{translatedHtml("setup10")}</li>
            <li>{translatedHtml("setup11")}</li>
          </InstructionList>
        </section>

        <section className="mt-12">
          <SectionHeading>{translatedHtml("setup12")}</SectionHeading>
          <div className="mt-4 text-base leading-relaxed sm:text-xl lg:text-2xl">
            {translatedHtml("setup13")}
          </div>
          <InstructionList>
            <li>
              {translatedHtml("setup14")}
              <InstructionImage
                src={editFilesViz}
                alt={t("startEditFilesImageAlt", { defaultValue: "Editing existing files" })}
              />
            </li>
            <li>{translatedHtml("setup15")}</li>
            <li>{translatedHtml("setup16")}</li>
          </InstructionList>
        </section>

        <section>
          <SectionHeading>{translatedHtml("setup17")}</SectionHeading>
          <InstructionList>
            <li>{translatedHtml("setup18")}</li>
            <li>{translatedHtml("setup19")}</li>
            <li>{translatedHtml("setup20")}</li>
            <li>{translatedHtml("setup21")}</li>
          </InstructionList>
        </section>
      </div>
    </div>
  );
};

export default Start;
