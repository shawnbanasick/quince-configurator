// Only the fields used by config sections 8-10.
// If your store already has a State type, use that instead.
export interface ConfigState {
  headerBarColor: string;
  setHeaderBarColor: (color: string) => void;
  defaultFontColor: string;
  setDefaultFontColor: (color: string) => void;

  shuffleCards: boolean;
  setShuffleCards: (value: boolean) => void;
  defaultFontSizePresort: number | string;
  setDefaultFontSizePresort: (value: string) => void;

  condOfInstFontSize: number | string;
  setCondOfInstFontSize: (value: string) => void;
  allowUnforcedSorts: boolean;
  setAllowUnforcedSorts: (value: boolean) => void;
  warnOverloadedColumn: boolean;
  setWarnOverloadedColumn: (value: boolean) => void;
  defaultFontSizeSort: number | string;
  setDefaultFontSizeSort: (value: string) => void;
  minCardHeightSort: number | string;
  setMinCardHeightSort: (value: string) => void;
}
