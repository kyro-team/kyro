/**
 * Kyro App Design System
 * Central export for all design tokens
 *
 * Visual aesthetic: Vintage paper, warm tones, grain texture,
 * teal accents, soft shadows, organic rounded shapes
 */

export * from './colors';
export * from './gradients';
export * from './typography';
export * from './spacing';
export * from './radii';
export * from './shadows';

import { COLORS } from './colors';
import { GRADIENTS } from './gradients';
import { FONT_FAMILIES, FONT_SIZES, FONT_WEIGHTS, LINE_HEIGHTS, LETTER_SPACING, TEXT_STYLES } from './typography';
import { SPACING, SPACING_PATTERNS } from './spacing';
import { RADII, COMPONENT_RADII } from './radii';
import { SHADOWS } from './shadows';

// ============================================================================
// COMPONENT STYLES
// ============================================================================

export const COMPONENT_STYLES = {
  // Paper Card
  card: {
    backgroundColor: COLORS.paperBeige,
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    ...SHADOWS.high,
  },

  // Reflection Card (Large)
  reflectionCard: {
    backgroundColor: COLORS.paperBeige,
    paddingVertical: 36,
    paddingHorizontal: 32,
    borderRadius: RADII.xl,
    ...SHADOWS.highest,
  },

  // Event Card
  eventCard: {
    backgroundColor: COLORS.paperBeige,
    borderRadius: RADII.md,
    padding: 14,
    ...SHADOWS.low,
  },

  // Primary Button (Teal with border)
  primaryButton: {
    backgroundColor: COLORS.primaryTeal,
    paddingHorizontal: 50,
    paddingVertical: 18,
    borderRadius: RADII.pill,
    ...SHADOWS.medium,
  },

  // Secondary Button (Outlined)
  secondaryButton: {
    backgroundColor: "transparent",
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: RADII.pill,
    borderWidth: 2,
    borderColor: COLORS.darkBrown,
  },

  // Circular Icon Button
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primaryTeal,
    borderWidth: 2.5,
    borderColor: COLORS.darkBrown,
    alignItems: "center" as const,
    justifyContent: "center" as const,
    ...SHADOWS.medium,
  },
} as const;

// ============================================================================
// SHARED UI (styled from the Figma "Full Flow Revised (v2)")
// Shape comes from fill + soft shadow. No outlines.
// ============================================================================

export const UI = {
  screenTitle: {
    fontSize: 36,
    lineHeight: 42,
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: COLORS.text.primary,
    letterSpacing: -0.5,
  },
  sectionTitle: {
    fontSize: 24,
    lineHeight: 30,
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: COLORS.text.primary,
  },
  card: {
    backgroundColor: COLORS.paperBeige,
    borderRadius: 24,
    ...SHADOWS.low,
  },
  // Primary action: deep teal pill, cream label (5:1 contrast)
  buttonPrimary: {
    backgroundColor: COLORS.primaryTeal,
    borderRadius: RADII.pill,
    ...SHADOWS.low,
  },
  // Secondary action: paper pill, dark label
  buttonSecondary: {
    backgroundColor: COLORS.paperBeige,
    borderRadius: RADII.pill,
    ...SHADOWS.low,
  },
  buttonLabel: {
    fontSize: 16,
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: COLORS.text.primary,
  },
  buttonLabelPrimary: {
    fontSize: 16,
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: COLORS.cream,
  },
} as const;

// ============================================================================
// LAYOUT
// ============================================================================

export const LAYOUT = {
  screenPadding: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xxxl,
    paddingBottom: 200,
  },

  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xxxl,
    paddingBottom: 200,
    minHeight: 1000,
  },

  bottomNav: {
    flexDirection: "row" as const,
    justifyContent: "space-around" as const,
    paddingVertical: 16,
    paddingBottom: 20,
    backgroundColor: COLORS.sandTan,
  },
} as const;

// ============================================================================
// TEXTURE & OVERLAY
// ============================================================================

export const TEXTURE = {
  grain: {
    backgroundColor: COLORS.grain,
    opacity: 0.5,
    pointerEvents: "none" as const,
  },
} as const;

// ============================================================================
// NAVIGATION
// ============================================================================

export const NAVIGATION = {
  icon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.darkerBrown,
    marginBottom: 8,
  },

  iconSquare: {
    borderRadius: RADII.xs,
    backgroundColor: "transparent",
    borderWidth: 2.5,
    borderColor: COLORS.darkerBrown,
  },

  label: {
    ...TEXT_STYLES.navLabel,
  },
} as const;

// ============================================================================
// COMBINED THEME OBJECT
// ============================================================================

export const theme = {
  COLORS,
  GRADIENTS,
  FONT_SIZES,
  FONT_WEIGHTS,
  LINE_HEIGHTS,
  LETTER_SPACING,
  TEXT_STYLES,
  SPACING,
  SPACING_PATTERNS,
  RADII,
  COMPONENT_RADII,
  SHADOWS,
  COMPONENT_STYLES,
  LAYOUT,
  TEXTURE,
  NAVIGATION,
} as const;

// ============================================================================
// BACKWARDS COMPATIBILITY EXPORTS
// ============================================================================

// Lowercase exports for backwards compatibility with existing code
export const colors = {
  // Include all new colors first
  ...COLORS,

  // Old color names mapped to new ones (for backwards compatibility)
  backgroundBrown: COLORS.darkBrown,
  backgroundBrownLight: COLORS.darkerBrown,
  paperLight: COLORS.paperBeige,
  paperMid: COLORS.sandTan,
  paperDark: COLORS.sandTan,
  gradientTealStart: COLORS.primaryTeal,
  gradientTealMid: COLORS.secondaryTeal,
  gradientGreenMid: COLORS.primaryTeal,
  gradientYellowEnd: COLORS.sandTan,
  gradientCreamEnd: COLORS.paperBeige,
  accentTeal: COLORS.primaryTeal,
  accentTealDark: COLORS.primaryTeal,
  accentGreen: COLORS.primaryTeal,
  accentYellow: COLORS.sandTan,
  accentCoral: COLORS.accentRed,
  textPrimary: COLORS.text.primary,
  textSecondary: COLORS.text.secondary,
  textMuted: COLORS.text.muted,
  textOnDark: COLORS.cream,
  textOnGradient: COLORS.cream,
  success: COLORS.primaryTeal,
  warning: COLORS.accentRed,
  error: COLORS.accentRed,
  info: COLORS.primaryTeal,
  border: COLORS.border.default,
  borderLight: COLORS.border.light,
  divider: COLORS.border.light,
  overlay: 'rgba(61, 40, 23, 0.9)' as const,
  shadow: COLORS.shadow,
  shadowDark: 'rgba(0, 0, 0, 0.3)' as const,
};
export const gradients = GRADIENTS;
export const typography = {
  fontSize: FONT_SIZES,
  fontWeight: FONT_WEIGHTS,
  lineHeight: LINE_HEIGHTS,
  letterSpacing: LETTER_SPACING,
};
export const textStyles = TEXT_STYLES;
export const spacing = SPACING;
export const borderRadius = {
  none: RADII.xs,
  sm: RADII.sm,
  rounded: RADII.md,
  lg: RADII.lg,
  xl: RADII.xl,
  pill: RADII.pill,
  circle: RADII.round,
};
export const radii = RADII;
export const shadows = {
  none: SHADOWS.none,
  card: SHADOWS.low,
  medium: SHADOWS.medium,
  high: SHADOWS.high,
};
export const iconSizes = {
  sm: 16,
  md: 24,
  lg: 32,
  xl: 48,
  xxl: 64,
};
