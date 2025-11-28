/**
 * Kyro App Design System - Border Radii
 * Rounded corners and shapes
 */

export const RADII = {
  xs: 2,
  sm: 6,
  md: 16,
  lg: 28,
  xl: 42,
  xxl: 32,
  pill: 46,
  round: 999, // For perfect circles
} as const;

// Component-specific radii
export const COMPONENT_RADII = {
  eventCard: RADII.md,
  largeCard: RADII.lg,
  reflectionCard: RADII.xl,
  button: RADII.pill,
  icon: RADII.round,
  navIconSquare: RADII.xs,
} as const;

export type RadiiKey = keyof typeof RADII;
export type ComponentRadiiKey = keyof typeof COMPONENT_RADII;
