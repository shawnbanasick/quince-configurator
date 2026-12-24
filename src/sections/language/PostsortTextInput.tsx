import { LanguageTextSection, type LanguageField } from "./LanguageTextSection";
import postSort1 from "../../assets/images/postsort-1.png";
import postSort2 from "../../assets/images/postsort-2.png";
import postSort3 from "../../assets/images/postsort-3.png";

const referenceImages = [
  { src: postSort1, height: 600 },
  { src: postSort2, height: 600 },
  { src: postSort3, height: 600 },
];

const fields = [
  { name: "postsortModalHead", labelKey: "postsortModalHead" },
  { name: "postsortModalText", labelKey: "postsortModalText", height: 150 },
  { name: "postsortHeader", labelKey: "postsortHeader" },
  { name: "postsortInstructions", labelKey: "postsortInstructions", height: 60 },
  { name: "placeholder", labelKey: "placeholder" },
  { name: "postsortPlacedOn", labelKey: "postsortPlacedOn" },
  { name: "postsortAgreement", labelKey: "postsortAgreement" },
  { name: "postsortDisagreement", labelKey: "postsortDisagreement" },
  { name: "postsortBackButtonText", labelKey: "postsortBackButtonText" },
  { name: "postsortPreventNavModalHead", labelKey: "postsortPreventNavModalHead" },
  { name: "postsortPreventNavModalText", labelKey: "postsortPreventNavModalText", height: 150 },
] satisfies readonly LanguageField[];

const PostsortTextInput = () => (
  <LanguageTextSection
    sectionNumber={13}
    titleKey="postsortCommentsScreen"
    defaultsId="postsortDef"
    clearId="postsortClear"
    fields={fields}
    alternateBackground
    referenceImages={referenceImages}
  />
);

export { PostsortTextInput };
