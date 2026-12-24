import React from "react";
import { useStore } from "../../globalState/useStore";
import { useTranslation } from "react-i18next";
import { UserNumInput } from "../utils/UserNumInput";
import { BooleanToggle } from "../utils/BooleanToggle";

const getShowPostsort = (state) => state.showPostsort;
const getSetShowPostsort = (state) => state.setShowPostsort;
const getShowSecondPosColumn = (state) => state.showSecondPosColumn;
const getSetShowSecondPosColumn = (state) => state.setShowSecondPosColumn;
const getShowSecondNegColumn = (state) => state.showSecondNegColumn;
const getSetShowSecondNegColumn = (state) => state.setShowSecondNegColumn;
const getShowBackButton = (state) => state.showBackButton;
const getSetShowBackButton = (state) => state.setShowBackButton;
const getPostsortCommentsRequired = (state) => state.postsortCommentsRequired;
const getSetPostsortCommentsRequired = (state) => state.setPostsortCommentsRequired;
const getDefaultFontSizePostsort = (state) => state.defaultFontSizePostsort;
const getSetDefaultFontSizePostsort = (state) => state.setDefaultFontSizePostsort;
const getMinCardHeightPostsort = (state) => state.minCardHeightPostsort;
const getSetMinCardHeightPostsort = (state) => state.setMinCardHeightPostsort;
const getRequireMinCommentLength = (state) => state.requireMinCommentLength;
const getSetRequireMinCommentLength = (state) => state.setRequireMinCommentLength;
const getMinCommentLength = (state) => state.minCommentLength;
const getSetMinCommentLength = (state) => state.setMinCommentLength;

const Config11PostsortOptions: React.FC = () => {
  const { t } = useTranslation();
  const showPostsort = useStore(getShowPostsort);
  const setShowPostsort = useStore(getSetShowPostsort);
  const showSecondPosColumn = useStore(getShowSecondPosColumn);
  const setShowSecondPosColumn = useStore(getSetShowSecondPosColumn);
  const showSecondNegColumn = useStore(getShowSecondNegColumn);
  const setShowSecondNegColumn = useStore(getSetShowSecondNegColumn);
  const showBackButton = useStore(getShowBackButton);
  const setShowBackButton = useStore(getSetShowBackButton);
  const postsortCommentsRequired = useStore(getPostsortCommentsRequired);
  const setPostsortCommentsRequired = useStore(getSetPostsortCommentsRequired);
  const defaultFontSizePostsort = useStore(getDefaultFontSizePostsort);
  const setDefaultFontSizePostsort = useStore(getSetDefaultFontSizePostsort);
  const minCardHeightPostsort = useStore(getMinCardHeightPostsort);
  const setMinCardHeightPostsort = useStore(getSetMinCardHeightPostsort);
  const requireMinCommentLength = useStore(getRequireMinCommentLength);
  const setRequireMinCommentLength = useStore(getSetRequireMinCommentLength);
  const minCommentLength = useStore(getMinCommentLength);
  const setMinCommentLength = useStore(getSetMinCommentLength);

  return (
    <div className="flex flex-col pt-6 pb-2 hover:bg-gray-100 hover:outline outline-2 outline-zinc-600 p-2 hover:rounded-md">
      <div className="flex flex-row content-center gap-5 mt-3">
        <span className="text-lg font-title font-semibold">11. {t("postsortOptions")}</span>
      </div>

      <BooleanToggle
        label={<mark>{`11a. ${t("showPostsort")}:`}</mark>}
        name="showPostsort"
        value={showPostsort}
        onChange={setShowPostsort}
      />

      {showPostsort && (
        <div>
          <BooleanToggle
            label={`11b. ${t("showSecondPosColumn")}:`}
            name="showSecondPosColumn"
            value={showSecondPosColumn}
            onChange={setShowSecondPosColumn}
          />
          <BooleanToggle
            label={`11c. ${t("showSecondNegColumn")}:`}
            name="showSecondNegColumn"
            value={showSecondNegColumn}
            onChange={setShowSecondNegColumn}
          />
          <BooleanToggle
            label={`11d. ${t("showBackButton")}:`}
            name="showBackButton"
            value={showBackButton}
            onChange={setShowBackButton}
          />
          <BooleanToggle
            label={<mark>{`11e. ${t("postsortCommentsRequired")}:`}</mark>}
            name="postsortCommentsRequired"
            value={postsortCommentsRequired}
            onChange={setPostsortCommentsRequired}
          />
          <BooleanToggle
            label={`11f. ${t("requireMinCommentLength")}:`}
            name="requireMinCommentLength"
            value={requireMinCommentLength}
            onChange={setRequireMinCommentLength}
          />

          <UserNumInput
            classNameNum="mt-2 block min-w-[80px] px-3 py-2 rounded-md shadow-sm focus:outline-blue-500 focus:outline-2 select-none sm:text-sm disabled:opacity-50 outline outline-1 outline-zinc-600 ml-4 mb-4 mt-4"
            classNameLabel="flex flex-row content-center min-w-[170px] pt-1 mr-1 select-none mb-4 mt-2"
            label={`11g. ${t("minimumCommentLength")}:`}
            name="minCommentLength"
            lowerLimit={2}
            upperLimit={999}
            step={1}
            disabled={!requireMinCommentLength}
            value={minCommentLength}
            onChange={setMinCommentLength}
          />
          <UserNumInput
            classNameNum="mt-2 block min-w-[80px] px-3 py-2 rounded-md shadow-sm focus:outline-blue-500 focus:outline-2 select-none sm:text-sm disabled:opacity-50 outline outline-1 outline-zinc-600 ml-4 mb-4"
            classNameLabel="flex flex-row content-center min-w-[170px] pt-1 mr-1 select-none mb-4"
            label={`11h. ${t("defaultFontSizePostsort")}:`}
            name="defaultFontSizePostsort"
            lowerLimit={6}
            upperLimit={199}
            step={1}
            value={defaultFontSizePostsort}
            onChange={setDefaultFontSizePostsort}
          />
          <UserNumInput
            classNameNum="mt-2 block min-w-[80px] px-3 py-2 rounded-md shadow-sm focus:outline-blue-500 focus:outline-2 select-none sm:text-sm disabled:opacity-50 outline outline-1 outline-zinc-600 ml-4 mb-4"
            classNameLabel="flex flex-row content-center min-w-[170px] pt-1 mr-1 select-none mb-4"
            label={`11i. ${t("minCardHeightPostsort")}:`}
            name="minCardHeightPostsort"
            lowerLimit={6}
            upperLimit={199}
            step={1}
            highlight
            value={minCardHeightPostsort}
            onChange={setMinCardHeightPostsort}
          />
        </div>
      )}
    </div>
  );
};

export { Config11PostsortOptions };
