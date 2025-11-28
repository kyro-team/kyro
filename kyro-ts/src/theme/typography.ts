/**
 * Kyro App Design System - Typography
 * Font sizes, weights, and text styles
 */

import { COLORS } from './colors';

export const FONT_SIZES = {
  display: 34,
  h1: 28,
  h2: 24,
  h3: 18,
  body: 16,
  bodySmall: 15,
  small: 14,
  caption: 12,
  tiny: 9,
} as const;

export const FONT_WEIGHTS = {
  black: "900" as const,
  bold: "700" as const,
  semiBold: "600" as const,
  medium: "500" as const,
  regular: "400" as const,
} as const;

export const LINE_HEIGHTS = {
  tight: 22,
  normal: 24,
  relaxed: 26,
} as const;

export const LETTER_SPACING = {
  tight: -0.5,
  normal: 0,
  wide: 0.3,
} as const;

// Typography Presets
export const TEXT_STYLES = {
  display: {
    fontSize: FONT_SIZES.display,
    fontWeight: FONT_WEIGHTS.black,
    color: COLORS.darkBrown,
    letterSpacing: LETTER_SPACING.tight,
  },

  heading1: {
    fontSize: FONT_SIZES.h1,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.darkBrown,
  },

  heading2: {
    fontSize: FONT_SIZES.h2,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.darkBrown,
  },

  heading3: {
    fontSize: FONT_SIZES.h3,
    fontWeight: FONT_WEIGHTS.semiBold,
    color: COLORS.darkBrown,
    lineHeight: LINE_HEIGHTS.relaxed,
  },

  body: {
    fontSize: FONT_SIZES.body,
    fontWeight: FONT_WEIGHTS.regular,
    color: COLORS.darkBrown,
    lineHeight: LINE_HEIGHTS.normal,
  },

  bodyBold: {
    fontSize: FONT_SIZES.bodySmall,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.darkBrown,
  },

  button: {
    fontSize: FONT_SIZES.body,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.darkBrown,
  },

  caption: {
    fontSize: FONT_SIZES.caption,
    fontWeight: FONT_WEIGHTS.regular,
    color: COLORS.text.muted,
  },

  navLabel: {
    fontSize: FONT_SIZES.tiny,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.darkBrown,
    letterSpacing: LETTER_SPACING.wide,
  },
} as const;

export type FontSizeKey = keyof typeof FONT_SIZES;
export type FontWeightKey = keyof typeof FONT_WEIGHTS;
export type TextStyleKey = keyof typeof TEXT_STYLES;
