import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";
import fallback1 from "../../assets/images/mobileNoConnection1.png";
import fallback2 from "../../assets/images/mobileNoConnection2.png";

const referenceImages = [
  { src: fallback1, height: 600 },
  { src: fallback2, height: 600 },
];

const fields = [
  {
    name: "recoveryIntro",
    fieldNumber: "21-1",
    labelKey: "recoveryIntro",
    labelFallback: "Recovery Introduction",
    height: 100,
  },
  {
    name: "mobileDownloadResultsButtonText",
    fieldNumber: "21-2",
    labelKey: "mobileDownloadResultsButtonText",
    labelFallback: "Download Results Button",
  },
  {
    name: "alternativeMethod1",
    fieldNumber: "21-3",
    labelKey: "alternativeMethod1",
    labelFallback: "Alternative Method 1",
  },
  {
    name: "recoveryShareStep1",
    fieldNumber: "21-4",
    labelKey: "recoveryShareStep1",
    labelFallback: "Copy Email Address Step",
  },
  {
    name: "recoveryEmailCopied",
    fieldNumber: "21-5",
    labelKey: "recoveryEmailCopied",
    labelFallback: "Email Address Copied",
  },
  {
    name: "recoveryShareStep2",
    fieldNumber: "21-6",
    labelKey: "recoveryShareStep2",
    labelFallback: "Share Button Step",
  },
  {
    name: "recoveryShareStepsHint",
    fieldNumber: "21-7",
    labelKey: "recoveryShareStepsHint",
    labelFallback: "Share Instructions",
    height: 100,
  },
  {
    name: "alternativeMethod2",
    fieldNumber: "21-8",
    labelKey: "alternativeMethod2",
    labelFallback: "Alternative Method 2",
  },
  {
    name: "mobileClipboardResults",
    fieldNumber: "21-9",
    labelKey: "mobileClipboardResults",
    labelFallback: "Copy Results Step",
  },
  {
    name: "recoveryOpenEmail",
    fieldNumber: "21-10",
    labelKey: "recoveryOpenEmail",
    labelFallback: "Open Email Draft Step",
  },
  {
    name: "recoveryPasteHint",
    fieldNumber: "21-11",
    labelKey: "recoveryPasteHint",
    labelFallback: "Paste and Send Instructions",
    height: 100,
  },
  {
    name: "recoveryKeepPageOpen",
    fieldNumber: "21-12",
    labelKey: "recoveryKeepPageOpen",
    labelFallback: "Keep Page Open Notice",
    height: 90,
  },
] satisfies readonly LanguageField[];

const MobileFallbackTextInput = () => (
  <LanguageTextSection
    sectionNumber={21}
    titleKey="mobileFallbackScreen"
    titleFallback="Mobile Fallback"
    defaultsId="mobileFallbackDef"
    clearId="mobileFallbackClear"
    fields={fields}
    referenceImages={referenceImages}
  />
);

export { MobileFallbackTextInput };
