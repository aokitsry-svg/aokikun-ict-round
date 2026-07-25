export type CalmClinicalFormat = "horizontal" | "vertical";

export const calmClinicalPalette = {
  ink: "#173B4A",
  inkDeep: "#102E3A",
  warmWhite: "#F7F8F4",
  coral: "#F26B5B",
  blue: "#8EC5D6",
  mint: "#A8DCC8",
  green: "#67B893",
  quiet: "#55717A",
  lightText: "#D8E7E8",
  white: "#FFFFFF",
} as const;

export const calmClinicalFontFamily =
  '"Noto Sans CJK JP", "Noto Sans JP", "Hiragino Kaku Gothic ProN", "Yu Gothic", Meiryo, sans-serif';

export const calmClinicalMinimumType = {
  horizontal: {
    content: 28,
    supporting: 30,
    cardBody: 28,
    metadata: 22,
  },
  vertical: {
    content: 36,
    supporting: 40,
    cardBody: 36,
    metadata: 26,
  },
} as const;

export const calmClinicalLayout = {
  horizontal: {
    safeX: 120,
    safeTop: 78,
    safeBottom: 78,
    introTitle: 116,
    introSupporting: 34,
    sectionTitle: 76,
    sectionSupporting: 30,
    cardTitle: 49,
    cardBody: 29,
    outroTitle: 106,
    outroSupporting: 32,
    metadata: 23,
    cardGap: 34,
  },
  vertical: {
    safeX: 72,
    safeTop: 112,
    safeBottom: 116,
    introTitle: 108,
    introSupporting: 40,
    sectionTitle: 74,
    sectionSupporting: 40,
    cardTitle: 52,
    cardBody: 36,
    outroTitle: 104,
    outroSupporting: 40,
    metadata: 26,
    cardGap: 30,
  },
} as const;

export const getCalmClinicalLayout = (format: CalmClinicalFormat) =>
  calmClinicalLayout[format];
