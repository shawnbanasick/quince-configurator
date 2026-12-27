import { normalizeLanguage } from "./languageRegistry.js";

// Symmetric 13-step agreement scales, strongest negative to strongest positive.
// Smaller grids sample these scales, retaining a neutral center.
export const COLUMN_SCALES = {
  en: [
    "Completely Disagree", "Very Strongly Disagree", "Strongly Disagree", "Disagree",
    "Disagree Somewhat", "Very Slightly Disagree", "Neutral", "Very Slightly Agree",
    "Agree Somewhat", "Agree", "Strongly Agree", "Very Strongly Agree", "Completely Agree",
  ],
  ja: [
    "完全に反対", "非常に強く反対", "強く反対", "反対", "やや反対", "わずかに反対",
    "中立", "わずかに賛成", "やや賛成", "賛成", "強く賛成", "非常に強く賛成", "完全に賛成",
  ],
  ko: [
    "전혀 동의하지 않음", "매우 강하게 반대", "강하게 반대", "반대", "다소 반대", "약간 반대",
    "중립", "약간 동의", "다소 동의", "동의", "강하게 동의", "매우 강하게 동의", "전적으로 동의",
  ],
  "zh-Hans": [
    "完全不同意", "非常强烈地不同意", "强烈不同意", "不同意", "有些不同意", "略微不同意",
    "中立", "略微同意", "有些同意", "同意", "强烈同意", "非常强烈地同意", "完全同意",
  ],
  "zh-Hant": [
    "完全不同意", "非常強烈地不同意", "強烈不同意", "不同意", "有些不同意", "略微不同意",
    "中立", "略微同意", "有些同意", "同意", "強烈同意", "非常強烈地同意", "完全同意",
  ],
  it: [
    "In totale disaccordo", "In fortissimo disaccordo", "In forte disaccordo", "In disaccordo",
    "Abbastanza in disaccordo", "Leggermente in disaccordo", "Neutrale", "Leggermente d'accordo",
    "Abbastanza d'accordo", "D'accordo", "Fortemente d'accordo", "Molto fortemente d'accordo", "Completamente d'accordo",
  ],
  es: [
    "Totalmente en desacuerdo", "Muy fuertemente en desacuerdo", "Fuertemente en desacuerdo", "En desacuerdo",
    "Algo en desacuerdo", "Ligeramente en desacuerdo", "Neutral", "Ligeramente de acuerdo",
    "Algo de acuerdo", "De acuerdo", "Fuertemente de acuerdo", "Muy fuertemente de acuerdo", "Totalmente de acuerdo",
  ],
  fr: [
    "Pas du tout d’accord", "Très fortement en désaccord", "Fortement en désaccord", "En désaccord",
    "Plutôt en désaccord", "Légèrement en désaccord", "Neutre", "Légèrement d’accord",
    "Plutôt d’accord", "D’accord", "Fortement d’accord", "Très fortement d’accord", "Tout à fait d’accord",
  ],
  nl: [
    "Helemaal oneens", "Zeer sterk oneens", "Sterk oneens", "Oneens", "Enigszins oneens", "Een beetje oneens",
    "Neutraal", "Een beetje eens", "Enigszins eens", "Eens", "Sterk eens", "Zeer sterk eens", "Helemaal eens",
  ],
  de: [
    "Lehne vollständig ab", "Lehne sehr stark ab", "Lehne stark ab", "Lehne ab", "Lehne eher ab", "Lehne leicht ab",
    "Neutral", "Stimme leicht zu", "Stimme eher zu", "Stimme zu", "Stimme stark zu", "Stimme sehr stark zu", "Stimme vollständig zu",
  ],
  pt: [
    "Discordo totalmente", "Discordo muito fortemente", "Discordo fortemente", "Discordo",
    "Discordo um pouco", "Discordo ligeiramente", "Neutro", "Concordo ligeiramente",
    "Concordo um pouco", "Concordo", "Concordo fortemente", "Concordo muito fortemente", "Concordo totalmente",
  ],
};

const SCALE_INDICES = {
  5: [2, 3, 6, 9, 10],
  7: [2, 3, 4, 6, 8, 9, 10],
  9: [1, 2, 3, 4, 6, 8, 9, 10, 11],
  11: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  13: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
};

export function getColumnLabels(language, size) {
  const indices = SCALE_INDICES[size];
  if (!indices) throw new RangeError(`Unsupported column scale: ${size}`);
  const scale = COLUMN_SCALES[normalizeLanguage(language)];
  return indices.map((index) => scale[index]);
}

export function getColumnDefaults(language) {
  const mobileHeadersDefault9 = getColumnLabels(language, 9).join(", ");
  return {
    mobileHeadersDefault5: getColumnLabels(language, 5).join(", "),
    mobileHeadersDefault7: getColumnLabels(language, 7).join(", "),
    mobileHeadersDefault9,
    colTextLabelsArray: mobileHeadersDefault9,
    mobileHeadersDefault11: getColumnLabels(language, 11).join(", "),
    mobileHeadersDefault13: getColumnLabels(language, 13).join(", "),
  };
}
