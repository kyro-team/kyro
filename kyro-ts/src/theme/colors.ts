/**
 * Kyro App Design System - Colors
 * Visual aesthetic: Vintage paper, warm tones, grain texture,
 * teal accents, soft shadows, organic rounded shapes
 */

export const COLORS = {
  // Neutrals (Paper Tones)
  paperBeige: "#E8DCC8",
  sandTan: "#D4C5A9",
  darkBrown: "#3D2817",
  darkerBrown: "#3d2f24",

  // Accents
  primaryTeal: "#5A9B93",
  secondaryTeal: "#5F9B94",
  accentRed: "#D4553B",

  // Semantic
  text: {
    primary: "#3D2817",
    secondary: "#3D2817",
    muted: "rgba(61, 40, 23, 0.6)",
  },

  background: {
    primary: "#E8DCC8",
    secondary: "#D4C5A9",
    teal: "#5F9B94",
  },

  border: {
    default: "#3D2817",
    light: "rgba(61, 40, 23, 0.2)",
  },

  // Overlays & Effects
  grain: "rgba(0, 0, 0, 0.02)",
  shadow: "#000",
} as const;

export type ColorKey = keyof typeof COLORS;
