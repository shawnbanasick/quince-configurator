import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";
import mobilePostsort1 from "../../assets/images/mobile-postsort-1.png";
import mobilePostsort2 from "../../assets/images/mobile-postsort-2.png";
import mobilePostsort3 from "../../assets/images/mobile-postsort-3.png";

const referenceImages = [
  { src: mobilePostsort1, height: 600 },
  { src: mobilePostsort2, height: 600 },
  { src: mobilePostsort3, height: 600 },
];

const fields = [
  { name: "mobilePostsortHelpModalHead", labelKey: "mobilePostsortHelpModalHead" },
  { name: "mobilePostsortHelpModalText", labelKey: "mobilePostsortHelpModalText", height: 150 },
  { name: "mobilePostsortSortbarText", labelKey: "mobilePostsortSortbarText" },
  { name: "mobilePostsortPlaceholder", labelKey: "mobilePostsortPlaceholder" },
  { name: "mobilePostsortPreventNavModalHead", labelKey: "mobilePostsortPreventNavModalHead" },
  { name: "mobilePostsortPreventNavModalText", labelKey: "mobilePostsortPreventNavModalText", height: 150 },
] satisfies readonly LanguageField[];

const MobilePostsortTextInput = () => (
  <LanguageTextSection
    sectionNumber={14}
    titleKey="mobilePostsortCommentsScreen"
    defaultsId="mobilePostsortDef"
    clearId="mobilePostsortClear"
    fields={fields}
    referenceImages={referenceImages}
  />
);

export { MobilePostsortTextInput };
