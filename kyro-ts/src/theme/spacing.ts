/**
 * Kyro App Design System - Spacing
 * Consistent spacing values for layout and components
 */

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 42,
  xxxl: 60,
} as const;

// Common padding/margin patterns
export const SPACING_PATTERNS = {
  screenHorizontal: SPACING.lg,
  screenTop: SPACING.xxxl,
  cardPadding: SPACING.md,
  cardPaddingLarge: SPACING.xl,
  sectionGap: SPACING.lg,
} as const;

export type SpacingKey = keyof typeof SPACING;
export type SpacingPatternKey = keyof typeof SPACING_PATTERNS;
